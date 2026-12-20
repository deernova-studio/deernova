import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

// Renders a page in headless Chrome and checks what can only be seen once it is laid out:
// controls crowding their row, boxes inside rows, mixed alignment, heading rhythm, button-row gaps,
// avatar sizes, icon-to-text gaps inside buttons, small targets, overlaps, spilled text, sideways scrolling and sparse layouts. The rules are the
// automatic items of references/foundations/craft.md. It ships inside the style skill, so it imports
// nothing outside Node itself.
//
//   node scripts/check-ui.mjs <file or URL> [--sizes 390x844,1280x800,2000x1200] [--out <dir>] [--json]
//
// Writes a screenshot per size and theme into --out (default: a folder in the system temp dir) and
// exits with 1 when an error-level finding remains. Needs Node 22 or later and Google Chrome (or CHROME=<path>).
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Runs inside the page. Keep it self-contained: it is sent as source text.
function inspectPage() {
  const findings = [];
  const add = (rule, level, message, el) => findings.push({ rule, level, message, where: el ? describe(el) : '' });
  const describe = el => {
    const cls = typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
    const text = (el.getAttribute('aria-label') || el.value || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 18);
    return `${el.tagName.toLowerCase()}${cls}${text ? ` 「${text}」` : ''}`;
  };
  // The lab shows every case twice (light and dark); geometry is the same, so check one copy.
  const skip = el => Boolean(el.closest('.lab-panel[data-theme="dark"], [hidden], template, .lab-toc, .lab-bar'));
  const visible = el => {
    if (skip(el)) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05;
  };
  const all = selector => [...document.querySelectorAll(selector)].filter(visible);
  const rect = el => el.getBoundingClientRect();
  const CONTROL = 'button, select, textarea, input:not([type="hidden"]), [role="button"], [role="switch"], a.dn-button';
  const FIELD = 'select, textarea, [contenteditable="true"], input:not([type="hidden"], [type="checkbox"], [type="radio"], [type="range"], [type="button"], [type="submit"], [type="reset"])';
  const INTERACTIVE = `${CONTROL}, a[href], [role="tab"], [role="menuitem"], [role="checkbox"], [role="radio"], [tabindex]:not([tabindex="-1"])`;
  // is-row is a modifier, not a row; a bare li in a bare list is prose (a bulleted answer), not a row of a component
  const ROW = 'li:not(:is(ul, ol):not([class]) > li), tr, [role="row"], [role="listitem"], [class*="-row"]:not(.is-row, .dn-row)'; // dn-row only lays out a demo on the site
  // Drawn as a box: a fill or border on the element itself, or on a ::before/::after that draws its shape.
  const clear = color => !color || color === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(color);
  const filled = s => !clear(s.backgroundColor) || s.backgroundImage !== 'none'
    || (parseFloat(s.borderTopWidth) > 0 && !clear(s.borderTopColor)) || (parseFloat(s.borderBottomWidth) > 0 && !clear(s.borderBottomColor));
  const painted = el => filled(getComputedStyle(el))
    || ['::before', '::after'].some(pseudo => { const s = getComputedStyle(el, pseudo); return s.content !== 'none' && filled(s); });
  const rowOf = control => {
    const r = rect(control);
    for (let el = control.parentElement; el && el !== document.body; el = el.parentElement) {
      if (!el.matches(ROW)) continue;
      const rr = rect(el);
      if (rr.height >= r.height + 64) return null; // a whole group or card, not a row
      // A class-named "row" that is only as tall as its tallest child is a layout wrapper, not a list row.
      if (!el.matches('li, tr, [role="row"], [role="listitem"]')) {
        const tallest = Math.max(...[...el.children].filter(visible).map(child => rect(child).height));
        if (rr.height <= tallest + 1) continue;
      }
      return { row: el, fills: rr.height <= r.height + 1 }; // fills: the control is as tall as the row
    }
    return null;
  };

  // Sideways scrolling.
  const root = document.documentElement;
  if (root.scrollWidth > root.clientWidth + 1) add('h-overflow', 'error', `页面能横向滚动：内容宽 ${root.scrollWidth}px，窗口 ${root.clientWidth}px`);

  // Controls crowding their row, and fields boxed inside rows.
  for (const control of all(CONTROL)) {
    const found = rowOf(control);
    if (!found) continue;
    if (getComputedStyle(control).position === 'absolute') continue; // a badge pinned to a corner (remove on a thumbnail), not a control in the row
    const { row, fills } = found;
    const r = rect(control);
    const rr = rect(row);
    const gap = Math.round(Math.min(r.top - rr.top, rr.bottom - r.bottom));
    // Only controls drawn as a box (fill or border) look crowded; a transparent icon button may sit closer.
    if (!fills && painted(control) && gap >= 0 && gap < 6) add('crowded', 'error', `控件离行的上下边只有 ${gap}px（行高 ${Math.round(rr.height)}，控件 ${Math.round(r.height)}），至少留 space-2`, control);
    if (control.matches(FIELD) && painted(control) && r.width > rr.width * 0.3) add('box-in-row', 'error', '输入框放在列表行里，框里套框：值改成靠右的文字，或改用表单排法', control);
  }

  // Mixed alignment of the trailing items in one group of rows.
  const groups = new Set(all(ROW).map(row => row.parentElement).filter(Boolean));
  for (const group of groups) {
    const rows = [...group.children].filter(el => el.matches(ROW) && visible(el));
    if (rows.length < 3) continue;
    // Real table rows share their column widths; a start-aligned last column of varying text is not misalignment.
    if (rows.every(row => getComputedStyle(row).display === 'table-row')) continue;
    if (rows.some((row, i) => i && rect(row).top < rect(rows[i - 1]).bottom - 1)) continue; // chips in a line, not stacked rows
    const pairs = rows.map(row => {
      // A painted empty element (an unread dot) is a trailing item too.
      const leaves = [...row.querySelectorAll('*')].filter(el => visible(el) && (el.matches(CONTROL) || (!el.children.length && (el.textContent.trim() || painted(el))) || el.matches('svg')));
      // An icon inside a button (one shown only on hover, say) stands for the button around it.
      const last = leaves.map(el => el.parentElement?.closest(CONTROL) ?? el).sort((a, b) => rect(b).right - rect(a).right)[0];
      // A row whose text runs as bare text has only its leading icon as an element; that is not a trailing item.
      return [row, last && rect(last).right > rect(row).left + rect(row).width / 2 ? last : null];
    }).filter(([, el]) => el);
    const trailing = pairs.map(([, el]) => el);
    if (trailing.length < 3) continue;
    // Rows where nothing sits at the end (a feed of sentences, comments) have no end column to misalign.
    // A wrapped paragraph fills the line; it is prose, not an item placed at the end.
    const tall = el => rect(el).height > 1.6 * (parseFloat(getComputedStyle(el).lineHeight) || Infinity);
    // An inline element inside a run of text (a time after a sentence) ends where the sentence ends.
    const inSentence = el => getComputedStyle(el).display === 'inline' && [...(el.parentElement?.childNodes ?? [])].some(n => n.nodeType === 3 && n.textContent.trim());
    const wrapped = el => !el.matches(CONTROL) && (tall(el) || inSentence(el));
    const atEnd = pairs.filter(([row, el]) => !wrapped(el) && rect(row).right - (parseFloat(getComputedStyle(row).paddingRight) || 0) - rect(el).right <= 24).length;
    const width = rect(group).width;
    // An unpainted field (a value edited in place) lines up by its text, not by its padding box.
    // Icon-sized items (a status icon, an unread dot, the More button that replaces them on hover) share a centre line, not a right edge.
    const iconSized = trailing.every(el => rect(el).width <= 32 && rect(el).height <= 32);
    const rights = iconSized
      ? trailing.map(el => (rect(el).left + rect(el).right) / 2)
      : trailing.map(el => rect(el).right - (!painted(el) && el.matches(FIELD) ? parseFloat(getComputedStyle(el).paddingRight) || 0 : 0));
    const wide = trailing.filter(el => painted(el) && rect(el).width > width * 0.35).length; // a value edited in place is text, not a box
    const narrow = trailing.filter(el => rect(el).width < width * 0.2).length;
    if (!atEnd && !(wide && narrow)) continue;
    if (Math.max(...rights) - Math.min(...rights) > 4 || (wide && narrow)) add('mixed-align', 'warning', `同一组 ${rows.length} 行的行尾对齐不一致：${wide && narrow ? '宽输入框和靠右的短值混在一组' : `${iconSized ? '图标中线' : '右边缘'}相差 ${Math.round(Math.max(...rights) - Math.min(...rights))}px`}`, group);
  }

  // Headings: more space above than below.
  for (const heading of all('h1, h2, h3, h4, [role="heading"]')) {
    const prev = (() => { let el = heading.previousElementSibling; while (el && !visible(el)) el = el.previousElementSibling; return el; })();
    const next = (() => { let el = heading.nextElementSibling; while (el && !visible(el)) el = el.nextElementSibling; return el; })();
    if (!prev || !next) continue;
    const above = Math.round(rect(heading).top - rect(prev).bottom);
    const below = Math.round(rect(next).top - rect(heading).bottom);
    if (above >= 0 && below >= 0 && above <= below) add('heading-rhythm', 'warning', `标题上方 ${above}px，下方 ${below}px：上方应该比下方大`, heading);
  }

  // Gaps between buttons laid out in one row.
  // Keyed by kind and by the density the row sits in: touch spaces icon buttons wider than desktop on purpose.
  const gaps = new Map();
  for (const parent of new Set(all('button, a.dn-button, [role="button"]').map(el => el.parentElement))) {
    // The segments of a segmented control or tab list are one control with its own inner spacing, not a row of buttons.
    // So is a group of pressed / not-pressed toggles (「预览 / JSON」).
    if (parent.matches('.dn-segmented, [role="tablist"], [role="radiogroup"]')) continue;
    if (parent.matches('[role="group"]') && [...parent.children].every(el => el.hasAttribute('aria-pressed'))) continue;
    const buttons = [...parent.children].filter(el => el.matches('button, a.dn-button, [role="button"]') && visible(el)).sort((a, b) => rect(a).left - rect(b).left);
    for (let i = 1; i < buttons.length; i++) {
      const a = rect(buttons[i - 1]);
      const b = rect(buttons[i]);
      if (Math.abs(a.top - b.top) > 4 || b.left < a.right - 1) continue;
      // Something between the two (the「2 / 3」of a branch switch) makes them two separate controls.
      let between = false;
      for (let node = buttons[i - 1].nextSibling; node && node !== buttons[i]; node = node.nextSibling) if (node.textContent.trim()) between = true;
      if (between) continue;
      // A button with its own fill (primary, secondary, a filled chip) keeps gap-stack from its neighbour,
      // even inside an icon group that is gap-tight (components/toolbar.md).
      const filledText = [buttons[i - 1], buttons[i]].find(el => el.textContent.trim() && !el.matches('.dn-icon-button') && painted(el)); // a pressed icon button stays in its icon group
      const stack = parseFloat(getComputedStyle(parent).getPropertyValue('--gap-stack'));
      if (filledText && !Number.isNaN(stack) && Math.round(b.left - a.right) < stack - 1 && !buttons[i - 1].matches('.is-apart')) {
        add('button-gaps', 'error', `有底色的按钮和旁边的按钮只隔 ${Math.round(b.left - a.right)}px，至少 gap-stack（${Math.round(stack)}px）`, filledText);
        continue;
      }
      const texts = [buttons[i - 1], buttons[i]].filter(el => el.textContent.trim()).length;
      if (texts === 1) continue; // a text button beside an icon group sits apart on purpose
      const kind = texts === 2 ? 'text' : 'icon';
      const gap = Math.round(b.left - a.right);
      if (gap > 32 || buttons[i - 1].matches('.is-apart')) continue; // pushed apart on purpose (a spacer between groups, an is-apart button), not a gap inside a row
      const key = `${kind}|${getComputedStyle(parent).getPropertyValue('--gap-tight').trim()}`;
      if (!gaps.has(key)) gaps.set(key, new Map());
      gaps.get(key).set(gap, (gaps.get(key).get(gap) ?? 0) + 1);
    }
  }
  for (const [key, map] of gaps) {
    const kind = key.split('|')[0];
    if (map.size > 1) add('button-gaps', 'warning', `${kind === 'text' ? '一排文字按钮' : '图标按钮组'}的间距有 ${map.size} 种：${[...map].sort((a, b) => a[0] - b[0]).map(([gap, n]) => `${gap}px×${n}`).join('、')}`);
  }

  // Design tokens read where an element sits, so a forced density applies. NaN on a page without them.
  const token = (el, name) => parseFloat(getComputedStyle(el).getPropertyValue(`--${name}`));
  const near = (a, b) => Math.abs(a - b) <= 1;

  // Avatars and marks come in a few sizes only (components/avatar.md), and a large one beside a
  // single line of text looks empty: the size follows how many lines of text sit next to it.
  for (const el of all('.dn-avatar, .dn-mark, [class*="avatar" i]:not([class*="avatar-stack" i], [class*="avatar-group" i], [class*="avatars" i])')) {
    if (el.parentElement?.closest('.dn-avatar, .dn-mark')) continue;
    const sm = token(el, 'button-height-sm'), md = token(el, 'button-height-md'), lg = token(el, 'icon-size-lg');
    if ([sm, md, lg].some(Number.isNaN)) continue;
    const r = rect(el);
    // In a menu item the avatar or mark takes the icon slot (components/menu.md).
    const inMenu = Boolean(el.closest('[role="menu"], [role="listbox"], [role^="menuitem"], [role="option"], .dn-menu'));
    const sizes = el.matches('.dn-mark') ? (inMenu ? [lg, sm, md, md * 1.5] : [sm, md, md * 1.5]) : [lg, sm, md, md * 2];
    if (!sizes.some(size => near(r.width, size) && near(r.height, size))) {
      add('avatar-size', 'error', `头像或标记 ${Math.round(r.width)}×${Math.round(r.height)} 不在允许的几档里（${sizes.map(Math.round).join(' / ')}），见 components/avatar.md`, el);
      continue;
    }
    if (r.height <= sm + 1) continue;
    // The text beside it: every sibling with text (a name and a last message can be two grid cells), measured together.
    const beside = [...(el.parentElement?.children ?? [])].filter(node => node !== el && visible(node) && node.textContent.trim() && !node.matches('.dn-avatar, .dn-mark, [class*="avatar" i], svg, button'));
    if (!beside.length) continue;
    const line = parseFloat(getComputedStyle(beside[0]).lineHeight) || parseFloat(getComputedStyle(beside[0]).fontSize) * 1.3;
    const textHeight = Math.max(...beside.map(node => rect(node).bottom)) - Math.min(...beside.map(node => rect(node).top));
    if (textHeight < line * 1.6) add('avatar-size', 'warning', `头像 ${Math.round(r.height)}px，旁边只有一行字：单行用默认档（${Math.round(sm)}），两行字才用大档`, el);
  }

  // Inside a button an icon sits gap-inline from its text. A trailing chevron may sit closer, never farther.
  // Measured between the drawn icon and the drawn text, so a gap and a margin that add up are caught.
  const textBox = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.textContent.trim()) return null;
      const range = document.createRange(); range.selectNodeContents(node);
      const r = range.getBoundingClientRect(); return r.width ? r : null;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || !visible(node) || !node.textContent.trim() || node.matches('svg, .dn-icon, dn-loader, img, .sr-only')) return null;
    if (getComputedStyle(node).position === 'absolute') return null; // a badge pinned to a corner
    if (node.matches('kbd, [class*="shortcut" i]')) return null;
    return rect(node);
  };
  for (const button of all('button, a.dn-button, [role="button"], [role="tab"]')) {
    if (button.getAttribute('aria-busy') === 'true') continue; // the spinner sits over the label
    // A menu item or option is a row with its own leading slot (components/menu.md), and an icon button has no label.
    if (button.matches('.dn-icon-button, [class*="menu-item" i], [role^="menuitem"], [role="option"]')) continue;
    const expected = token(button, 'gap-inline');
    if (Number.isNaN(expected)) continue;
    const nodes = [...button.childNodes];
    nodes.forEach((node, i) => {
      if (node.nodeType !== Node.ELEMENT_NODE || !node.matches('svg, .dn-icon, dn-loader, img') || !visible(node)) return;
      if (getComputedStyle(node).position === 'absolute') return;
      const icon = rect(node);
      const after = nodes.slice(i + 1).map(textBox).find(Boolean);
      const before = nodes.slice(0, i).reverse().map(textBox).find(Boolean);
      if (after && !before) {
        const gap = Math.round(after.left - icon.right);
        if (!near(gap, expected)) add('icon-gap', 'error', `按钮里图标和文字隔 ${gap}px，应该是 gap-inline（${Math.round(expected)}px）`, button);
      } else if (before && !after) {
        const gap = Math.round(icon.left - before.right);
        if (gap > expected + 1) add('icon-gap', 'warning', `按钮里文字和后面的图标隔 ${gap}px，最多 gap-inline（${Math.round(expected)}px）`, button);
      }
    });
  }

  // Small targets, unless a pseudo-element hit area makes them big enough: a padded ::before, or a link
  // whose ::after covers the whole card it sits in.
  const targets = all(INTERACTIVE).filter(el => !(el.matches('a[href]') && getComputedStyle(el).display === 'inline'));
  for (const el of targets) {
    const r = rect(el);
    if (r.width >= 24 && r.height >= 24) continue;
    const hitArea = ['::before', '::after'].some(pseudo => {
      const hit = getComputedStyle(el, pseudo);
      return hit.content !== 'none' && parseFloat(hit.width) >= 24 && parseFloat(hit.height) >= 24;
    });
    if (hitArea) continue;
    if (el.labels?.length || el.closest('label')) continue; // clicking the label works too
    add('tiny-target', 'warning', `可点区域只有 ${Math.round(r.width)}×${Math.round(r.height)}，不到 24×24`, el);
  }

  // The part of an element left visible by the scroll boxes around it: a field scrolled under a
  // dialog's button row is hidden by its scroll box, not overlapping the buttons.
  const shown = el => {
    let { left, top, right, bottom } = rect(el);
    for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
      if (getComputedStyle(box).overflow === 'visible') continue;
      const r = rect(box);
      left = Math.max(left, r.left); top = Math.max(top, r.top); right = Math.min(right, r.right); bottom = Math.min(bottom, r.bottom);
    }
    return { left, top, right, bottom };
  };

  // One of the two sits under an opaque layer the other is drawn on (a drawer or dialog over the
  // page): the lower one is hidden, not overlapping. Two controls clashing in one row have nothing
  // painted between them.
  const layered = (a, b, ra, rb) => {
    const x = (Math.max(ra.left, rb.left) + Math.min(ra.right, rb.right)) / 2;
    const y = (Math.max(ra.top, rb.top) + Math.min(ra.bottom, rb.bottom)) / 2;
    const stack = document.elementsFromPoint(x, y);
    const top = stack.findIndex(el => a.contains(el) || b.contains(el));
    if (top < 0) return true;
    const lower = a.contains(stack[top]) ? b : a;
    // A floating control (a compose button over a feed) is itself the opaque layer: placed out of
    // the flow, stacked above, painted solid. What is under it is hidden, not clashing with it.
    const upper = lower === a ? b : a;
    const float = getComputedStyle(upper);
    const solid = bg => bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg);
    if (/^(fixed|absolute|sticky)$/.test(float.position) && float.zIndex !== 'auto' && solid(float.backgroundColor)) return true;
    return stack.slice(top + 1).some(el => {
      if (el.contains(lower) || lower.contains(el)) return false;
      const bg = getComputedStyle(el).backgroundColor;
      return bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg) && stack.indexOf(el) < stack.findIndex(item => lower.contains(item) || item === lower);
    });
  };

  // Interactive elements overlapping each other.
  for (let i = 0; i < targets.length; i++) {
    for (let j = i + 1; j < targets.length; j++) {
      const a = targets[i], b = targets[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = shown(a), rb = shown(b);
      const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (w > 2 && h > 2 && !layered(a, b, ra, rb)) add('overlap', 'error', `和 ${describe(b)} 重叠 ${Math.round(w)}×${Math.round(h)}px`, a);
    }
  }

  // Text spilling out of its box.
  for (const el of all('body *')) {
    if (el.children.length || !el.textContent.trim() || el.matches('svg, svg *, input, textarea, select, code, pre')) continue;
    const s = getComputedStyle(el);
    if (s.overflowX !== 'visible' || s.textOverflow === 'ellipsis') continue;
    const hit = getComputedStyle(el, '::before');
    if (hit.content !== 'none' && hit.position === 'absolute') continue; // the overflow is a transparent hit area, not text
    if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) add('text-overflow', 'warning', `文字超出自己的框 ${el.scrollWidth - el.clientWidth}px`, el);
  }

  // Text squeezed into a sliver (a title wrapping one character per line), and text an overflow:hidden
  // box cuts off at the side. Rows cut at the bottom of a scrolled list are normal, so only the sides count.
  const texts = all('body *').filter(el => !el.matches('svg, svg *, input, textarea, select') && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  for (const el of texts) {
    const s = getComputedStyle(el);
    const r = rect(el);
    const size = parseFloat(s.fontSize);
    const line = parseFloat(s.lineHeight) || size * 1.4;
    const length = el.textContent.trim().length;
    if (length >= 4 && r.width < size * 2.2 && r.height > line * 2.5) add('squeezed', 'error', `文字被挤成 ${Math.round(r.width)}px 宽的一条`, el);
    if (el.closest('[style*="text-overflow"]') || s.textOverflow === 'ellipsis') continue;
    for (const node of el.childNodes) {
      if (node.nodeType !== 3 || !node.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const t = range.getBoundingClientRect();
      for (let a = el; a && a !== document.body; a = a.parentElement) {
        const as = getComputedStyle(a);
        if (as.textOverflow === 'ellipsis') break;
        if (as.overflowX !== 'hidden' && as.overflowX !== 'clip') continue;
        const ar = rect(a);
        if (ar.width < 4) break; // visually hidden text
        const cut = Math.max(t.right - ar.right, ar.left - t.left);
        if (cut > 2 && t.bottom > ar.top && t.top < ar.bottom) add('clipped', 'warning', `文字被 ${describe(a)} 裁掉 ${Math.round(cut)}px`, el);
        break;
      }
    }
  }

  // Content huddled in the middle of a wide main area.
  if (innerWidth >= 1024) {
    const main = document.querySelector('main, [role="main"], .dn-app-main') || document.body;
    const leaves = [...main.querySelectorAll('*')].filter(el => visible(el) && (el.matches(CONTROL) || (!el.children.length && el.textContent.trim())));
    if (leaves.length) {
      const left = Math.min(...leaves.map(el => rect(el).left));
      const right = Math.max(...leaves.map(el => rect(el).right));
      const share = (right - left) / rect(main).width;
      if (share < 0.6) add('sparse', 'warning', `内容只占主区宽度的 ${Math.round(share * 100)}%（${Math.round(right - left)} / ${Math.round(rect(main).width)}px）`, main);
    }
  }
  return findings;
}

class Cdp {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 0;
    this.waiting = new Map();
    this.listeners = new Map();
    this.ws.addEventListener('message', ({ data }) => {
      const message = JSON.parse(data);
      if (message.id && this.waiting.has(message.id)) {
        const { resolve, reject } = this.waiting.get(message.id);
        this.waiting.delete(message.id);
        message.error ? reject(Error(message.error.message)) : resolve(message.result);
      } else if (message.method) {
        for (const listener of this.listeners.get(message.method) ?? []) listener(message.params);
      }
    });
  }
  open() { return new Promise((resolve, reject) => { this.ws.addEventListener('open', resolve, { once: true }); this.ws.addEventListener('error', reject, { once: true }); }); }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.waiting.set(id, { resolve, reject }));
  }
  once(method) { return new Promise(resolve => this.listeners.set(method, [...(this.listeners.get(method) ?? []), resolve])); }
  close() { this.ws.close(); }
}

async function launch(profile) {
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    '--allow-file-access-from-files', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  for (let i = 0; i < 100; i++) {
    const port = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').then(text => text.split('\n')[0], () => null);
    if (port) return { chrome, port };
    await sleep(100);
  }
  chrome.kill();
  throw Error(`Chrome did not start: ${CHROME}`);
}

export async function checkUi(target, { sizes = [[390, 844], [1280, 800], [2000, 1200]], out, evaluate } = {}) {
  const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(resolve(target)).href;
  const profile = await mkdtemp(join(tmpdir(), 'deernova-check-'));
  out ??= join(tmpdir(), `deernova-check-${basename(target).replace(/[^\w.-]+/g, '-') || 'page'}`);
  await mkdir(out, { recursive: true });
  const { chrome, port } = await launch(profile);
  const results = [];
  try {
    const page = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    const cdp = new Cdp(page.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Page.enable');
    for (const [width, height] of sizes) {
      const mobile = width < 768;
      await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile });
      await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
      let findings = null;
      for (const theme of ['light', 'dark']) {
        await cdp.send('Emulation.setEmulatedMedia', { features: [
          { name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }
        ] });
        // Go through a blank page first: a second visit that only changes the #hash fires no load event.
        for (const next of ['about:blank', url]) {
          const loaded = cdp.once('Page.loadEventFired');
          await cdp.send('Page.navigate', { url: next });
          await Promise.race([loaded, sleep(15000)]);
        }
        await cdp.send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => new Promise(r => setTimeout(r, 400)))', awaitPromise: true });
        if (!findings) {
          const { result, exceptionDetails } = await cdp.send('Runtime.evaluate', { expression: `(${inspectPage})()`, returnByValue: true });
          if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
          findings = result.value;
          if (evaluate) {
            const probe = await cdp.send('Runtime.evaluate', { expression: evaluate, returnByValue: true, awaitPromise: true });
            console.log(`${width}×${height}`, JSON.stringify(probe.result.value ?? probe.exceptionDetails?.text, null, 2));
          }
        }
        // Grow the viewport to the whole page instead of captureBeyondViewport, which re-lays out the page
        // mid-capture and can drop styles (inline SVG icons came out unstyled).
        const { result: full } = await cdp.send('Runtime.evaluate', { expression: 'Math.ceil(document.documentElement.scrollHeight)', returnByValue: true });
        await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: Math.max(height, Math.min(full.value, 16000)), deviceScaleFactor: 2, mobile });
        await sleep(200);
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile });
        const file = join(out, `${width}x${height}-${theme}.png`);
        await writeFile(file, Buffer.from(shot.data, 'base64'));
        results.push({ width, height, theme, file, findings: theme === 'light' ? findings : [] });
      }
    }
    cdp.close();
  } finally {
    chrome.kill();
    await sleep(200);
    await rm(profile, { recursive: true, force: true });
  }
  return { url, out, results };
}

function report({ url, out, results }) {
  let errors = 0;
  let warnings = 0;
  console.log(url);
  for (const { width, height, findings } of results.filter(result => result.theme === 'light')) {
    console.log(`\n${width}×${height}`);
    if (!findings.length) { console.log('  没有发现问题'); continue; }
    const byRule = Map.groupBy(findings, finding => `${finding.level === 'error' ? '✖' : '!'} ${finding.rule}`);
    for (const [rule, list] of byRule) {
      console.log(`  ${rule}（${list.length}）`);
      for (const finding of list.slice(0, 4)) console.log(`    ${finding.message}${finding.where ? `  ${finding.where}` : ''}`);
      if (list.length > 4) console.log(`    …还有 ${list.length - 4} 处`);
    }
    errors += findings.filter(finding => finding.level === 'error').length;
    warnings += findings.filter(finding => finding.level === 'warning').length;
  }
  console.log(`\n${errors} 个错误，${warnings} 个提醒。截图：${out}`);
  return errors;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2);
  const option = name => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const json = args.includes('--json') && args.splice(args.indexOf('--json'), 1);
  const sizes = option('--sizes')?.split(',').map(size => size.split('x').map(Number));
  const out = option('--out');
  const evaluate = option('--eval'); // debugging: print the value of an expression in the rendered page
  if (!args[0]) {
    console.error('用法：node scripts/check-ui.mjs <文件或网址> [--sizes 390x844,1280x800,2000x1200] [--out 目录] [--json]');
    process.exit(2);
  }
  const result = await checkUi(args[0], { sizes, out: out && resolve(out), evaluate });
  if (json) console.log(JSON.stringify(result, null, 2));
  process.exitCode = report(result) ? 1 : 0;
}

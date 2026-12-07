import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { escape, read } from './files.mjs';
import { SKILL_DIR } from './design.mjs';
import { PAGE_SKILL_DIR, SECTIONS, pageDocs, referenceCss, section, titleOf } from './guide.mjs';

// The specimen lab (/lab.html, dev server only): every example a component doc shows, plus the
// module's own cases from lab/<doc>.html, each rendered in light and dark side by side. It is the
// page a module is reviewed on; craft.md in the style skill says what to check.
export const LAB_DIR = 'lab';

// lab/<doc>.html holds extra cases, each introduced by a comment: <!-- case: 标题 -->
export function parseCases(source) {
  const cases = [];
  for (const part of source.split(/<!--\s*case:\s*/).slice(1)) {
    const end = part.indexOf('-->');
    if (end < 0) continue;
    cases.push({ title: part.slice(0, end).trim(), html: part.slice(end + 3).trim() });
  }
  return cases;
}

// Hover, press and keyboard focus cannot be held still for a screenshot, so every rule that uses
// them also answers to data-force="hover", "active" or "focus" on the element.
const FORCED = { hover: 'hover', active: 'active', 'focus-visible': 'focus', 'focus-within': 'focus', focus: 'focus' };
const STATE = /:(hover|active|focus-visible|focus-within|focus)(?![\w-])/g;
// Splits a selector list on its own commas, not the ones inside :is(), :has() or :not().
function splitSelectors(list) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === '(') depth++;
    else if (list[i] === ')') depth--;
    else if (list[i] === ',' && depth === 0) { parts.push(list.slice(start, i)); start = i + 1; }
  }
  return [...parts, list.slice(start)];
}

export function forceableCss(css) {
  return css.replace(/([^{}@;]+)\{/g, (match, selectors) => {
    if (!selectors.match(STATE)) return match;
    const comment = selectors.match(/^[\s\S]*\*\//)?.[0] ?? '';
    selectors = selectors.slice(comment.length);
    const extra = splitSelectors(selectors).map(selector => selector.trim()).filter(selector => selector.match(STATE))
      .map(selector => selector.replace(STATE, (_, state) => `[data-force~="${FORCED[state]}"]`));
    return `${comment}${selectors.trimEnd()}, ${extra.join(', ')} {`;
  });
}

// The dark copy gets its own ids and radio names, so the two copies do not share one radio group
// and labels point at the field in their own panel.
const ID_ATTRS = /\s(id|for|aria-describedby|aria-labelledby|aria-controls)="([^"]+)"/g;
const ownIds = (html, suffix) => html
  .replace(ID_ATTRS, (_, attr, value) => ` ${attr}="${value.split(/\s+/).map(id => `${id}${suffix}`).join(' ')}"`)
  .replace(/<input\b[^>]*>/g, tag => tag.replace(/\sname="([^"]+)"/, (_, name) => ` name="${name}${suffix}"`));
const panel = (html, theme) => `<div class="lab-panel specimen" data-theme="${theme}" data-density="desktop">${theme === 'dark' ? ownIds(html, '-dark') : html}</div>`;

// A case titled "… [wide]" shows light above dark at full width, for grids that need the room.
function caseBlock(title, html, origin) {
  const wide = /\s*\[wide\]$/.test(title);
  return `<section class="lab-case"><h3>${escape(title.replace(/\s*\[wide\]$/, ''))}<span>${escape(origin)}</span></h3>
<div class="lab-pair${wide ? ' is-wide' : ''}">${panel(html, 'light')}${panel(html, 'dark')}</div></section>`;
}

export async function renderLab(root) {
  const components = SECTIONS.find(section => section.id === 'components');
  const nav = [];
  const modules = [];
  for (const group of components.groups) {
    nav.push(`<p class="toc-group">${escape(group.title)}</p><ol>`);
    for (const name of group.docs) {
      const markdown = await read(join(root, SKILL_DIR, components.dir, `${name}.md`));
      const title = titleOf(markdown);
      const examples = [...markdown.matchAll(/```html\n([\s\S]*?)```/g)].map(([, html]) => html.trim());
      const extra = await readFile(join(root, LAB_DIR, `${name}.html`), 'utf8').then(parseCases, () => []);
      nav.push(`<li><a href="#${name}">${escape(title)}${extra.length ? ` <span class="lab-count">${extra.length}</span>` : ''}</a></li>`);
      const cases = [
        ...extra.map(item => caseBlock(item.title, item.html, `lab/${name}.html`)),
        ...examples.map((html, index) => caseBlock(`示例 ${index + 1}`, html, `${components.dir}/${name}.md`))
      ];
      modules.push(`<article class="lab-module" id="${name}" hidden><header class="lab-head"><h2>${escape(title)}</h2>
<p>${extra.length} 个样板用例 · ${examples.length} 个文档示例</p></header>${cases.join('\n') || '<p class="lab-empty">还没有示例。</p>'}</article>`);
    }
    nav.push('</ol>');
  }
  return { labNav: nav.join('\n'), labDocs: modules.join('\n'), labCss: forceableCss(await referenceCss(root)) };
}

// The page lab (/lab-page.html, dev server only): one page at a time at the real window size, so the
// breakpoints in a page doc's CSS apply and check-ui can measure it. #<page> is the doc's first web
// example, #<page>/<n> its n-th; lab/pages/<page>.html adds cases after them, numbered on.
export async function renderPageLab(root) {
  const cases = [];
  const nav = [];
  for (const name of await pageDocs(root)) {
    const markdown = await read(join(root, PAGE_SKILL_DIR, `references/pages/${name}.md`));
    const examples = [...section(markdown, '网页').matchAll(/```html\n([\s\S]*?)```/g)].map(([, html]) => ({ title: '文档示例', html: html.trim() }));
    const extra = await readFile(join(root, LAB_DIR, 'pages', `${name}.html`), 'utf8').then(parseCases, () => []);
    const all = [...examples, ...extra];
    all.forEach((item, index) => cases.push(`<article class="lab-page-case" id="${name}/${index + 1}" data-title="${escape(`${titleOf(markdown)} · ${item.title}`)}" hidden>${item.html}</article>`));
    nav.push(`<li><a href="lab-page.html#${name}/1">${escape(titleOf(markdown))}${extra.length ? ` <span class="lab-count">${extra.length}</span>` : ''}</a></li>`);
  }
  const pageCss = [];
  for (const name of await pageDocs(root)) {
    const markdown = await read(join(root, PAGE_SKILL_DIR, `references/pages/${name}.md`));
    for (const [, css] of markdown.matchAll(/```css\n([\s\S]*?)```/g)) pageCss.push(`/* ${name}.md */\n${css}`);
  }
  return { labPageCases: cases.join('\n'), labPageNav: nav.join('\n'), labPageCss: forceableCss(`${await referenceCss(root)}\n${pageCss.join('\n')}`) };
}

// The native lab (/lab-native.html, dev server only): a page doc's Mac and iPhone examples in the
// device frames the page guide draws, one at a time, so check-ui can measure them. #<page>/mac and
// #<page>/ios are the first example of each section, #<page>/ios-2 the second. The Mac frame stretches
// with the guide's column (about 640 to 1030px wide), so it is checked at both ends.
export const NATIVE_SECTIONS = [['mac', 'Mac 应用'], ['ios', 'iPhone 应用']];

export async function renderNativeLab(root) {
  const cases = [];
  for (const name of await pageDocs(root)) {
    const markdown = await read(join(root, PAGE_SKILL_DIR, `references/pages/${name}.md`));
    for (const [id, heading] of NATIVE_SECTIONS) {
      const examples = [...section(markdown, heading).matchAll(/```html\n([\s\S]*?)```/g)].map(([, html]) => html.trim());
      examples.forEach((html, index) => {
        const key = `${name}/${id}${index ? `-${index + 1}` : ''}`;
        cases.push(`<article class="lab-native-case" id="${key}" data-title="${escape(`${titleOf(markdown)} · ${heading}`)}" hidden><div class="specimen" data-density="desktop">${html}</div></article>`);
      });
    }
  }
  return { labNativeCases: cases.join('\n') };
}

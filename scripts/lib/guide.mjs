import { join, posix } from 'node:path';
import { Marked } from 'marked';
import { escape, read } from './files.mjs';
import { productMark } from './marks.mjs';
import {
  SKILL_DIR, aliasOf, colorIn, contrast, densityIds, isDensity, pick, readIconManifest, readTokens, renderTokensMarkdown, showDensity, skillDir, summaryRows
} from './design.mjs';

// The style guide page: specimens first, then the skill's own words. Everything comes from the skill folder,
// so the page cannot drift from what agents read.
const COMPONENT_GROUPS = [
  { id: 'structure', title: 'Page Structure', titleZh: '页面结构', docs: ['toolbar', 'sidebar', 'glass-controls'] },
  { id: 'controls', title: 'Controls', titleZh: '基础控件', docs: ['button', 'text-field', 'choice', 'segmented', 'menu', 'form'] },
  { id: 'content', title: 'Content', titleZh: '内容展示', docs: ['card', 'list', 'table', 'tag', 'avatar', 'code-block', 'empty-state'] },
  { id: 'overlays', title: 'Overlays & Feedback', titleZh: '浮层与反馈', docs: ['sheet', 'command', 'tooltip', 'banner', 'notification', 'skeleton'] },
  { id: 'ai', title: 'AI Patterns', titleZh: 'AI 组合', docs: ['suggestion', 'composer', 'mention', 'message', 'step-row', 'approval', 'question', 'task-list', 'artifact'] }
];

export const SECTIONS = [
  { id: 'foundations', title: 'Foundations', titleZh: '基础', dir: 'references/foundations',
    docs: ['craft', 'composition', 'color', 'states', 'typography', 'spacing', 'layout', 'radius', 'stroke', 'elevation', 'glass', 'motion', 'feedback', 'ai', 'iconography', 'writing', 'brand', 'accessibility'] },
  { id: 'components', title: 'Components', titleZh: '组件', dir: 'references/components',
    groups: COMPONENT_GROUPS, docs: COMPONENT_GROUPS.flatMap(group => group.docs) },
  { id: 'scenes', title: 'Surfaces', titleZh: '场景', dir: 'references/scenes',
    docs: ['web', 'web-marketing', 'macos', 'ios', 'ipados', 'swiftui'] }
];

const SCREENS = {
  macos: [['mac-window', 'Mac window: glass sidebar, toolbar, and composer', 'Mac 窗口：玻璃侧边栏、工具栏和 Composer']],
  ios: [
    ['iphone-screens', 'iPhone list and chat screens', 'iPhone 列表页和对话页'],
    ['iphone-button-sizes', 'Three iOS button sizes', 'iOS 按钮的三种尺寸']
  ]
};

const DOWNLOADS = {
  en: [
    ['tokens.css', 'CSS custom properties: two themes × three densities. Import once in Web apps.'],
    ['tailwind.css', 'Tailwind v4 theme mapping: import after tokens.css for utilities like bg-surface and h-control-md.'],
    ['DeernovaTokens.swift', 'SwiftUI colors, sizes, and typography. Drop into your App target — no Asset Catalog needed.'],
    ['tokens.json', 'Source data. Generates the three files above and can be imported into design tools.']
  ],
  zh: [
    ['tokens.css', 'CSS 变量：两套主题、三种密度。Web 项目引入一次即可。'],
    ['tailwind.css', 'Tailwind v4 主题：在 tokens.css 之后引入，得到 bg-surface、h-control-md 这类工具类。'],
    ['DeernovaTokens.swift', 'SwiftUI：颜色、尺寸和字体。加进 App target，不需要 Asset Catalog。'],
    ['tokens.json', '原始数据。生成以上三个文件，也可以导入设计工具。']
  ]
};

const LANGUAGE = { html: 'HTML', css: 'CSS', swift: 'SwiftUI', js: 'JavaScript' };
const MATERIAL_ANCHORS = { 'references/icons.md': 'package-icons', 'references/loaders.md': 'package-loaders', 'references/logos.md': 'package-logos' };
const docPath = (section, name) => `${section.dir}/${name}.md`;

const OVERVIEW_ANCHORS = {
  '管什么不管什么': 'overview-scope', '硬规则': 'overview-hard', '总则': 'overview-0', '核心规则': 'overview-1',
  '先读这三条': 'overview-first', '容易混的页面怎么选': 'overview-choose', '工作流程': 'overview-2',
  'scope': 'overview-scope', 'hard-rules': 'overview-hard', 'principles': 'overview-0', 'core-rules': 'overview-1',
  'read-first': 'overview-first', 'choosing-similar-pages': 'overview-choose', 'workflow': 'overview-2'
};
const anchorOf = (path, hash) => {
  const id = docId(path);
  return id === 'overview' && hash ? OVERVIEW_ANCHORS[decodeURIComponent(hash).toLowerCase()] ?? OVERVIEW_ANCHORS[decodeURIComponent(hash)] ?? id : id;
};
export function docId(path) {
  if (path === 'SKILL.md') return 'overview';
  const match = path.match(/^references\/(?:(\w+)\/)?([\w-]+)\.md$/);
  if (!match) return null;
  return match[1] ? `${match[1]}-${match[2]}` : match[2];
}

export const titleOf = markdown => markdown.match(/^# (.+)$/m)?.[1] ?? '';
export const withoutTitle = markdown => markdown.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^# .*\n/m, '');
export const section = (markdown, heading) => markdown.match(new RegExp(`^## ${heading}\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'))?.[1] ?? '';
const sectionAny = (markdown, headings) => {
  for (const h of headings) {
    const found = section(markdown, h);
    if (found) return found;
  }
  return '';
};

const sectionTitle = (item, lang) => (lang === 'zh' ? item.titleZh ?? item.title : item.title);

// ---------- tables and specimens generated from tokens.json ----------

const APP = 'data-density="desktop"';

function densityHead(tokens, lang = 'en') {
  return tokens.densities.map(density => `<th data-col="${density.id}">${escape(pick(density, 'name', lang))}<span>${escape(pick(density, 'scenes', lang))}</span></th>`).join('');
}

function tokenTable(tokens, list, { usage = true, lang = 'en' } = {}) {
  const zh = lang === 'zh';
  const density = list.filter(isDensity);
  const fixed = list.filter(token => !isDensity(token));
  const out = [];
  if (density.length) {
    out.push(`<div class="table-wrap"><table class="token-table"><thead><tr><th>Token</th>${densityHead(tokens, lang)}${usage ? `<th>${zh ? '用途' : 'Usage'}</th>` : ''}</tr></thead><tbody>`);
    for (const token of density) {
      const cells = densityIds(tokens).map(id => `<td data-col="${id}">${showDensity(token, token.values[id], lang)}</td>`).join('');
      out.push(`<tr><td><code>${token.name}</code></td>${cells}${usage ? `<td>${escape(pick(token, 'usage', lang))}</td>` : ''}</tr>`);
    }
    out.push('</tbody></table></div>');
  }
  if (fixed.length) {
    out.push(`<div class="table-wrap"><table class="token-table"><thead><tr><th>Token</th><th>${zh ? '值' : 'Value'}</th><th>${zh ? '用途' : 'Usage'}</th></tr></thead><tbody>`);
    for (const token of fixed) out.push(`<tr><td><code>${token.name}</code></td><td><code>${escape(token.value)}</code></td><td>${escape(pick(token, 'usage', lang))}</td></tr>`);
    out.push('</tbody></table></div>');
  }
  return out.join('');
}

function summaryTable(tokens, lang = 'en') {
  const rows = summaryRows(tokens, lang).map(([label, values]) =>
    `<tr><th scope="row">${label}</th>${densityIds(tokens).map(id => `<td data-col="${id}">${values[id]}</td>`).join('')}</tr>`);
  return `<div class="table-wrap"><table class="token-table summary-table"><thead><tr><th></th>${densityHead(tokens, lang)}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}

function scenesTable(tokens, lang = 'en') {
  const zh = lang === 'zh';
  const name = id => pick(tokens.densities.find(density => density.id === id), 'name', lang);
  const rows = tokens.scenes.map(scene => `<tr><th scope="row"><a href="#${docId(scene.reference)}">${escape(pick(scene, 'name', lang))}</a></th><td data-col="${scene.density}">${escape(name(scene.density))}</td><td>${escape(pick(scene, 'input', lang))}</td><td>${inline(pick(scene, 'apply', lang))}</td></tr>`);
  const heads = zh ? ['场景', '密度', '输入', '怎么启用'] : ['Surface', 'Density', 'Input', 'How to enable'];
  return `<div class="table-wrap"><table class="token-table scenes-table"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}

export const inline = text => escape(text).replace(/`([^`]+)`/g, '<code>$1</code>');

const COLOR_GROUPS = [
  ['Paper', '纸面', ['canvas', 'surface', 'surface-raised', 'surface-sunken']],
  ['Text', '文字', ['ink', 'ink-secondary', 'ink-tertiary']],
  ['Lines', '线条', ['line', 'line-control']],
  ['Accent', '强调', ['accent', 'accent-soft', 'on-accent']],
  ['Spot', '专色', ['brand', 'brand-soft', 'link', 'link-soft']],
  ['Status', '状态', ['success', 'success-soft', 'warning', 'warning-soft', 'danger', 'danger-soft', 'info', 'info-soft']],
  ['Interactive', '交互', ['fill-hover', 'fill-selected', 'knob', 'scrim']],
  ['Web only', '仅网页', ['glass-fill', 'glass-stroke']]
];
const TEXT_COLORS = new Set(['ink', 'ink-secondary', 'ink-tertiary', 'line-control', 'brand', 'link', 'success', 'warning', 'danger', 'info']);

function colorSpecimen(tokens, lang = 'en') {
  const zh = lang === 'zh';
  const byName = Object.fromEntries(tokens.color.tokens.map(token => [token.name, token]));
  const known = new Set(COLOR_GROUPS.flatMap(([, , names]) => names));
  const groups = [...COLOR_GROUPS, ['Other', '其他', tokens.color.tokens.map(token => token.name).filter(name => !known.has(name))]];
  const out = [`<div class="specimen-panel" ${APP}>`];
  for (const [titleEn, titleZh, names] of groups) {
    const present = names.filter(name => byName[name]);
    if (!present.length) continue;
    out.push(`<h4 class="swatch-group">${zh ? titleZh : titleEn}</h4><div class="swatches">`);
    for (const name of present) {
      const token = byName[name];
      const alias = typeof token.value === 'string' ? aliasOf(token.value) : null;
      const values = ['light', 'dark'].map(theme => colorIn(tokens, name, theme));
      const ratio = TEXT_COLORS.has(name)
        ? ['light', 'dark'].map(theme => contrast(colorIn(tokens, name, theme), colorIn(tokens, 'surface', theme)).toFixed(1)).join(' / ')
        : null;
      out.push(`<figure class="swatch" data-token="${name}">
<div class="swatch-chips"><span data-theme="light" style="--chip: var(--${name})"></span><span data-theme="dark" style="--chip: var(--${name})"></span></div>
<figcaption><code class="swatch-name">${name}</code>${alias ? `<span class="swatch-alias">= ${alias}</span>` : ''}
<span class="swatch-values"><code>${values[0]}</code><code>${values[1]}</code></span>${ratio ? `<span class="swatch-ratio">${zh ? `在 surface 上 ${ratio}:1` : `${ratio}:1 on surface`}</span>` : ''}
<span class="swatch-usage">${escape(pick(token, 'usage', lang))}</span></figcaption></figure>`);
    }
    out.push('</div>');
  }
  out.push(`<details class="sample"><summary>${zh ? '原始色板' : 'Raw palette'}</summary><div class="palette">`);
  for (const token of tokens.palette.tokens) out.push(`<span class="palette-chip" style="--chip:${token.value}" title="${token.name} ${token.value}"><span></span><code>${token.name}</code></span>`);
  out.push('</div></details></div>');
  return out.join('');
}

function typeSpecimen(tokens, lang = 'en') {
  const zh = lang === 'zh';
  const rows = tokens.type.roles.map(role => {
    const values = densityIds(tokens).map(id => `<span data-col="${id}">${role.values[id].join('/')}</span>`).join('');
    const tracking = role.tracking ? `; letter-spacing: var(--type-${role.name}-tracking)` : '';
    return `<div class="type-row"><div class="type-meta"><code>${role.name}</code><span>${role.family} ${role.weight}</span></div>
<div class="type-sample" style="font: var(--type-${role.name})${tracking}">${escape(pick(role, 'sample', lang))}</div><div class="type-values">${values}</div></div>`;
  });
  return `<div class="specimen-panel type-ramp" ${APP}><div class="type-row type-head"><span>${zh ? '角色' : 'Role'}</span><span>${zh ? '样例' : 'Sample'}</span><div class="type-values">${tokens.densities.map(d => `<span data-col="${d.id}">${escape(pick(d, 'name', lang))}</span>`).join('')}</div></div>${rows.join('')}</div>`;
}

function spacingSpecimen(tokens, lang = 'en') {
  const scale = tokens.space.tokens.filter(token => !isDensity(token)).map(token =>
    `<div class="scale-row"><code>${token.name}</code><span class="space-bar" style="width: var(--${token.name})"></span><span>${token.value}</span></div>`);
  return `<div class="specimen-panel" ${APP}><div class="scale">${scale.join('')}</div></div>${tokenTable(tokens, tokens.space.tokens.filter(isDensity), { lang })}`;
}

function layoutSpecimen(tokens, lang = 'en') {
  return tokenTable(tokens, tokens.layout.tokens, { lang });
}

function radiusSpecimen(tokens) {
  const boxes = tokens.radius.tokens.map(token => `<figure class="radius-box"><span style="border-radius: var(--${token.name})"></span><figcaption><code>${token.name}</code> ${token.value}</figcaption></figure>`);
  return `<div class="specimen-panel" ${APP}><div class="radius-row">${boxes.join('')}</div></div>`;
}

function strokeSpecimen(_tokens, lang = 'en') {
  const zh = lang === 'zh';
  return `<div class="specimen-panel" ${APP}><div class="stroke-row">
<figure><span class="stroke-sample is-line"></span><figcaption><code>stroke-line</code> ${zh ? '分隔线' : 'divider'}</figcaption></figure>
<figure><span class="stroke-sample is-control"></span><figcaption><code>stroke-control</code> ${zh ? '必要的控件边界' : 'control boundary'}</figcaption></figure>
<figure><span class="stroke-sample is-field">${zh ? '输入内容' : 'Input text'}</span><figcaption>${zh ? '输入框：浅灰底加 1px 浅线' : 'Field: sunken fill + 1px line'}</figcaption></figure>
<figure><span class="stroke-sample is-dropzone">${zh ? '拖入文件' : 'Drop files here'}</span><figcaption><code>line-style-dropzone</code> ${zh ? '拖放区' : 'dropzone'}</figcaption></figure>
</div></div>`;
}

function elevationSpecimen(_tokens, lang = 'en') {
  const zh = lang === 'zh';
  return `<div class="specimen-panel elevation-panel" ${APP}><div class="elevation-row">
<figure><span class="elevation-card">${zh ? '纸面' : 'Paper'}</span><figcaption>${zh ? '0：细线，无阴影' : '0: hairline, no shadow'}</figcaption></figure>
<figure><span class="elevation-card is-control">${zh ? '控件' : 'Control'}</span><figcaption>1: <code>shadow-control</code></figcaption></figure>
<figure><span class="elevation-card is-float">${zh ? '浮层' : 'Float'}</span><figcaption>2: <code>shadow-float</code></figcaption></figure>
<figure><span class="elevation-card dn-glass is-glass">${zh ? '玻璃' : 'Glass'}</span><figcaption>${zh ? '玻璃' : 'Glass'}: <code>shadow-glass</code></figcaption></figure>
</div></div>`;
}

const FOUNDATION_SPECIMENS = {
  color: colorSpecimen, typography: typeSpecimen, spacing: spacingSpecimen, layout: layoutSpecimen, radius: radiusSpecimen,
  stroke: strokeSpecimen, elevation: elevationSpecimen
};

const lazyImages = html => html.replace(/<img\b(?![^>]*\bloading=)/g, '<img loading="lazy"');
const prefixAssets = (html, assetPrefix) => assetPrefix
  ? html.replaceAll('src="assets/', `src="${assetPrefix}assets/`).replaceAll('url(assets/', `url(${assetPrefix}assets/`)
  : html;
const specimen = (html, assetPrefix = '') => `<div class="specimen" ${APP}>${prefixAssets(lazyImages(html), assetPrefix)}</div>`;

function iconGrid(manifest, lang = 'en') {
  if (!manifest) return '';
  return manifest.groups.map(group => `<h4 class="icon-group-title">${escape(pick(group, 'title', lang))}</h4><ul class="icon-grid">${group.icons.map(icon =>
    `<li><svg class="dn-icon" aria-hidden="true"><use href="#dn-${icon.name}"/></svg><code>${icon.name}</code><span>${escape(pick(icon, 'label', lang))}</span></li>`).join('')}</ul>`).join('');
}
const sample = (label, text) => `<details class="sample"><summary>${label}</summary><pre><code>${escape(text).replaceAll('>', '&gt;')}</code></pre></details>`;

// ---------- Markdown ----------

export function renderMarkdown(path, markdown, tokens, { hoistSpecimen = false, lang = 'en', assetPrefix = '' } = {}) {
  const id = docId(path);
  let headings = 0;
  let firstHtml = null;
  const marked = new Marked({
    renderer: {
      heading({ tokens: text, depth }) {
        const inner = this.parser.parseInline(text);
        if (depth === 2) return `<h3 id="${id}-${++headings}">${inner}</h3>`;
        return `<h${Math.min(depth + 1, 6)}>${inner}</h${Math.min(depth + 1, 6)}>`;
      },
      code({ text, lang: codeLang }) {
        const language = (codeLang || '').split(/\s/)[0];
        if (language === 'html') {
          if (hoistSpecimen && firstHtml === null) { firstHtml = text; return sample('HTML', text); }
          return specimen(text, assetPrefix) + sample('HTML', text);
        }
        if (language === 'text') return `<pre class="wire"><code>${escape(text).replaceAll('>', '&gt;')}</code></pre>`;
        return sample(LANGUAGE[language] || (lang === 'zh' ? '代码' : 'Code'), text);
      },
      link({ href, tokens: text }) {
        const inner = this.parser.parseInline(text);
        if (/^https?:/.test(href)) return `<a href="${escape(href)}">${inner}</a>`;
        const [file, hash] = href.split('#');
        const resolved = file ? posix.normalize(posix.join(posix.dirname(path), file)) : '';
        const style = resolved.match(/^\.\.\/deernova-style\/(.+)$/)?.[1];
        if (style) return `<a href="guide.html#${anchorOf(style, hash) ?? 'overview'}">${inner}</a>`;
        const page = resolved.match(/^\.\.\/deernova-page\/(.+)$/)?.[1];
        if (page) return `<a href="page.html#${anchorOf(page, hash) ?? 'overview'}">${inner}</a>`;
        const material = resolved.match(/^\.\.\/deernova-material\/(.+)$/)?.[1];
        if (material) return `<a href="material.html#${MATERIAL_ANCHORS[material] ?? 'overview'}">${inner}</a>`;
        const target = file ? anchorOf(resolved, hash) : null;
        if (target) return `<a href="#${target}">${inner}</a>`;
        return hash ? inner : `<a href="${escape(href)}">${inner}</a>`;
      }
    }
  });
  const source = withoutTitle(markdown).replace(/<!-- tokens:([\w-]+) -->\n[\s\S]*?<!-- \/tokens -->/g,
    (_, name) => `\n<div data-generated="${name}"></div>\n`);
  let html = marked.parse(source)
    .replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-wrap"><table>$1</table></div>')
    .replace(/<code>(#[0-9a-f]{6}(?:[0-9a-f]{2})?)<\/code>/gi, '<span class="hex" style="--chip:$1"></span><code>$1</code>')
    .replace(/<div data-generated="([\w-]+)"><\/div>/g, (_, name) => {
      const component = tokens.components.find(item => item.id === name);
      if (component) return tokenTable(tokens, component.tokens, { lang });
      if (name === 'icons') return iconGrid(tokens.icons, lang);
      if (name === 'summary') return summaryTable(tokens, lang);
      if (name === 'scenes') return scenesTable(tokens, lang);
      return '';
    });
  if (firstHtml !== null) html = html.replace('</p>', `</p>${specimen(firstHtml, assetPrefix)}`);
  return html;
}

function docSection(path, markdown, tokens, { extra = '', hoistSpecimen = false, lang = 'en', assetPrefix = '' } = {}) {
  const id = docId(path);
  let body = renderMarkdown(path, markdown, tokens, { hoistSpecimen, lang, assetPrefix });
  if (extra) body = body.replace('</p>', `</p>${extra}`);
  return `<section class="doc" id="${id}" aria-labelledby="${id}-title">
<header class="doc-head"><h2 id="${id}-title">${escape(titleOf(markdown))}</h2><code class="doc-path">${escape(path)}</code></header>
<div class="doc-body">${body}</div>
</section>`;
}

const screens = (name, lang = 'en', assetPrefix = '') => (SCREENS[name] || []).map(([file, altEn, altZh]) => {
  const alt = lang === 'zh' ? altZh : altEn;
  const lightSuffix = lang === 'zh' ? '（浅色）' : ' (light)';
  const darkSuffix = lang === 'zh' ? '（深色）' : ' (dark)';
  return `<figure class="shot">
<img class="shot-light" src="${assetPrefix}assets/screens/${file}-light.png" alt="${alt}${lightSuffix}" loading="lazy">
<img class="shot-dark" src="${assetPrefix}assets/screens/${file}-dark.png" alt="${alt}${darkSuffix}" loading="lazy">
<figcaption>${alt}</figcaption></figure>`;
}).join('');

// Reference CSS from the component docs, applied to the live specimens on the page.
export async function referenceCss(root, lang = 'en') {
  const baseDir = skillDir('deernova-style', lang);
  const files = [...SECTIONS[1].docs.map(name => docPath(SECTIONS[1], name)), 'references/foundations/states.md', 'references/foundations/layout.md', 'references/foundations/motion.md', 'references/foundations/iconography.md', 'references/foundations/accessibility.md'];
  const out = [];
  for (const file of files) {
    const markdown = await read(join(root, baseDir, file));
    for (const [, css] of markdown.matchAll(/```css\n([\s\S]*?)```/g)) if (/\.(dn-|sr-only)/.test(css)) out.push(`/* ${file} */\n${css}`);
  }
  return out.join('\n');
}

export async function renderGuide(root, { lang = 'en', assetPrefix = '' } = {}) {
  const zh = lang === 'zh';
  const baseDir = skillDir('deernova-style', lang);
  const tokens = await readTokens(root);
  tokens.icons = await readIconManifest(root).catch(() => null);
  const skill = await read(join(root, baseDir, 'SKILL.md'));
  const nav = [`<a class="toc-top" href="#overview">${zh ? '总览' : 'Overview'}</a>`];
  const docs = [];

  const lede = withoutTitle(skill).trim().split('\n\n')[0];
  const scope = renderMarkdown('SKILL.md', sectionAny(skill, ['Scope', '管什么，不管什么']), tokens, { lang, assetPrefix });
  const hard = renderMarkdown('SKILL.md', sectionAny(skill, ['Hard Rules', '硬规则']), tokens, { lang, assetPrefix });
  const principles = renderMarkdown('SKILL.md', sectionAny(skill, ['Principles', '总则']), tokens, { lang, assetPrefix });
  const rules = renderMarkdown('SKILL.md', sectionAny(skill, ['Core Rules', '核心规则']), tokens, { lang, assetPrefix });

  const examplesPath = 'references/examples.md';
  const examplesMarkdown = await read(join(root, baseDir, examplesPath));
  const examples = renderMarkdown(examplesPath, withoutTitle(examplesMarkdown).replace(/^## /gm, '### '), tokens, { lang, assetPrefix });

  const ov = zh
    ? { scope: '管什么，不管什么', hard: '硬规则', principles: '总则', examples: '整页示例', rules: '核心规则' }
    : { scope: 'Scope', hard: 'Hard Rules', principles: 'Principles', examples: 'Full-Page Examples', rules: 'Core Rules' };

  const navItems = [];
  const overviewBlocks = [];
  if (scope.trim()) { navItems.push(`<li><a href="#overview-scope">${ov.scope}</a></li>`); overviewBlocks.push(`<h3 id="overview-scope">${ov.scope}</h3>${scope}`); }
  if (hard.trim()) { navItems.push(`<li><a href="#overview-hard">${ov.hard}</a></li>`); overviewBlocks.push(`<h3 id="overview-hard">${ov.hard}</h3>${hard}`); }
  navItems.push(`<li><a href="#overview-0">${ov.principles}</a></li>`, `<li><a href="#examples">${ov.examples}</a></li>`, `<li><a href="#overview-1">${ov.rules}</a></li>`);
  overviewBlocks.push(`<h3 id="overview-0">${ov.principles}</h3>${principles}`, `<h3 id="examples">${ov.examples}</h3>${examples}`, `<h3 id="overview-1">${ov.rules}</h3>${rules}`);

  nav.push(`<ol>${navItems.join('')}</ol>`);
  docs.push(`<section class="doc doc-overview" id="overview" aria-labelledby="overview-title">
<header class="overview-head"><h1 id="overview-title">Deernova Style</h1><p class="lede">${inline(lede)}</p></header>
<div class="doc-body">
${overviewBlocks.join('\n')}
</div>
</section>`);

  for (const group of SECTIONS) {
    const gTitle = sectionTitle(group, lang);
    nav.push(`<p class="toc-group">${gTitle}</p>`);
    for (const part of group.groups ?? [{ docs: group.docs }]) {
      if (part.title) {
        const pTitle = sectionTitle(part, lang);
        nav.push(`<p class="toc-subgroup">${pTitle}</p>`);
        docs.push(`<header class="doc-group" id="${group.id}-${part.id}"><span class="eyebrow">${gTitle}</span><h2>${pTitle}</h2></header>`);
      }
      nav.push('<ol>');
      for (const name of part.docs) {
        const path = docPath(group, name);
        const markdown = await read(join(root, baseDir, path));
        nav.push(`<li><a href="#${docId(path)}">${escape(titleOf(markdown))}</a></li>`);
        const extra = group.id === 'foundations' ? FOUNDATION_SPECIMENS[name]?.(tokens, lang) ?? ''
          : group.id === 'scenes' ? screens(name, lang, assetPrefix) : '';
        docs.push(docSection(path, markdown, tokens, { extra, hoistSpecimen: group.id === 'components', lang, assetPrefix }));
      }
      nav.push('</ol>');
    }
  }

  const copyBtn = zh ? '复制' : 'Copy';
  const downloads = DOWNLOADS[zh ? 'zh' : 'en'].map(([file, text]) => `<li><a class="download" href="${assetPrefix}assets/${file}" download><code>${file}</code><span>${text}</span></a></li>`).join('');
  const commandList = rows => rows.map(([command, text]) =>
    `<li><code>${command}</code><span>${text}</span><button class="dn-button is-sm" type="button" data-copy="${command}"><span data-copy-label>${copyBtn}</span></button></li>`).join('');

  const res = zh ? {
    group: '资源', filesNav: '文件与安装', reviewNav: '审查清单', tokensNav: '全部变量',
    lead: '这一页的内容都来自 <code>skills-zh/deernova-style/</code>：agent 读的是同一份 Markdown 和 <code>tokens.json</code>，所以页面和规范不会对不上。',
    filesH: '设计变量文件', projH: '装进项目',
    projP: '在项目根目录运行。skill 跟着仓库走：团队里谁拉代码都能读到同一份，每个项目可以停在自己的版本上。',
    projCmds: [
      ['npx @deernova/style@latest install --lang zh', '写入项目的 .agents/skills/deernova-style/'],
      ['npx @deernova/style@latest install --lang zh --agent claude', 'Claude Code：写入项目的 .claude/skills/deernova-style/'],
      ['npx @deernova/style@latest update', '更新到最新版本，自动保留已安装语言'],
      ['npx @deernova/style@latest doctor', '检查是否安装、是否被改过、是否最新']
    ],
    globH: '装到全局',
    globP: '装到用户目录，在你所有的项目里都能用，不用每个项目装一遍。',
    globCmds: [
      ['npx @deernova/style@latest install --global --lang zh --agent claude', 'Claude Code：写入 ~/.claude/skills/deernova-style/'],
      ['npx @deernova/style@latest install --global --lang zh', 'Codex：写入 $CODEX_HOME/skills/deernova-style/（默认 ~/.codex）'],
      ['npx @deernova/style@latest update --global --agent claude', '更新全局安装，参数和安装时一致'],
      ['npx @deernova/style@latest doctor --global --agent claude', '检查全局安装']
    ],
    foot: '装好后直接告诉 agent：「参考 deernova-style，给这个应用做一个设置页。」不想用 npm 时，也可以直接复制 <code>skills-zh/deernova-style/</code>（或英文版 <code>skills/deernova-style/</code>）到 skill 目录。',
    tokensLead: '由 <code>tokens.json</code> 生成的完整变量表，和 agent 读到的一致。',
    tokensSummary: '展开全部变量表'
  } : {
    group: 'Resources', filesNav: 'Files & Install', reviewNav: 'Review Checklist', tokensNav: 'All Tokens',
    lead: 'Everything on this page is rendered from <code>skills/deernova-style/</code> and <code>tokens.json</code> — the exact files agents read, so the docs never drift.',
    filesH: 'Token files', projH: 'Install into a project',
    projP: 'Run at the repository root so skills stay versioned with the project.',
    projCmds: [
      ['npx @deernova/style@latest install', 'Writes .agents/skills/deernova-style/'],
      ['npx @deernova/style@latest install --agent claude', 'Claude Code: writes .claude/skills/deernova-style/'],
      ['npx @deernova/style@latest update', 'Update to latest (pass the same --agent flag if used)'],
      ['npx @deernova/style@latest doctor', 'Verify installation integrity and check for updates']
    ],
    globH: 'Install globally',
    globP: 'Install into your user directory to use across all projects.',
    globCmds: [
      ['npx @deernova/style@latest install --global --agent claude', 'Claude Code: writes ~/.claude/skills/deernova-style/'],
      ['npx @deernova/style@latest install --global', 'Codex: writes $CODEX_HOME/skills/deernova-style/'],
      ['npx @deernova/style@latest update --global --agent claude', 'Update global installation'],
      ['npx @deernova/style@latest doctor --global --agent claude', 'Verify global installation']
    ],
    foot: 'Then tell your agent: “Using deernova-style, build a settings page for this app.” Add <code>--lang zh</code> for Chinese skills, or copy <code>skills/deernova-style/</code> directly without npm.',
    tokensLead: 'Complete token table generated from <code>tokens.json</code> — identical to what agents read.',
    tokensSummary: 'Expand full token table'
  };

  nav.push(`<p class="toc-group">${res.group}</p><ol><li><a href="#resources">${res.filesNav}</a></li><li><a href="#review">${res.reviewNav}</a></li><li><a href="#tokens">${res.tokensNav}</a></li></ol>`);
  docs.push(`<section class="doc" id="resources" aria-labelledby="resources-title">
<header class="doc-head"><h2 id="resources-title">${res.filesNav}</h2></header>
<div class="doc-body"><p>${res.lead}</p>
<h3 id="resources-1">${res.filesH}</h3><ul class="downloads">${downloads}</ul>
<h3 id="resources-2">${res.projH}</h3><p>${res.projP}</p><ul class="commands">${commandList(res.projCmds)}</ul>
<h3 id="resources-3">${res.globH}</h3><p>${res.globP}</p><ul class="commands">${commandList(res.globCmds)}</ul>
<p>${res.foot}</p></div>
</section>`);
  const review = await read(join(root, baseDir, 'references/review.md'));
  docs.push(docSection('references/review.md', review, tokens, { lang, assetPrefix }));
  const tokensMarkdown = renderTokensMarkdown(tokens, lang);
  docs.push(`<section class="doc" id="tokens" aria-labelledby="tokens-title">
<header class="doc-head"><h2 id="tokens-title">${res.tokensNav}</h2><code class="doc-path">references/tokens.md</code></header>
<div class="doc-body"><p>${res.tokensLead}</p><details class="sample is-long"><summary>${res.tokensSummary}</summary><div class="sample-body">${renderMarkdown('references/tokens.md', tokensMarkdown, tokens, { lang, assetPrefix })}</div></details></div>
</section>`);

  return { nav: nav.join('\n'), docs: docs.join('\n'), referenceCss: await referenceCss(root, lang) };
}

// Wrap each platform section (Web / Mac App / iPhone App, or 网页 / Mac 应用 / iPhone 应用) for filtering.
const PLATFORM = {
  '网页': 'web', 'Mac 应用': 'mac', 'iPhone 应用': 'ios',
  'Web': 'web', 'Mac App': 'mac', 'iPhone App': 'ios'
};
function pageSection(path, markdown, tokens, { lang = 'en', assetPrefix = '' } = {}) {
  const id = docId(path);
  const body = renderMarkdown(path, markdown, tokens, { lang, assetPrefix }).split(/(?=<h3 id=")/).map(chunk => {
    const platform = PLATFORM[chunk.match(/^<h3 id="[^"]+">([^<]+)<\/h3>/)?.[1]];
    return platform ? `<div class="platform" data-platform="${platform}">${chunk}</div>` : chunk;
  }).join('');
  return `<section class="doc" id="${id}" aria-labelledby="${id}-title">
<header class="doc-head"><h2 id="${id}-title">${escape(titleOf(markdown))}</h2><code class="doc-path">${escape(path)}</code></header>
<div class="doc-body">${body}</div>
</section>`;
}

// ---------- the page guide (skills/deernova-page) ----------

export const PAGE_SKILL_DIR = 'skills/deernova-page';

// Page docs listed in the page skill's Pages / 页面 table, in table order.
export async function pageDocs(root, lang = 'en') {
  const baseDir = skillDir('deernova-page', lang);
  const skill = await read(join(root, baseDir, 'SKILL.md'));
  const sec = sectionAny(skill, ['Pages', '页面']);
  return [...sec.matchAll(/\]\(references\/pages\/([\w-]+)\.md\)/g)].map(match => match[1]);
}

export async function renderPageGuide(root, { lang = 'en', assetPrefix = '' } = {}) {
  const zh = lang === 'zh';
  const baseDir = skillDir('deernova-page', lang);
  const tokens = await readTokens(root);
  const skill = await read(join(root, baseDir, 'SKILL.md'));
  const { version } = JSON.parse(await read(join(root, 'packages/page/package.json')));
  const lede = withoutTitle(skill).trim().split('\n\n')[0];

  const copy = zh ? {
    overview: '总览', first: '先读这三条', split: '和 Style 的分工', choose: '容易混的页面怎么选', workflow: '工作流程',
    pagesTitle: '页面', emptyTitle: '还没有页面', emptyBody: '先按 Style 的总则和整页示例搭。', emptyCta: '看整页示例',
    resGroup: '资源', installTitle: '安装', copyBtn: '复制',
    installLead: 'Page 的示例用的是 Style 的组件，所以要和 Style 装在同一个地方，命令和 Style 的一样：',
    commands: [
      ['npx @deernova/page@latest install --lang zh --agent claude', 'Claude Code：写入项目的 .claude/skills/deernova-page/'],
      ['npx @deernova/page@latest install --global --lang zh --agent claude', '写入 ~/.claude/skills/deernova-page/'],
      ['npx @deernova/page@latest update --agent claude', '更新到最新版本，自动保留已安装语言']
    ]
  } : {
    overview: 'Overview', first: 'Read First', split: 'Division with Style', choose: 'Choosing Similar Pages', workflow: 'Workflow',
    pagesTitle: 'Pages', emptyTitle: 'No pages yet', emptyBody: 'Start from the principles and full-page examples in Style.', emptyCta: 'View full-page examples',
    resGroup: 'Resources', installTitle: 'Install', copyBtn: 'Copy',
    installLead: 'Page examples reuse Style components — install both in the same location:',
    commands: [
      ['npx @deernova/page@latest install --agent claude', 'Claude Code: writes .claude/skills/deernova-page/'],
      ['npx @deernova/page@latest install --global --agent claude', 'Writes ~/.claude/skills/deernova-page/'],
      ['npx @deernova/page@latest update --agent claude', 'Update to latest']
    ]
  };

  const nav = [`<a class="toc-top" href="#overview">${copy.overview}</a>`];
  const firstMd = sectionAny(skill, ['Read First', '先读这三条']);
  const splitMd = sectionAny(skill, ['Division with deernova-style', '和 deernova-style 的分工']);
  const chooseMd = sectionAny(skill, ['Choosing Similar Pages', '容易混的页面怎么选']);
  const flowMd = sectionAny(skill, ['Workflow', '工作流程']);

  const docs = [`<section class="doc doc-overview" id="overview" aria-labelledby="overview-title">
<header class="overview-head"><h1 id="overview-title">Deernova Page</h1><p class="lede">${inline(lede)}</p></header>
<div class="doc-body">
${firstMd ? `<h3 id="overview-first">${copy.first}</h3>${renderMarkdown('SKILL.md', firstMd, tokens, { lang, assetPrefix })}` : ''}
${splitMd ? `<h3 id="overview-1">${copy.split}</h3>${renderMarkdown('SKILL.md', splitMd, tokens, { lang, assetPrefix })}` : ''}
${chooseMd ? `<h3 id="overview-choose">${copy.choose}</h3>${renderMarkdown('SKILL.md', chooseMd, tokens, { lang, assetPrefix })}` : ''}
${flowMd ? `<h3 id="overview-2">${copy.workflow}</h3>${renderMarkdown('SKILL.md', flowMd, tokens, { lang, assetPrefix })}` : ''}
</div>
</section>`];

  const pagesSec = sectionAny(skill, ['Pages', '页面']);
  const pages = await pageDocs(root, lang);
  const markdowns = new Map();
  for (const name of pages) markdowns.set(name, await read(join(root, baseDir, `references/pages/${name}.md`)));
  const groups = pagesSec.split(/^### /m).slice(1).map(part => ({
    title: part.split('\n')[0].trim(),
    names: [...part.matchAll(/\]\(references\/pages\/([\w-]+)\.md\)/g)].map(match => match[1])
  }));
  if (!groups.length && pages.length) groups.push({ title: copy.pagesTitle, names: pages });
  if (pages.length) {
    groups.forEach((group, index) => {
      nav.push(`<p class="toc-group">${escape(group.title)}</p>`, '<ol>');
      docs.push(`<header class="doc-group" id="group-${index + 1}"><h2>${escape(group.title)}</h2></header>`);
      for (const name of group.names) {
        const path = `references/pages/${name}.md`;
        nav.push(`<li><a href="#${docId(path)}">${escape(titleOf(markdowns.get(name)))}</a></li>`);
        docs.push(pageSection(path, markdowns.get(name), tokens, { lang, assetPrefix }));
      }
      nav.push('</ol>');
    });
  } else {
    nav.push(`<ol><li><a href="#pages">${copy.emptyTitle}</a></li></ol>`);
    docs.push(`<section class="doc" id="pages" aria-labelledby="pages-title">
<header class="doc-head"><h2 id="pages-title">${copy.pagesTitle}</h2></header>
<div class="doc-body"><div class="specimen" ${APP}><div class="dn-empty">
<svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>
<h3 class="dn-empty-title">${copy.emptyTitle}</h3>
<p class="dn-empty-body">${copy.emptyBody}</p>
<div class="dn-empty-actions"><a class="dn-button is-lg" href="guide.html#examples">${copy.emptyCta}</a></div>
</div></div></div>
</section>`);
  }

  nav.push(`<p class="toc-group">${copy.resGroup}</p><ol><li><a href="#resources">${copy.installTitle}</a></li></ol>`);
  const commands = copy.commands.map(([command, text]) =>
    `<li><code>${command}</code><span>${text}</span><button class="dn-button is-sm" type="button" data-copy="${command}"><span data-copy-label>${copy.copyBtn}</span></button></li>`).join('');
  docs.push(`<section class="doc" id="resources" aria-labelledby="resources-title">
<header class="doc-head"><h2 id="resources-title">${copy.installTitle}</h2></header>
<div class="doc-body"><p>${copy.installLead}</p><ul class="commands">${commands}</ul></div>
</section>`);

  const pageCss = [];
  for (const name of pages) {
    const path = `references/pages/${name}.md`;
    const markdown = markdowns.get(name);
    for (const [, css] of markdown.matchAll(/```css\n([\s\S]*?)```/g)) pageCss.push(`/* ${path} */\n${css}`);
  }
  return { pageNav: nav.join('\n'), pageDocs: docs.join('\n'), pageCss: pageCss.join('\n'), pageVersion: version, pageMark: productMark('page', 'mark-page', assetPrefix) };
}

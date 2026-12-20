import { join } from 'node:path';
import { escape, read } from './files.mjs';
import { renderIconsDoc } from './icon-catalog.mjs';
import { renderLoadersDoc } from './loader-page.mjs';
import { productMark } from './marks.mjs';
import { pick, readTokens, skillDir } from './design.mjs';
import { inline, renderMarkdown, section, withoutTitle } from './guide.mjs';
import { readIcons } from '../icons.mjs';
import { LOGOS_DIR, readLogoFiles } from '../logos.mjs';

const version = async (root, name) => JSON.parse(await read(join(root, 'packages', name, 'package.json'))).version;

const SET_ABOUT = {
  zh: { ai: 'AI 模型、AI 产品和 AI 平台', app: '公司和日常应用', file: '常见的文件格式，用在附件、文件列表和产物卡片上' },
  en: { ai: 'AI models, AI products, and platforms', app: 'Companies and everyday apps', file: 'Common file formats for attachments, file lists, and artifact cards' }
};

// Allow line breaks after CJK punctuation and commas.
const breakable = text => text.replace(/([、：,])/g, '$1<wbr>');

function renderLogosDoc({ manifest, logos }, lang = 'en', assetPrefix = '') {
  const zh = lang === 'zh';
  const card = logo => {
    const rep = pick(logo, 'for', lang);
    return `<li><span class="logo-art">
<img class="shot-light" src="${assetPrefix}assets/logos/${logo.set}/${logo.id}-light.svg" alt="" width="32" height="32" loading="lazy">
<img class="shot-dark" src="${assetPrefix}assets/logos/${logo.set}/${logo.id}-dark.svg" alt="" width="32" height="32" loading="lazy">
</span><span class="logo-name">${escape(pick(logo, 'name', lang))}</span>${rep ? `<span class="logo-for">${breakable(escape(rep))}</span>` : ''}<code>${logo.id}</code></li>`;
  };
  const count = id => logos.filter(logo => logo.set === id).length;
  const about = SET_ABOUT[zh ? 'zh' : 'en'];
  const sets = manifest.sets.map(set => `<h3 id="package-logos-${set.id}">${escape(pick(set, 'title', lang))}</h3>
<p>${zh ? `${about[set.id] ?? escape(set.title)}，共 ${count(set.id)} 个，文件在 <code>logos/${set.id}/</code>。` : `${about[set.id] ?? escape(pick(set, 'title', lang))} (${count(set.id)} total) in <code>logos/${set.id}/</code>.`}</p>
${set.groups.map(group => `<h4 class="logo-group-title" id="package-logos-${set.id}-${group.id}">${escape(pick(group, 'title', lang))}</h4>
<ul class="logo-grid">${logos.filter(logo => logo.set === set.id && logo.group === group.id).map(card).join('')}</ul>`).join('\n')}`).join('\n');

  const credits = Object.values(manifest.sources).filter(source => source.url).map(source =>
    `<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.name)}</a>${zh ? `（${escape(source.license)}）` : ` (${escape(source.license)})`}`).join(zh ? '、' : ', ');

  const copy = zh ? {
    title: 'Logo',
    lede: `${logos.length} 个 logo，分三套：AI logo（${count('ai')} 个）、App logo（${count('app')} 个）和文件类型（${count('file')} 个）。每个都有浅色、深色和单色三个 SVG：浅色和深色版在看得清时保留品牌色或格式的颜色，看不清时换成和文字一样的墨色；单色版跟随文字颜色。这一页跟着外观切换，显示的就是对应主题的文件。`,
    installTitle: '安装和使用',
    pictureHint: '按主题换文件，用 <code>&lt;picture&gt;</code>：',
    fileHead: '文件', useHead: '用在',
    lightFile: 'logos/&lt;套&gt;/&lt;id&gt;-light.svg', lightUse: '浅色背景',
    darkFile: 'logos/&lt;套&gt;/&lt;id&gt;-dark.svg', darkUse: '深色背景',
    monoFile: 'logos/&lt;套&gt;/&lt;id&gt;.svg', monoUse: '单色，<code>currentColor</code>。Deernova 以黑白灰为主，模型选择器、设置页、列表里优先用它，彩色版留给需要认出品牌的地方，比如官网的「支持的模型」',
    credit: `品牌图形来自社区开源的 ${credits}；这些都没有的，从 Wikimedia Commons、官网图标或 App Store 图标的 PNG 描成矢量。logo 是各公司的商标，只用来指代对应的产品。文件类型是 Deernova 自己画的（MIT）。文件在 <code>${LOGOS_DIR}</code>。`
  } : {
    title: 'Logos',
    lede: `${logos.length} logos across three sets: AI (${count('ai')}), App (${count('app')}), and File types (${count('file')}). Each ships in light, dark, and monochrome SVGs: light/dark variants keep brand color when contrast passes and fall back to ink otherwise; monochrome inherits <code>currentColor</code>.`,
    installTitle: 'Install & usage',
    pictureHint: 'Switch variants by theme with <code>&lt;picture&gt;</code>:',
    fileHead: 'File', useHead: 'Usage',
    lightFile: 'logos/&lt;set&gt;/&lt;id&gt;-light.svg', lightUse: 'Light surfaces',
    darkFile: 'logos/&lt;set&gt;/&lt;id&gt;-dark.svg', darkUse: 'Dark surfaces',
    monoFile: 'logos/&lt;set&gt;/&lt;id&gt;.svg', monoUse: 'Monochrome (<code>currentColor</code>). Preferred in model pickers, settings, and lists; reserve color variants for places that need immediate brand recognition.',
    credit: `Brand marks sourced from open-source sets: ${credits}; remaining entries are traced from official icons or favicons. Logos remain trademarks of their respective owners. File-type badges are original Deernova artwork (MIT). Source path: <code>${LOGOS_DIR}</code>.`
  };

  return `<section class="doc doc-package" id="package-logos" aria-labelledby="package-logos-title">
<header class="doc-head"><h2 id="package-logos-title">${copy.title}</h2><code class="doc-path">@deernova/material/logos</code></header>
<div class="doc-body">
<p class="lede">${copy.lede}</p>
<h3 id="package-logos-install">${copy.installTitle}</h3>
<pre><code>npm install @deernova/material</code></pre>
<p>${copy.pictureHint}</p>
<pre><code>&lt;picture&gt;
  &lt;source srcset=&quot;node_modules/@deernova/material/logos/ai/claude-dark.svg&quot; media=&quot;(prefers-color-scheme: dark)&quot;&gt;
  &lt;img src=&quot;node_modules/@deernova/material/logos/ai/claude-light.svg&quot; alt=&quot;Claude&quot; width=&quot;24&quot; height=&quot;24&quot;&gt;
&lt;/picture&gt;</code></pre>
<div class="table-wrap"><table><thead><tr><th>${copy.fileHead}</th><th>${copy.useHead}</th></tr></thead><tbody>
<tr><td><code>${copy.lightFile}</code></td><td>${copy.lightUse}</td></tr>
<tr><td><code>${copy.darkFile}</code></td><td>${copy.darkUse}</td></tr>
<tr><td><code>${copy.monoFile}</code></td><td>${copy.monoUse}</td></tr>
</tbody></table></div>
${sets}
<p class="doc-credit">${copy.credit}</p>
</div>
</section>`;
}

export async function renderMaterialGuide(root, { lang = 'en', assetPrefix = '' } = {}) {
  const zh = lang === 'zh';
  const { icons } = await readIcons(root);
  const logos = await readLogoFiles(root);
  const materialVersion = await version(root, 'material');
  const tokens = await readTokens(root);
  const baseDir = skillDir('deernova-material', lang);
  const skill = await read(join(root, baseDir, 'SKILL.md'));
  const lede = withoutTitle(skill).trim().split('\n\n')[0];

  const copy = zh ? {
    overview: '总览',
    nav: ['<a class="toc-top" href="#overview">总览</a>',
      '<p class="toc-group">图标与动效</p><ol><li><a href="#package-icons">图标</a></li><li><a href="#package-loaders">加载动效</a></li></ol><p class="toc-group">Logo</p><ol><li><a href="#package-logos">安装和使用</a></li><li><a href="#package-logos-ai">AI logo</a></li><li><a href="#package-logos-app">App logo</a></li><li><a href="#package-logos-file">文件类型</a></li></ol>',
      '<p class="toc-group">资源</p><ol><li><a href="#resources">安装</a></li></ol>'],
    packages: [
      ['图标', '@deernova/material/icons', `${icons.length} 个线性图标，24×24 网格、1.75 描边，颜色跟随文字。`, '#package-icons'],
      ['加载动效', '@deernova/material/loaders', 'AI 正在思考、搜索、读取、写入时的加载动效。', '#package-loaders'],
      ['Logo', '@deernova/material/logos', `${logos.logos.length} 个 logo：AI 模型和工具一套，公司和常用应用一套，文件类型一套；浅色、深色、单色各一份 SVG。`, '#package-logos']
    ],
    pkgIntro: `都在一个 npm 包里：<code>@deernova/material</code> <span class="doc-version">v${materialVersion}</span>，素材和给 agent 读的 skill 一起发布。`,
    thAsset: '素材', thImport: '引用', thDesc: '内容',
    splitHeading: '和 Style 的分工', splitKey: '和 deernova-style 的分工',
    rulesHeading: '总则', rulesKey: '总则',
    installTitle: '安装',
    installLead: '上面的分工和总则来自 <code>skills-zh/deernova-material/</code>，agent 读的是同一份，skill 里还有图标对应的 SF Symbol 和全部 logo 的 id。素材的尺寸和颜色由 Style 决定，所以和 Style 装在同一个地方：',
    commands: [
      ['npx @deernova/material@latest install --lang zh --agent claude', 'Claude Code：写入项目的 .claude/skills/deernova-material/'],
      ['npx @deernova/material@latest install --global --lang zh --agent claude', '写入 ~/.claude/skills/deernova-material/'],
      ['npx @deernova/material@latest update --agent claude', '更新到最新版本，自动保留已安装语言']
    ],
    installFoot: '装好后直接告诉 agent：「参考 deernova-material，给模型选择器配上 logo。」项目里要用素材本身时，再把同一个包装成依赖：<code>npm install @deernova/material</code>。',
    copyBtn: '复制'
  } : {
    overview: 'Overview',
    nav: ['<a class="toc-top" href="#overview">Overview</a>',
      '<p class="toc-group">Icons & Loaders</p><ol><li><a href="#package-icons">Icons</a></li><li><a href="#package-loaders">Loaders</a></li></ol><p class="toc-group">Logos</p><ol><li><a href="#package-logos">Install & usage</a></li><li><a href="#package-logos-ai">AI logos</a></li><li><a href="#package-logos-app">App logos</a></li><li><a href="#package-logos-file">File types</a></li></ol>',
      '<p class="toc-group">Resources</p><ol><li><a href="#resources">Install</a></li></ol>'],
    packages: [
      ['Icons', '@deernova/material/icons', `${icons.length} stroke icons on a 24×24 grid (1.75px stroke, currentColor).`, '#package-icons'],
      ['Loaders', '@deernova/material/loaders', 'Mathematical-curve stroke loaders for AI thinking, searching, reading, writing, and tool use.', '#package-loaders'],
      ['Logos', '@deernova/material/logos', `${logos.logos.length} logos across AI, App, and File sets — each in light, dark, and monochrome SVG.`, '#package-logos']
    ],
    pkgIntro: `All shipped in one npm package: <code>@deernova/material</code> <span class="doc-version">v${materialVersion}</span>, bundling both assets and the agent skill.`,
    thAsset: 'Asset', thImport: 'Import', thDesc: 'Contents',
    splitHeading: 'Division with Style', splitKey: 'Division with deernova-style',
    rulesHeading: 'Rules', rulesKey: 'Rules',
    installTitle: 'Install',
    installLead: 'The skill above comes from <code>skills/deernova-material/</code> — the same files agents read, including SF Symbol mappings and every logo ID. Install it beside Style:',
    commands: [
      ['npx @deernova/material@latest install --agent claude', 'Claude Code: writes .claude/skills/deernova-material/'],
      ['npx @deernova/material@latest install --global --agent claude', 'Writes ~/.claude/skills/deernova-material/'],
      ['npx @deernova/material@latest update --agent claude', 'Update to the latest version']
    ],
    installFoot: 'Then tell your agent: “Using deernova-material, add model logos to the picker.” To import the assets directly in code, install <code>npm install @deernova/material</code>.',
    copyBtn: 'Copy'
  };

  const splitMd = section(skill, copy.splitKey) || section(skill, '和 deernova-style 的分工');
  const rulesMd = section(skill, copy.rulesKey) || section(skill, '总则');
  const docs = [`<section class="doc doc-overview" id="overview" aria-labelledby="overview-title">
<header class="overview-head"><h1 id="overview-title">Deernova Material</h1><p class="lede">${inline(lede)}</p></header>
<div class="doc-body"><p>${copy.pkgIntro}</p>
<div class="table-wrap"><table><thead><tr><th>${copy.thAsset}</th><th>${copy.thImport}</th><th>${copy.thDesc}</th></tr></thead><tbody>
${copy.packages.map(([name, path, text, href]) => `<tr><td><a href="${href}">${name}</a></td><td><code>${path}</code></td><td>${text}</td></tr>`).join('\n')}
</tbody></table></div>
<h3 id="overview-1">${copy.splitHeading}</h3>${renderMarkdown('SKILL.md', splitMd, tokens, { lang })}
<h3 id="overview-2">${copy.rulesHeading}</h3>${renderMarkdown('SKILL.md', rulesMd, tokens, { lang })}
</div>
</section>`];
  docs.push(await renderIconsDoc(root, lang));
  docs.push(renderLoadersDoc(icons.find(icon => icon.name === 'thinking').body.join(''), lang));
  docs.push(renderLogosDoc(logos, lang, assetPrefix));
  const commands = copy.commands.map(([command, text]) =>
    `<li><code>${command}</code><span>${text}</span><button class="dn-button is-sm" type="button" data-copy="${command}"><span data-copy-label>${copy.copyBtn}</span></button></li>`).join('');
  docs.push(`<section class="doc" id="resources" aria-labelledby="resources-title">
<header class="doc-head"><h2 id="resources-title">${copy.installTitle}</h2></header>
<div class="doc-body"><p>${copy.installLead}</p><ul class="commands">${commands}</ul>
<p>${copy.installFoot}</p></div>
</section>`);
  return { materialNav: copy.nav.join('\n'), materialDocs: docs.join('\n'), materialMark: productMark('material', 'mark-material', assetPrefix) };
}

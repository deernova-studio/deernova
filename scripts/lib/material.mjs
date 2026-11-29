import { join } from 'node:path';
import { escape, read } from './files.mjs';
import { renderIconsDoc } from './icon-catalog.mjs';
import { renderLoadersDoc } from './loader-page.mjs';
import { productMark } from './marks.mjs';
import { MATERIAL_SKILL_DIR, readTokens } from './design.mjs';
import { inline, renderMarkdown, section, withoutTitle } from './guide.mjs';
import { readIcons } from '../icons.mjs';
import { LOGOS_DIR, readLogoFiles } from '../logos.mjs';

// The Material page: the deernova-material skill's overview, then the assets it documents. Icons and loaders
// all ship in @deernova/material. The logo files are served from packages/material/logos at assets/logos/.
const version = async (root, name) => JSON.parse(await read(join(root, 'packages', name, 'package.json'))).version;

const SET_ABOUT = { ai: 'AI 模型、AI 产品和 AI 平台', app: '公司和日常应用', file: '常见的文件格式，用在附件、文件列表和产物卡片上' };

// A line never breaks before ".", so ".png、.jpg、.gif" would be one unbreakable run; allow breaks after 、 and ：.
const breakable = text => text.replace(/([、：])/g, '$1<wbr>');

function renderLogosDoc({ manifest, logos }) {
  const card = logo => `<li><span class="logo-art">
<img class="shot-light" src="assets/logos/${logo.set}/${logo.id}-light.svg" alt="" width="32" height="32" loading="lazy">
<img class="shot-dark" src="assets/logos/${logo.set}/${logo.id}-dark.svg" alt="" width="32" height="32" loading="lazy">
</span><span class="logo-name">${escape(logo.name)}</span>${logo.for ? `<span class="logo-for">${breakable(escape(logo.for))}</span>` : ''}<code>${logo.id}</code></li>`;
  const count = id => logos.filter(logo => logo.set === id).length;
  const sets = manifest.sets.map(set => `<h3 id="package-logos-${set.id}">${escape(set.title)}</h3>
<p>${SET_ABOUT[set.id] ?? escape(set.title)}，共 ${count(set.id)} 个，文件在 <code>logos/${set.id}/</code>。</p>
${set.groups.map(group => `<h4 class="logo-group-title" id="package-logos-${set.id}-${group.id}">${escape(group.title)}</h4>
<ul class="logo-grid">${logos.filter(logo => logo.set === set.id && logo.group === group.id).map(card).join('')}</ul>`).join('\n')}`).join('\n');
  const credits = Object.values(manifest.sources).filter(source => source.url).map(source =>
    `<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.name)}</a>（${escape(source.license)}）`).join('、');
  return `<section class="doc doc-package" id="package-logos" aria-labelledby="package-logos-title">
<header class="doc-head"><h2 id="package-logos-title">Logo</h2><code class="doc-path">@deernova/material/logos</code></header>
<div class="doc-body">
<p class="lede">${logos.length} 个 logo，分三套：AI logo（${count('ai')} 个）、App logo（${count('app')} 个）和文件类型（${count('file')} 个）。每个都有浅色、深色和单色三个 SVG：浅色和深色版在看得清时保留品牌色或格式的颜色，看不清时换成和文字一样的墨色；单色版跟随文字颜色。这一页跟着外观切换，显示的就是对应主题的文件。</p>
<h3 id="package-logos-install">安装和使用</h3>
<pre><code>npm install @deernova/material</code></pre>
<p>按主题换文件，用 <code>&lt;picture&gt;</code>：</p>
<pre><code>&lt;picture&gt;
  &lt;source srcset=&quot;node_modules/@deernova/material/logos/ai/claude-dark.svg&quot; media=&quot;(prefers-color-scheme: dark)&quot;&gt;
  &lt;img src=&quot;node_modules/@deernova/material/logos/ai/claude-light.svg&quot; alt=&quot;Claude&quot; width=&quot;24&quot; height=&quot;24&quot;&gt;
&lt;/picture&gt;</code></pre>
<div class="table-wrap"><table><thead><tr><th>文件</th><th>用在</th></tr></thead><tbody>
<tr><td><code>logos/&lt;套&gt;/&lt;id&gt;-light.svg</code></td><td>浅色背景</td></tr>
<tr><td><code>logos/&lt;套&gt;/&lt;id&gt;-dark.svg</code></td><td>深色背景</td></tr>
<tr><td><code>logos/&lt;套&gt;/&lt;id&gt;.svg</code></td><td>单色，<code>currentColor</code>。Deernova 以黑白灰为主，模型选择器、设置页、列表里优先用它，彩色版留给需要认出品牌的地方，比如官网的「支持的模型」</td></tr>
</tbody></table></div>
${sets}
<p class="doc-credit">品牌图形来自社区开源的 ${credits}；这些都没有的，从 Wikimedia Commons、官网图标或 App Store 图标的 PNG 描成矢量。logo 是各公司的商标，只用来指代对应的产品。文件类型是 Deernova 自己画的（MIT）。文件在 <code>${LOGOS_DIR}</code>。</p>
</div>
</section>`;
}

export async function renderMaterialGuide(root) {
  const { icons } = await readIcons(root);
  const logos = await readLogoFiles(root);
  const materialVersion = await version(root, 'material');
  const tokens = await readTokens(root);
  const skill = await read(join(root, MATERIAL_SKILL_DIR, 'SKILL.md'));
  const lede = withoutTitle(skill).trim().split('\n\n')[0];
  const nav = ['<a class="toc-top" href="#overview">总览</a>',
    '<p class="toc-group">图标与动效</p><ol><li><a href="#package-icons">图标</a></li><li><a href="#package-loaders">加载动效</a></li></ol><p class="toc-group">Logo</p><ol><li><a href="#package-logos">安装和使用</a></li><li><a href="#package-logos-ai">AI logo</a></li><li><a href="#package-logos-app">App logo</a></li><li><a href="#package-logos-file">文件类型</a></li></ol>',
    '<p class="toc-group">资源</p><ol><li><a href="#resources">安装</a></li></ol>'];
  const packages = [
    ['图标', '@deernova/material/icons', `${icons.length} 个线性图标，24×24 网格、1.75 描边，颜色跟随文字。`, '#package-icons'],
    ['加载动效', '@deernova/material/loaders', 'AI 正在思考、搜索、读取、写入时的加载动效。', '#package-loaders'],
    ['Logo', '@deernova/material/logos', `${logos.logos.length} 个 logo：AI 模型和工具一套，公司和常用应用一套，文件类型一套；浅色、深色、单色各一份 SVG。`, '#package-logos']
  ];
  const docs = [`<section class="doc doc-overview" id="overview" aria-labelledby="overview-title">
<header class="overview-head"><h1 id="overview-title">Deernova Material</h1><p class="lede">${inline(lede)}</p></header>
<div class="doc-body"><p>都在一个 npm 包里：<code>@deernova/material</code> <span class="doc-version">v${materialVersion}</span>，素材和给 agent 读的 skill 一起发布。</p>
<div class="table-wrap"><table><thead><tr><th>素材</th><th>引用</th><th>内容</th></tr></thead><tbody>
${packages.map(([name, path, text, href]) => `<tr><td><a href="${href}">${name}</a></td><td><code>${path}</code></td><td>${text}</td></tr>`).join('\n')}
</tbody></table></div>
<h3 id="overview-1">和 Style 的分工</h3>${renderMarkdown('SKILL.md', section(skill, '和 deernova-style 的分工'), tokens)}
<h3 id="overview-2">总则</h3>${renderMarkdown('SKILL.md', section(skill, '总则'), tokens)}
</div>
</section>`];
  docs.push(await renderIconsDoc(root));
  docs.push(renderLoadersDoc(icons.find(icon => icon.name === 'thinking').body.join('')));
  docs.push(renderLogosDoc(logos));
  const commands = [
    ['npx @deernova/material@latest install --agent claude', 'Claude Code：写入项目的 .claude/skills/deernova-material/'],
    ['npx @deernova/material@latest install --global --agent claude', '写入 ~/.claude/skills/deernova-material/'],
    ['npx @deernova/material@latest update --agent claude', '更新到最新版本，参数和安装时一致']
  ].map(([command, text]) => `<li><code>${command}</code><span>${text}</span></li>`).join('');
  docs.push(`<section class="doc" id="resources" aria-labelledby="resources-title">
<header class="doc-head"><h2 id="resources-title">安装</h2></header>
<div class="doc-body"><p>上面的分工和总则来自 <code>skills/deernova-material/</code>，agent 读的是同一份，skill 里还有图标对应的 SF Symbol 和全部 logo 的 id。素材的尺寸和颜色由 Style 决定，所以和 Style 装在同一个地方：</p><ul class="commands">${commands}</ul>
<p>装好后直接告诉 agent：「参考 deernova-material，给模型选择器配上 logo。」项目里要用素材本身时，再把同一个包装成依赖：<code>npm install @deernova/material</code>。</p></div>
</section>`);
  return { materialNav: nav.join('\n'), materialDocs: docs.join('\n'), materialMark: productMark('material', 'mark-material') };
}

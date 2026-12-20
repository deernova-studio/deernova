import { escape } from './files.mjs';
import { pick } from './design.mjs';
import { readIcons } from '../icons.mjs';

// The icons section of the Material page: what the set is, an app put together from it, install, and every icon by group.
const use = (name, size) => `<svg class="dn-icon"${size ? ` style="width:${size}px;height:${size}px"` : ''} aria-hidden="true"><use href="#dn-${name}"/></svg>`;
const button = (name, label) => `<button class="dn-icon-button" type="button" aria-label="${label}">${use(name)}</button>`;

export async function renderIconsDoc(root, lang = 'en') {
  const { manifest, icons } = await readIcons(root);
  const zh = lang === 'zh';
  const copy = zh ? {
    title: '图标',
    lede: `AI 应用常用的 ${icons.length} 个线性图标：${manifest.grid}×${manifest.grid} 网格、${manifest.stroke} 描边、圆头圆角、无填充，颜色跟随文字。多大、什么颜色见 Style 的<a href="guide.html#foundations-iconography">图标</a>；每个图标对应的 SF Symbol 写在 deernova-material 的图标名单里。`,
    sidebarAria: '示例侧边栏',
    collapse: '收起侧边栏', search: '搜索', newChat: '新对话',
    nav: [['home', '首页'], ['folder', '项目'], ['history', '最近'], ['settings', '设置']],
    step1: '已思考 12 秒',
    step2: '已运行 2 个命令，已读取 1 个文件',
    actions: [['copy', '复制'], ['thumbs-up', '赞'], ['thumbs-down', '踩'], ['regenerate', '重新生成'], ['branch', '分支'], ['share', '分享']],
    composer: '描述你要做的事，输入 @ 引用文件，/ 使用命令',
    tools: [['plus', '添加'], ['attach', '附件'], ['mention', '提及'], ['command', '命令'], ['web', '联网搜索']],
    voice: '语音', send: '发送',
    installTitle: '安装和使用',
    svgHelper: '用 <code>svg()</code> 生成一个内联图标；只有图标的按钮给一个 <code>label</code>，旁边有文字时不给：',
    sendLabel: '发送',
    spriteNote: '页面里图标多时，内联一次 <code>@deernova/material/icons/sprite.svg</code>，再按名字引用：'
  } : {
    title: 'Icons',
    lede: `${icons.length} stroke icons for AI and content apps: ${manifest.grid}×${manifest.grid} grid, ${manifest.stroke}px stroke, round caps and joins, no fill, inheriting <code>currentColor</code>. See <a href="guide.html#foundations-iconography">Iconography</a> in Style for sizes and colors; SF Symbol mappings live in the <code>deernova-material</code> skill.`,
    sidebarAria: 'Example sidebar',
    collapse: 'Collapse sidebar', search: 'Search', newChat: 'New chat',
    nav: [['home', 'Home'], ['folder', 'Projects'], ['history', 'Recent'], ['settings', 'Settings']],
    step1: 'Thought for 12s',
    step2: 'Ran 2 commands, read 1 file',
    actions: [['copy', 'Copy'], ['thumbs-up', 'Like'], ['thumbs-down', 'Dislike'], ['regenerate', 'Regenerate'], ['branch', 'Branch'], ['share', 'Share']],
    composer: 'Describe what you want to do, type @ to reference files, / for commands',
    tools: [['plus', 'Add'], ['attach', 'Attach'], ['mention', 'Mention'], ['command', 'Command'], ['web', 'Web search']],
    voice: 'Voice', send: 'Send',
    installTitle: 'Install & usage',
    svgHelper: 'Use <code>svg()</code> for inline icons. Pass <code>label</code> for icon-only buttons; omit it when adjacent text is visible:',
    sendLabel: 'Send',
    spriteNote: 'When a page uses many icons, inline <code>@deernova/material/icons/sprite.svg</code> once and reference by name:'
  };

  return `<section class="doc doc-package" id="package-icons" aria-labelledby="package-icons-title">
<header class="doc-head"><h2 id="package-icons-title">${copy.title}</h2><code class="doc-path">@deernova/material/icons</code></header>
<div class="doc-body">
<p class="lede">${copy.lede}</p>
<div class="specimen" data-density="desktop"><div class="icons-context">
  <nav class="icons-sidebar" aria-label="${copy.sidebarAria}">
    <div class="icons-row">${button('sidebar', copy.collapse)}<span class="icons-spacer"></span>${button('search', copy.search)}${button('new-chat', copy.newChat)}</div>
    ${copy.nav.map(([icon, label], i) => `<a class="icons-nav${i === 0 ? ' is-current' : ''}">${use(icon)}${label}</a>`).join('')}
  </nav>
  <div class="icons-main">
    <div class="icons-step">${use('thinking')}${copy.step1}${use('chevron-right', 14)}</div>
    <div class="icons-step">${use('tool')}${copy.step2}${use('chevron-down', 14)}</div>
    <div class="icons-actions">${copy.actions.map(([name, label]) => button(name, label)).join('')}</div>
    <div class="icons-composer"><span class="icons-composer-text">${copy.composer}</span>
      <div class="icons-row">${copy.tools.map(([name, label]) => button(name, label)).join('')}<span class="icons-spacer"></span>${button('voice', copy.voice)}<button class="icons-send" type="button" aria-label="${copy.send}">${use('send')}</button></div>
    </div>
  </div>
</div></div>
<h3 id="package-icons-install">${copy.installTitle}</h3>
<pre><code>npm install @deernova/material</code></pre>
<p>${copy.svgHelper}</p>
<pre><code>import { svg } from '@deernova/material/icons';
button.innerHTML = svg('send', { label: '${copy.sendLabel}' });</code></pre>
<p>${copy.spriteNote}</p>
<pre><code>&lt;svg class=&quot;dn-icon&quot; aria-hidden=&quot;true&quot;&gt;&lt;use href=&quot;#dn-send&quot;/&gt;&lt;/svg&gt;</code></pre>
${manifest.groups.map(group => `<h3 id="package-icons-${group.id}">${escape(pick(group, 'title', lang))}</h3>
<ul class="icon-grid">${group.icons.map(icon =>
    `<li>${use(icon.name)}<code>${icon.name}</code><span>${escape(pick(icon, 'label', lang))}</span></li>`).join('')}</ul>`).join('\n')}
</div>
</section>`;
}

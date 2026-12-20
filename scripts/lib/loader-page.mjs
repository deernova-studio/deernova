// The loaders section of the Material page: live <dn-loader> elements defined by the page script.
const LOADERS = {
  zh: [
    { name: 'thinking', title: '思考', use: 'AI 正在思考。', curve: '三瓣玫瑰线 r = cos 3θ，花瓣加宽（|cos 3θ|^0.6），一个花瓣朝上', lap: '5.2 秒', rest: '落成 <code>thinking</code> 图标，就是「已思考 12 秒」前面那个图标', status: '正在思考' },
    { name: 'deep-thinking', title: '深度思考', use: 'AI 在深度思考模式下思考。', curve: '五瓣玫瑰线 r = cos 5θ', lap: '7.6 秒', rest: '换成 <code>thinking</code> 图标和「已深度思考 2 分钟」', status: '正在深度思考' },
    { name: 'searching', title: '搜索', use: 'AI 正在联网搜索、在代码库或知识库里查找。', curve: '阿基米德螺线，两圈，向外再收回', lap: '3.6 秒', rest: '换成这一步的结果', status: '正在搜索 deernova icons' },
    { name: 'reading', title: '读取', use: 'AI 正在读取文件、网页或附件。', curve: '三行来回，像目光一行行往下读', lap: '3.2 秒', rest: '换成这一步的结果', status: '正在读取 3 个文件' },
    { name: 'writing', title: '写入', use: 'AI 正在写入或修改文件、生成产物。', curve: '三个相连的草写圈（摆线），写完再倒回', lap: '3.6 秒', rest: '换成这一步的结果', status: '正在写入 app.tsx' },
    { name: 'working', title: '运行工具', use: 'AI 正在运行其他工具：命令、脚本、外部服务。', curve: '1:2 利萨如曲线（∞）', lap: '3 秒', rest: '换成这一步的结果', status: '正在运行命令' },
    { name: 'spinner', title: '普通加载', use: '其他所有加载：按钮里、正在进行的步骤和任务、侧边栏会话、@ 提及的远程搜索、重新连接。', curve: '圆', lap: '0.9 秒（减弱动态效果时 2.4 秒）', rest: '消失', status: '正在保存' }
  ],
  en: [
    { name: 'thinking', title: 'Thinking', use: 'AI is thinking.', curve: '3-petal rose r = cos 3θ (widened |cos 3θ|^0.6), one petal upright', lap: '5.2s', rest: 'Settles into the <code>thinking</code> icon beside “Thought for 12s”', status: 'Thinking' },
    { name: 'deep-thinking', title: 'Deep thinking', use: 'AI is running extended reasoning.', curve: '5-petal rose r = cos 5θ', lap: '7.6s', rest: 'Switches to the <code>thinking</code> icon and “Thought for 2m”', status: 'Deep thinking' },
    { name: 'searching', title: 'Searching', use: 'AI is searching the web, codebase, or knowledge base.', curve: 'Archimedean spiral, two turns out and back', lap: '3.6s', rest: 'Replaced by step result', status: 'Searching deernova icons' },
    { name: 'reading', title: 'Reading', use: 'AI is reading files, pages, or attachments.', curve: 'Three-line sweep, like eyes scanning text', lap: '3.2s', rest: 'Replaced by step result', status: 'Reading 3 files' },
    { name: 'writing', title: 'Writing', use: 'AI is writing/editing files or generating an artifact.', curve: 'Three connected cursive cycloid loops, rewinding on completion', lap: '3.6s', rest: 'Replaced by step result', status: 'Writing app.tsx' },
    { name: 'working', title: 'Working', use: 'AI is running tools: shell commands, scripts, or external integrations.', curve: '1:2 Lissajous figure-eight (∞)', lap: '3.0s', rest: 'Replaced by step result', status: 'Running command' },
    { name: 'spinner', title: 'Spinner', use: 'All non-AI loading: buttons, generic rows, sidebar threads, remote @ lookups, reconnecting.', curve: 'Circle', lap: '0.9s (2.4s reduced motion)', rest: 'Disappears', status: 'Saving' }
  ]
};

const sizes = name => `<div class="loaders-sizes">${[14, 16, 20, 32, 64].map(size =>
  `<figure><dn-loader name="${name}" style="--loader-size:${size}px"></dn-loader><figcaption>${size}</figcaption></figure>`).join('')}</div>`;

export function renderLoadersDoc(thinkingIcon, lang = 'en') {
  const zh = lang === 'zh';
  const list = LOADERS[zh ? 'zh' : 'en'];
  const copy = zh ? {
    title: '加载动效',
    lede: '一笔单色的线沿着数学曲线走，尾巴逐渐变细，后面是很淡的完整曲线。AI 在做什么，就用哪条曲线：思考、深度思考、搜索、读取、写入、运行工具各有一条，其他加载用圆。网格和描边与图标相同（24×24、1.75），颜色跟随文字，不依赖任何库。什么时候用哪个见<a href="guide.html#components-skeleton">加载状态</a>。',
    installTitle: '安装和使用',
    installText: '定义一次自定义元素，之后直接写标签；加上 <code>done</code> 属性时停下。需要自己控制时用 <code>createLoader(容器, \'thinking\')</code>，它返回 <code>stop()</code> 和 <code>destroy()</code>；尺寸默认 <code>icon-size-md</code>，用 <code>--loader-size</code> 改。',
    chooseTitle: '选哪个',
    headers: ['名字', '用在', '曲线', '一圈', '停下后'],
    restTitle: '停下与图标',
    restText: '思考结束时调用 <code>stop()</code>：线在 240ms 内补满整条曲线、粗细变均匀，停下来就是 <code>thinking</code> 图标，后面的文字换成「已思考 12 秒」。开启「减弱动态效果」时从头到尾只显示这个图标。',
    thinking: '正在思考', zeroSec: '0 秒', finish: '思考完成', restart: '重新开始',
    iconCap: 'thinking 图标', settledCap: 'thinking 动效停下后',
    credit: '「让线沿数学曲线走」的思路受 <a href="https://github.com/Paidax01/math-curve-loaders" target="_blank" rel="noopener noreferrer">Paidax01/math-curve-loaders</a> 启发；曲线参数、单笔变细的画法和代码都是 Deernova 独立实现的。MIT 许可。'
  } : {
    title: 'Loaders',
    lede: 'A single monochrome stroke tracing a mathematical curve with a tapered tail over a faint guide path. Each AI state has its own curve — thinking, deep thinking, searching, reading, writing, and tool use — while generic loading uses a plain circle. Built on the same 24×24, 1.75px icon grid with <code>currentColor</code> and zero dependencies. See <a href="guide.html#components-skeleton">Loading States</a> in Style.',
    installTitle: 'Install & usage',
    installText: 'Register the custom element once and drop in the tag; add the <code>done</code> attribute to settle. For manual control, call <code>createLoader(slot, \'thinking\')</code> which returns <code>stop()</code> and <code>destroy()</code>. Defaults to <code>icon-size-md</code>; override with <code>--loader-size</code>.',
    chooseTitle: 'Choosing a loader',
    headers: ['Name', 'Use for', 'Curve', 'Period', 'When stopped'],
    restTitle: 'Settling into the icon',
    restText: 'Calling <code>stop()</code> completes the stroke smoothly in 240ms with even weight, landing directly on the <code>thinking</code> icon as the status switches to “Thought for 12s”. With <code>prefers-reduced-motion</code>, the static icon is shown from the start.',
    thinking: 'Thinking', zeroSec: '0s', finish: 'Finish thinking', restart: 'Restart',
    iconCap: 'thinking icon', settledCap: 'thinking loader settled',
    credit: 'Inspired by the mathematical-curve stroke concept from <a href="https://github.com/Paidax01/math-curve-loaders" target="_blank" rel="noopener noreferrer">Paidax01/math-curve-loaders</a>; all curve parameters, tapered-stroke rendering, and code in Deernova are independently implemented (MIT).'
  };

  return `<section class="doc doc-package" id="package-loaders" aria-labelledby="package-loaders-title">
<header class="doc-head"><h2 id="package-loaders-title">${copy.title}</h2><code class="doc-path">@deernova/material/loaders</code></header>
<div class="doc-body">
<p class="lede">${copy.lede}</p>
<div class="specimen" data-density="desktop"><div class="loaders-hero">${list.map(item => `<figure><dn-loader name="${item.name}" style="--loader-size:48px"></dn-loader><figcaption><code>${item.name}</code>${item.title}</figcaption></figure>`).join('')}</div></div>
<h3 id="package-loaders-install">${copy.installTitle}</h3>
<pre><code>npm install @deernova/material</code></pre>
<p>${copy.installText}</p>
<pre><code>import { defineLoaderElement } from '@deernova/material/loaders';
defineLoaderElement();

&lt;dn-loader name=&quot;thinking&quot;&gt;&lt;/dn-loader&gt;</code></pre>
<h3 id="package-loaders-choose">${copy.chooseTitle}</h3>
<div class="table-wrap"><table><thead><tr>${copy.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
${list.map(item => `<tr><td><code>${item.name}</code></td><td>${item.use}</td><td>${item.curve}</td><td>${item.lap}</td><td>${item.rest}</td></tr>`).join('\n')}
</tbody></table></div>
${list.map(item => `<h3 id="package-loaders-${item.name}">${item.title}</h3>
<div class="specimen" data-density="desktop">${sizes(item.name)}<div class="loaders-status" role="status"><dn-loader name="${item.name}"></dn-loader>${item.status}</div></div>`).join('\n')}
<h3 id="package-loaders-rest">${copy.restTitle}</h3>
<p>${copy.restText}</p>
<div class="specimen" data-density="desktop">
<div class="loaders-status" role="status"><span class="loaders-slot" id="thinking-slot"></span><span id="thinking-text">${copy.thinking}</span><span class="loaders-status-time" id="thinking-time">${copy.zeroSec}</span></div>
<div class="loaders-controls"><button class="dn-button" type="button" id="thinking-finish">${copy.finish}</button><button class="dn-button is-plain" type="button" id="thinking-restart">${copy.restart}</button></div>
<div class="loaders-pair">
<figure><svg class="dn-icon" viewBox="0 0 24 24" aria-hidden="true">${thinkingIcon}</svg><figcaption>${copy.iconCap}</figcaption></figure>
<figure><span class="loaders-slot" id="rest-slot"></span><figcaption>${copy.settledCap}</figcaption></figure>
</div>
</div>
<p class="doc-credit">${copy.credit}</p>
</div>
</section>`;
}

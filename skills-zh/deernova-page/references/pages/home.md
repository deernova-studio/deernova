# 主页

产品官网的第一页。访客几秒内要看清这是什么、对我有什么用、下一步点哪里，用产品独有的画面开场，避开居中标题加两个胶囊按钮配一张截图的模板套路。用舒展密度（`comfortable`），整页滚动。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 页眉 | 左字标（回主页），右 3–4 个常用链接（文档、更新记录、定价），外观切换可省；悬浮玻璃条 | 是 |
| 首屏 | 左：宋体标题（≤2 行）、导语（≤2 行）、1 个主按钮和 1 个无底色按钮。右：特色画面出血到右上边缘 | 是 |
| 产品画面 | 首屏下方真实截图，比正文宽，底部被下一节截断 | 是 |
| 功能 | 最多三节，每节标题、短段落（≤3 行）和一张图 | 否 |
| 真实内容 | 真实用户作品或最近更新，没有就不放 | 否 |
| 收尾 | 一句话配首屏同文案的主按钮，左对齐 | 否 |
| 页脚 | 版权、备案号、少量链接，一两行并与正文左对齐 | 是 |

- **用自己的画面开场。** Deernova 用网点插画，做别的产品时换成它自己的插画或平放无外壳的真实截图；不用渐变、光斑、3D 图标。
- **左对齐，不对称。** 文字占左半边，画面占右半边并出血到边缘，不居中堆成一列。
- **标题用宋体。** 用 `--font-display`（`weight-semibold`），中文在停顿处手加 `<br>`，英文用 `text-wrap: balance`；正文和按钮用无衬线。
- **一个主按钮，节奏有对比。** 首屏留白大、功能节紧凑，不「左图右文、右图左文」交替；主按钮写具体去处（「下载 Mac 版」），首尾一致。

## 网页

```css
.dn-site { position: relative; display: flex; flex-direction: column; min-height: 100%; background: var(--canvas); color: var(--ink); }
.dn-site > * { flex-shrink: 0; }
.dn-site-header { position: sticky; top: 0; z-index: var(--z-sticky); display: flex; align-items: center; gap: var(--space-6); height: var(--toolbar-height); padding: 0 var(--page-margin); border-bottom: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-site-header.is-floating { top: var(--space-4); height: var(--toolbar-height); margin: var(--space-4) var(--page-margin) calc(-1 * (var(--toolbar-height) + var(--space-4))); padding: 0 var(--space-3) 0 var(--space-6); border: var(--stroke-line) solid var(--glass-stroke); border-radius: var(--radius-full); background: var(--glass-fill); box-shadow: var(--shadow-glass); -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); }
@media (prefers-reduced-transparency: reduce) { .dn-site-header.is-floating { background: var(--surface-raised); -webkit-backdrop-filter: none; backdrop-filter: none; } }
.dn-site-mark { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink); font: var(--weight-semibold) var(--type-headline-size)/1 var(--font-serif); text-decoration: none; }
.dn-site-nav { display: flex; align-items: center; gap: var(--space-5); margin-left: auto; }
.dn-site-nav a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-site-nav a[aria-current="page"] { color: var(--ink); }
@media (hover: hover) { .dn-site-nav a:hover { color: var(--ink); } }
.dn-hero { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); min-height: min(100svh, 760px); }
.dn-hero-copy { display: grid; align-content: center; justify-items: start; gap: var(--space-6); padding: var(--space-16) var(--space-6) var(--space-12) calc(var(--page-margin) + var(--space-5)); }
.dn-hero-title { margin: 0; font: var(--weight-semibold) clamp(var(--type-display-size), 4cqi, calc(var(--type-display-size) * 1.3))/1.2 var(--font-display); letter-spacing: -0.01em; text-wrap: balance; }
.dn-hero-lede { max-width: 24em; margin: 0; color: var(--ink-secondary); font: var(--type-prose); }
.dn-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-top: var(--space-2); }
.dn-hero-art { margin: 0; overflow: hidden; background: var(--canvas); }
.dn-hero-art img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: left top; }
.dn-hero-art .is-dark { display: none; }
[data-theme="dark"] .dn-hero-art .is-light { display: none; }
[data-theme="dark"] .dn-hero-art .is-dark { display: block; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .dn-hero-art .is-light { display: none; } :root:not([data-theme="light"]) .dn-hero-art .is-dark { display: block; } }
.dn-section { width: min(100% - 2 * var(--page-margin), var(--wide-max)); margin: var(--space-16) auto 0; }
.dn-section-title { max-width: 16em; margin: 0 0 var(--space-3); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-section-text { max-width: 30em; margin: 0 0 var(--space-8); color: var(--ink-secondary); font: var(--type-prose); }
.dn-shot { height: clamp(360px, 60svh, 560px); overflow: hidden; border: var(--stroke-line) solid var(--line); border-bottom: 0; border-radius: var(--radius-lg) var(--radius-lg) 0 0; background: var(--surface); }
.dn-shot > .dn-app { height: 100%; }
.dn-site-menu { display: none; }
.dn-closing { display: grid; justify-items: start; gap: var(--space-5); width: min(100% - 2 * var(--page-margin), var(--wide-max)); margin: var(--space-16) auto; }
.dn-site-footer { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-5); margin-top: auto; padding: var(--space-6) max(var(--page-margin), (100% - var(--wide-max)) / 2); border-top: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-site-footer a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: inherit; }
@media (max-width: 960px) { .dn-site-nav a { display: none; } .dn-site-menu { display: inline-flex; margin-right: calc(var(--space-2) * -1); } .dn-hero { grid-template-columns: minmax(0, 1fr); } .dn-hero-art { order: -1; height: 50svh; } .dn-hero-copy { padding-top: var(--space-8); } }
@media (max-width: 760px) { .dn-hero-actions { flex-direction: column; align-items: stretch; justify-self: stretch; } .dn-hero-title { font-size: clamp(var(--type-title-size), 8.4cqi, var(--type-display-size)); } }
```

首屏：玻璃页眉浮在网点插画上，宋体标题左对齐，插画出血到右上边缘：

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header is-floating">
    <a class="dn-site-mark" href="#">acme</a>
    <nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#">更新记录</a><a href="#">定价</a></nav>
    <button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button>
  </header>
  <section class="dn-hero">
    <div class="dn-hero-copy">
      <h2 class="dn-hero-title">把想法写下来，<br>它会自己长成文档。</h2>
      <p class="dn-hero-lede">你写的时候，它整理结构；你要找的时候，它已经放在那里。</p>
      <div class="dn-hero-actions"><button class="dn-button is-primary is-lg" type="button">下载 Mac 版</button><button class="dn-button is-plain is-lg" type="button">在浏览器中使用</button></div>
    </div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div>
```

产品画面、收尾和页脚（占位与品牌按[接入自家品牌](../../../deernova-style/references/foundations/brand.md)替换；文档和博客用无玻璃的 `dn-site-header`）：

```html
<div class="dn-site ex-page is-auto" data-density="comfortable">
  <section class="dn-section">
    <h3 class="dn-section-title">写到哪，整理到哪。</h3>
    <p class="dn-section-text">标题、待办和引用在你打字时自动成形。不用先建文件夹，也不用回头整理。</p>
    <div class="dn-shot" data-density="desktop"><div class="dn-app ex-shot">
      <nav class="dn-sidebar" aria-label="侧边栏"><div class="dn-sidebar-section">
        <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span><span class="dn-sidebar-count">128</span></a>
        <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg><span class="dn-sidebar-label">收藏</span><span class="dn-sidebar-count">24</span></a>
      </div></nav>
      <div class="dn-app-main">
        <header class="dn-toolbar"><h4 class="dn-toolbar-title"><span>首页改版：第二轮反馈</span></h4></header>
        <div class="dn-app-content"><article class="dn-doc"><h1>首页改版：第二轮反馈</h1><p>七位受访者里有五位没找到「归档」。下一版移到侧边栏底部，和「回收站」放在一起。</p><ul><li>五位先去了「更多」菜单。</li><li>三位把「最近」当成了「收藏」。</li></ul></article></div>
      </div>
    </div></div>
  </section>
  <section class="dn-closing"><h3 class="dn-section-title">从今天的第一条笔记开始。</h3><button class="dn-button is-primary is-lg" type="button">下载 Mac 版</button></section>
  <footer class="dn-site-footer"><span>© 2026 Acme</span><a href="#">隐私</a><a href="#">京ICP备00000000号</a></footer>
</div>
```

### 窄屏和手机浏览器

窄于 `breakpoint-md` 时画面移到标题上方（半屏出血），链接收进菜单按钮；窄于 `breakpoint-sm` 时标题字号随宽度缩小、按钮各占一行，截图换手机端。

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a></nav><button class="dn-icon-button" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <section class="dn-hero">
    <div class="dn-hero-copy"><h2 class="dn-hero-title">把想法写下来，<br>它会自己长成文档。</h2><p class="dn-hero-lede">你写的时候，它整理结构；你要找的时候，它已经放在那里。</p><div class="dn-hero-actions"><button class="dn-button is-primary is-lg" type="button">下载 Mac 版</button><button class="dn-button is-plain is-lg" type="button">在浏览器中使用</button></div></div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div></div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 宋体加载 | `font-display: swap` 先用无衬线，只打包标题用字（< 200 KB） |
| 插画加载 / 深色主题 | 按宽高比留 `canvas` 底色防跳动；深色主题换对调后的深色图 |
| 减弱动效 / 无真实内容 | 动态插画停在单帧；没有真实内容时整节不放 |

## 不要

- 居中堆叠首屏、抽象渐变/光斑/3D 图标/倾斜外壳、标题眉标、「重新定义」「一站式」口号或按钮下小字。
- 编造数据或客户墙；每节同一结构、「左图右文」交替、图标卡片墙或功能超三节。
- 轮播图、有声自动播放视频、逐块滚动特效、「了解更多」按钮、链接后加箭头，或首屏放安装命令。

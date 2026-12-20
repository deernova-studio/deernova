# 博客页

产品博客和团队文章，分文章列表和单篇文章两页。列表页靠标题和日期选出要读的那篇，文章页只留一栏好读的长文。用舒展密度，整页滚动。

## 区块

### 文章列表

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 页眉 | 同[主页](home.md)，「博客」标为当前 | 是 |
| 标题 | 宋体「博客」，可配一句导语 | 是 |
| 分类 | 三类以上时放文字链接切换（全部、产品、工程）；不用标签云 | 否 |
| 文章 | 细线分隔的列表：等宽日期在前、宋体标题、一句单独写的摘要 | 是 |
| 翻页 | 末尾「更早的文章」，每页有独立地址 | 文章多时 |

- 摘要单独写一句，不截断正文开头；封面图非必须，不硬凑配图。

### 单篇文章

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 标题区 | 宋体大标题（`--font-display`），下方日期与作者用间距隔开 | 是 |
| 正文 | `type-prose` 长文，栏宽 ≤ `content-max`；宽图图注在下方，二级标题用无衬线 `headline` | 是 |
| 文末 | 上一篇和下一篇标题，一行 RSS/邮件订阅，最多一个「复制链接」 | 是 |

## 网页

```css
.dn-blog { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-blog-title { margin: 0 0 var(--space-2); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-blog-lede { margin: 0 0 var(--space-6); color: var(--ink-secondary); font: var(--type-prose); }
.dn-blog-filter { display: flex; flex-wrap: wrap; gap: var(--space-5); margin: 0 0 var(--space-4); }
.dn-blog-filter a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-tertiary); font: var(--type-callout); text-decoration: none; }
.dn-blog-filter a[aria-current="page"] { color: var(--ink); }
.dn-posts { margin: 0; padding: 0; list-style: none; }
.dn-post { display: grid; grid-template-columns: 7em minmax(0, 1fr); gap: var(--space-1) var(--space-5); padding: var(--space-5) 0; border-top: var(--stroke-line) solid var(--line); }
.dn-post time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; line-height: var(--type-title-line); }
.dn-post-title { margin: 0; font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-post-title a { color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-post-title a:hover { text-decoration: underline; text-underline-offset: 0.2em; } }
.dn-post-summary { grid-column: 2; margin: 0; color: var(--ink-secondary); font: var(--type-body); }
.dn-blog-more { display: inline-flex; align-items: center; min-height: var(--hit-min); margin-top: var(--space-6); color: var(--ink); font: var(--type-callout); }
.dn-article { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-article h1 { margin: 0 0 var(--space-3); font: var(--weight-semibold) clamp(28px, 4vw, 44px)/1.25 var(--font-display); letter-spacing: var(--type-display-tracking); text-wrap: balance; }
.dn-article .dn-article-meta { display: flex; flex-wrap: wrap; gap: var(--space-4); margin: 0 0 var(--space-10); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-article p { margin: 0 0 1.2em; font: var(--type-prose); }
.dn-article h2 { margin: var(--space-10) 0 var(--space-3); font: var(--type-headline); }
.dn-article figure { margin: var(--space-8) 0; }
.dn-article figcaption { margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-article-end { display: grid; justify-items: start; gap: var(--space-1); margin-top: var(--space-12); padding-top: var(--space-6); border-top: var(--stroke-line) solid var(--line); font: var(--type-callout); }
.dn-article-end a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink); }
@media (max-width: 760px) { .dn-post { grid-template-columns: minmax(0, 1fr); } .dn-post time { line-height: var(--type-footnote-line); } .dn-post-title { margin-top: var(--space-1); } .dn-post-summary { grid-column: 1; } }
```

文章列表：日期在前，宋体标题，一句摘要，细线分隔：

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#" aria-current="page">博客</a><a href="#">更新记录</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-blog">
    <h2 class="dn-blog-title">博客</h2><p class="dn-blog-lede">每一次改动背后的想法，和我们做 Acme 时想清楚的事。</p>
    <nav class="dn-blog-filter" aria-label="分类"><a href="#" aria-current="page">全部</a><a href="#">产品</a><a href="#">工程</a></nav>
    <ol class="dn-posts">
      <li class="dn-post"><time datetime="2026-11-12">11月12日</time><h3 class="dn-post-title"><a href="#">为什么我们去掉了统计卡片</a></h3><p class="dn-post-summary">首页少了四个数字，笔记多露出了三条。</p></li>
      <li class="dn-post"><time datetime="2026-10-28">10月28日</time><h3 class="dn-post-title"><a href="#">深色主题里的字重补偿</a></h3><p class="dn-post-summary">同样的 400，在深色背景上看起来更粗。我们减了 40。</p></li>
      <li class="dn-post"><time datetime="2026-10-03">10月3日</time><h3 class="dn-post-title"><a href="#">把同步冲突交给用户之前</a></h3><p class="dn-post-summary">九成的冲突可以自动合并，剩下的一成怎么问。</p></li>
    </ol>
    <a class="dn-blog-more" href="#">更早的文章</a>
  </main>
</div>
```

单篇文章：宋体标题、日期与作者、一栏长文和文末链接：

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#" aria-current="page">博客</a><a href="#">更新记录</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <article class="dn-article">
    <h1>为什么我们去掉了统计卡片</h1><p class="dn-article-meta"><time datetime="2026-11-12">2026年11月12日</time><span>林一</span></p>
    <p>改版前，打开应用先看到四张卡片，占了首屏一半，而用户进来是为了找一条笔记。</p>
    <h2>数字去了哪里</h2><p>总数放回侧边栏的计数里，和每个文件夹的数量在一起；「节省时间」直接删掉了，它是估出来的。</p>
    <h2>首屏多出来的地方</h2><p>空出来的半屏给了最近笔记，首页直接打开笔记多了一半，搜索少了三成。</p>
    <footer class="dn-article-end"><a href="#">上一篇：深色主题里的字重补偿</a><a href="#">订阅更新（RSS）</a></footer>
  </article>
</div>
```

### 窄屏和手机浏览器

列表页日期移到标题上方；文章页标题用 `clamp()` 缩小、宽图回到正文宽度，正文字号保持 `type-prose`。

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-blog"><h2 class="dn-blog-title">博客</h2><ol class="dn-posts">
    <li class="dn-post"><time datetime="2026-11-12">11月12日</time><h3 class="dn-post-title"><a href="#">为什么我们去掉了统计卡片</a></h3><p class="dn-post-summary">首页少了四个数字，笔记多露出了三条。</p></li>
    <li class="dn-post"><time datetime="2026-10-28">10月28日</time><h3 class="dn-post-title"><a href="#">深色主题里的字重补偿</a></h3><p class="dn-post-summary">同样的 400，在深色背景上看起来更粗。</p></li>
  </ol></main>
</div></div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 无文章 / 空分类 | 未发文章不上博客入口；空分类不出现在分类行 |
| 文章缺失 / 图片加载 | 404（「这篇文章不在了」）列出最近三篇；图片按宽高比留位防跳动 |

## 不要

- 三栏卡片配无意义封面图，或摘要截断开头加「阅读更多 →」。
- 文章侧边栏、正文拉满宽屏，或正文字号小于 `type-prose`。
- 悬浮分享条、中途订阅弹窗、字数与阅读时长、「·」串排元信息，或无限滚动。

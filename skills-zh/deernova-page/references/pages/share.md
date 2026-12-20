# 分享只读页

访客点开公开分享链接看到的只读页。访客多半没有账号：先让人读到内容，品牌退到页脚。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 左放分享者或空间名（「林一 分享」），右放单个按钮（「复制到我的笔记」或「用 Acme 打开」）；无侧边栏和导航 | 是 |
| 内容 | 只读正文按舒展密度排版，宽不超过 `content-max`；标题用 `--font-display` | 是 |
| 更新时间 | 标题下一行「11月14日更新」 | 是 |
| 页脚 | 与正文同栏左对齐的小字「用 Acme 写成」，链到官网（全页唯一品牌位） | 是 |

- **内容占满首屏。** 不在上方加注册横幅、不在阅读途中弹注册框，也不对未登录访客展示评论、点赞与目录。
- `og:title`、`og:description`、`og:image` 取分享内容自身的标题和首段；分享者关掉链接后页面立即失效。

## 网页

```css
.dn-share-bar { display: flex; align-items: center; gap: var(--space-3); height: var(--toolbar-height); padding: 0 var(--page-margin); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-share-bar > :last-child { margin-left: auto; }
.dn-share-avatar { display: grid; place-items: center; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-share-foot { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-8) 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-share-foot a { color: inherit; }
.dn-share-short { display: none; }
@media (max-width: 480px) {
  .dn-share-long { display: none; }
  .dn-share-short { display: inline; }
}
```

正文复用[博客页](blog.md)的 `dn-article`：

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-share-bar"><span class="dn-share-avatar" aria-hidden="true">林</span>林一 分享<button class="dn-button is-sm" type="button"><span class="dn-share-long">复制到我的笔记</span><span class="dn-share-short">打开</span></button></header>
  <article class="dn-article">
    <h1>杭州周末去哪儿</h1>
    <p class="dn-article-meta"><time datetime="2026-11-14">11月14日更新</time></p>
    <p>两天，一天在山里，一天在博物院。不排太满，每天只做一件主要的事。</p>
    <h2>周六：龙井村到九溪</h2>
    <p>九点前到龙井村，茶山上走一圈约四十分钟，中午在满觉陇吃饭，下午沿着九溪走回来。</p>
  </article>
  <footer class="dn-share-foot"><a href="#">用 Acme 写成</a></footer>
</div>
```

### 窄屏和手机浏览器

- 顶栏只留分享者与短按钮（「打开」）；内容左右留 `page-margin`，宽图和表格在内部横向滚动。

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
      <header class="dn-share-bar"><span class="dn-share-avatar" aria-hidden="true">林</span>林一 分享<button class="dn-button is-sm" type="button">打开</button></header>
      <article class="dn-article"><h1>杭州周末去哪儿</h1><p class="dn-article-meta"><time datetime="2026-11-14">11月14日更新</time></p><p>周六上午去龙井村，九点前到，人少。中午在满觉陇吃饭，下午沿着九溪走回来。</p></article>
    </div></div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 链接已关闭 | 整页提示「这个链接已经关闭」与「可以请分享者重新发一次」；隐藏原标题 |
| 需要密码 | 标题「林一 分享了一份需要密码的笔记」，只放密码框和「查看」 |
| 仅部分人可见 | 「登录后查看」，登录后回到本页 |
| 内容已删除 | 「这条笔记已被删除」，不给任何操作 |
| 作者本人查看 | 顶栏按钮改为「编辑」，直接进入应用 |

## 不要

- 在内容上方加注册横幅、阅读中弹注册/下载框，或放完整产品导航与侧边栏。
- 用品牌大字压过内容、链接预览只写「Acme - 你的智能笔记」，或链接失效时直接跳回官网首页。

# 更新记录

按版本记录产品改动。和[博客页](blog.md)不同，它不讲故事，只按版本倒序排，方便查问题是否修复或最近多了什么。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 页眉 | 官网页眉，「更新记录」标为当前；同[主页](home.md) | 是 |
| 标题 | 宋体「更新记录」，右边放「订阅（RSS）」文字按钮 | 是 |
| 版本栏 | 最新在最上；左侧版本号与日期吸顶，右侧放版本内容 | 是 |
| 每一版 | 宋体标题、一两句话和可选截图；按「新增」「改进」「修复」分组 | 是 |
| 翻页 | 末尾「更早的版本」，每页有独立地址 | 版本多时 |

- 版本号直接做锚点链接（`#v0.4.0`）；每条写用户看得到的变化并酌情链向文档，不写内部重构。
- 纯修复小版本不写标题和段落，只留列表；发版即更新，不要断更。

## 网页

```css
.dn-changelog { width: min(100% - 2 * var(--page-margin), 10em + var(--grid-gutter) + var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-changelog-head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); margin-bottom: var(--space-8); }
.dn-changelog-head h2 { margin: 0; font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-changelog-head > :last-child { margin-left: auto; }
.dn-changelog-head > .dn-button.is-plain { margin-right: calc(var(--button-padding-x-sm) * -1); }
.dn-release { display: grid; grid-template-columns: 10em minmax(0, var(--content-max)); gap: var(--space-2) var(--grid-gutter); padding: var(--space-8) 0; border-top: var(--stroke-line) solid var(--line); }
.dn-release-meta { position: sticky; top: calc(var(--toolbar-height) + var(--space-4)); align-self: start; display: grid; gap: 2px; }
.dn-release-meta a { color: var(--ink); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; text-decoration: none; }
.dn-release-meta time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-release h3 { margin: 0 0 var(--space-3); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-release p { margin: 0 0 var(--space-5); color: var(--ink-secondary); font: var(--type-prose); }
.dn-release h4 { margin: var(--space-5) 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-release ul { margin: 0; padding-left: 1.2em; font: var(--type-body); }
.dn-release li + li { margin-top: var(--space-1); }
.dn-release > div > :first-child { margin-top: 0; }
@media (max-width: 960px) { .dn-release { grid-template-columns: minmax(0, 1fr); } .dn-release-meta { position: static; display: flex; gap: var(--space-3); align-items: baseline; } }
```

版本号和日期在左边停靠，右边放标题和分组列表：

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#" aria-current="page">更新记录</a><a href="#">定价</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-changelog">
    <div class="dn-changelog-head"><h2>更新记录</h2><button class="dn-button is-plain is-sm" type="button">订阅（RSS）</button></div>
    <section class="dn-release" id="ex-v0-4-0">
      <div class="dn-release-meta"><a href="#ex-v0-4-0">0.4.0</a><time datetime="2026-11-14">11月14日</time></div>
      <div>
        <h3>按钮按下时会轻轻一缩</h3>
        <p>只缩底色，文字不动；松开时回弹。列表行和菜单不缩。</p>
        <h4>新增</h4><ul><li>设置里多了「外观」一节，可以单独调深色主题的对比度。</li></ul>
        <h4>改进</h4><ul><li>深色主题里的字不再发虚：三档字重各减 40。</li></ul>
        <h4>修复</h4><ul><li>对话栏右侧比输入框多出 5 像素。</li></ul>
      </div>
    </section>
    <section class="dn-release" id="ex-v0-3-16">
      <div class="dn-release-meta"><a href="#ex-v0-3-16">0.3.16</a><time datetime="2026-11-09">11月9日</time></div>
      <div><h4>修复</h4><ul><li>表单错误在深色主题里看不清。</li><li>侧边栏里的长标题会被截断到一半。</li></ul></div>
    </section>
  </main>
</div>
```

### 窄屏和手机浏览器

窄于 `breakpoint-md` 时版本号与日期移到标题上方且不再吸顶，截图占满正文宽度。

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a></nav><button class="dn-icon-button" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-changelog">
    <div class="dn-changelog-head"><h2>更新记录</h2><button class="dn-button is-plain is-sm" type="button">订阅（RSS）</button></div>
    <section class="dn-release" id="ex-m-v040"><div class="dn-release-meta"><a href="#ex-m-v040">0.4.0</a><time datetime="2026-11-14">11月14日</time></div><div><h3>按钮按下时会轻轻一缩</h3><p>只缩底色，文字不动；松开时回弹。</p><h4>修复</h4><ul><li>对话栏右侧比输入框多出 5 像素。</li></ul></div></section>
  </main>
</div></div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 未发版 / 已撤回 | 未发版不上页面；撤回版保留条目并加「已撤回」[标签](../../../deernova-style/references/components/tag.md)及原因 |
| 安全修复 / 应用跳转 | 安全修复排「修复」第一条并写影响范围；应用内点更新直接滚到对应锚点 |

## 不要

- 博客式背景故事、「我们很高兴地宣布」、每版大插画或彩色「NEW」「FIX」徽标。
- 笼统或内部的说法（「优化性能」「修复若干问题」「重构渲染管线」）。
- 最旧在前、缺少版本锚点，或只在应用弹窗不留网页归档。

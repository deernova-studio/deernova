# 卡片

卡片把一条内容的摘要装进一个可以点开的块里，用于网格。看板里的卡片是紧凑的一种（标题用正文字重、圆角更小），写法见 page 的看板页。

**需要提供**：标题、一行元信息（时间、分类、状态[标签](tag.md)，最多 3 项），点击后打开详情。标题说不清内容时才加摘要。

## 尺寸

<!-- tokens:card -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `card-padding-x` | 16 | 16 | 24 | 卡片左右内边距。 |
| `card-padding-y` | 12 | 14 | 24 | 卡片上下内边距。 |
| `card-radius` | 12 | 12 | 12 | 卡片、分组列表、任务清单的圆角。 |
| `card-gap` | 12 | 12 | 16 | 卡片网格的间距。 |
<!-- /tokens -->

- `surface` 底、1px（`stroke-line`）`line` 描边，不加阴影，圆角 `card-radius`。
- 标题用 `type-headline`（无衬线、半粗），最多 2 行；摘要用 `footnote`、`ink-secondary`，最多 2 行；元信息用 `caption`、`ink-tertiary`。内部间距 `space-1`。网址、文件名这类没有空格的长串在任意位置折行，不撑破卡片。
- 元信息每一项不在自己里面折行；一行放不下时整项换到下一行。
- 卡片里不放装饰图标、「了解更多」链接和装饰性徽标；整张卡片可点就够了。
- 悬停时描边加深为 `line-control`，按下时底色和描边缩到 `press-scale`、文字不动。选中时用 `fill-selected` 底色，保持原有 `line` 边线。
- 网格间距 `card-gap`。**同一行的卡片等高**，元信息和按钮贴着卡片底边，所以一行里的日期在同一条线上；卡片高度跟着这一行最高的那张。
- **更多操作**：整张卡片可点、又要一个「更多」菜单时，标题里放链接，用它的伪元素铺满整张卡片；「更多」按钮放在右上角，和标题第一行居中，悬停卡片或点开菜单时才出现，触屏上常驻。标题给它留出位置，不和它重叠。
- **不能点开的卡片**：连接、套餐这类，卡片本身不是链接，底部放一行按钮（`dn-card-actions`），最多一个主按钮。这种卡片悬停没有变化。
- **加载中**：卡片外框照常画出，里面放[骨架](skeleton.md)的三行，和真实卡片一样高。

## 带预览的卡片

以画面为主的条目（文档缩略图、设计稿、照片、模板）用带预览的卡片 `dn-tile`：上面是固定宽高比的预览，下面是一行标题和一个次要信息，整页的排法见 page 的卡片页。

- 预览固定宽高比，文档 4 : 3，照片 1 : 1。**一个网格只用一种比例**，这样同一行的标题在同一条线上。
- 预览 `surface` 底、`line` 描边、`card-radius`；图片铺满预览、按比例裁切。还没生成的预览用 `surface-sunken` 底，不放占位插画。
- 文档没有图时，预览里排它的前几行：标题半粗，正文 `caption`、衬线、`ink-secondary`；长串在任意位置折行。
- 标题一行，放不下加省略号；次要信息用 `caption`、`ink-tertiary`。
- 悬停时预览的描边加深为 `line-control`，按下时预览缩到 `press-scale`；选中时预览外圈 2px `ink`。
- 「更多」按钮放在预览右上角，底色 `surface-raised`，这样压在照片上也看得清；悬停或点开时才出现，触屏上常驻。这时整张卡片是 `<article>`，标题是链接、用伪元素铺满整张卡片。

## Web

整张卡片可点时，用 `<a>` 或 `<button>` 包住整张卡片，不要在卡片里再放一个主按钮。卡片里还要放「更多」按钮时，`<a>` 里不能套按钮：改成 `<article class="dn-card">`，链接放进标题，按钮和标题并列。

```css
.dn-card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr)); gap: var(--card-gap); }
.dn-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
  position: relative;
  isolation: isolate;
  padding: var(--card-padding-y) var(--card-padding-x);
  border-radius: var(--card-radius);
  color: var(--ink);
  text-decoration: none;
}
/* 底色和描边画在 ::after 上：可点的卡片按下时只缩它，文字不动，写法同按钮 */
.dn-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border: var(--stroke-line) solid var(--line);
  border-radius: inherit;
  background-color: var(--surface);
  transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release);
}
/* 可点的卡片：整张是 a 或 button，或者标题里有链接 */
@media (hover: hover) {
  :is(a, button).dn-card:hover::after, .dn-card:has(> .dn-card-title > a):hover::after { border-color: var(--line-control); }
}
@media (prefers-reduced-motion: no-preference) {
  :is(a, button).dn-card:active::after, .dn-card:has(> .dn-card-title > a:active)::after { transform: scale(var(--press-scale)); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard); }
}
.dn-card:is([aria-current="true"], .is-selected, :has(> .dn-card-title > a[aria-current="true"]))::after { border-color: var(--line); background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-card-title {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font: var(--type-headline);
  overflow-wrap: anywhere;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.dn-card-title > a { color: inherit; text-decoration: none; }
/* 标题里的链接铺满整张卡片，点哪里都打开它 */
.dn-card-title > a::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.dn-card-summary {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--ink-secondary);
  font: var(--type-footnote);
  overflow-wrap: anywhere;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
/* margin-top: auto 把元信息推到卡片底边，同一行的卡片日期对齐 */
.dn-card-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px var(--space-2); margin-top: auto; padding-top: 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-card-meta > * { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-card-actions { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: auto; padding-top: var(--space-2); }
.dn-card-meta + .dn-card-actions { margin-top: 0; }
/* 右上角的「更多」：和标题第一行居中，图标的右边和文字的右边对齐 */
.dn-card > .dn-card-more {
  position: absolute;
  top: calc(var(--card-padding-y) + (var(--type-headline-line) - var(--button-height-md)) / 2);
  right: calc(var(--card-padding-x) - (var(--button-height-md) - var(--icon-size-md)) / 2);
  z-index: 1;
  opacity: 0;
  transition: opacity var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-card:is(:hover, :focus-within) > .dn-card-more, .dn-card > .dn-card-more[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-card > .dn-card-more { opacity: 1; } }
.dn-card:has(> .dn-card-more) > .dn-card-title { padding-right: calc(var(--button-height-md) - var(--space-1)); }
```

```html
<div class="dn-card-grid">
  <a class="dn-card" href="#"><h3 class="dn-card-title">本周回顾</h3><p class="dn-card-summary">完成 12 条笔记，整理了两个项目的待办。</p><div class="dn-card-meta">今天 09:41</div></a>
  <a class="dn-card is-selected" href="#" aria-current="true"><h3 class="dn-card-title">读书摘录</h3><p class="dn-card-summary">好的工具会退到背景里，让人只看见自己的工作。</p><div class="dn-card-meta">昨天</div></a>
  <a class="dn-card" href="#"><h3 class="dn-card-title">旅行清单</h3><div class="dn-card-meta">10 月 28 日</div></a>
</div>
```

带「更多」的卡片，和不能点开、底部有按钮的卡片：

```html
<div class="dn-card-grid">
  <article class="dn-card"><h3 class="dn-card-title"><a href="#">支付超时复盘</a></h3><p class="dn-card-summary">重试间隔从 2 秒改成指数退避，上限 30 秒。</p><div class="dn-card-meta"><span class="dn-tag is-success">已上线</span><span>沈遥</span><span>11 月 10 日</span></div><button class="dn-icon-button dn-card-more" type="button" aria-label="更多操作" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></article>
  <div class="dn-card"><h3 class="dn-card-title">日历</h3><p class="dn-card-summary">读取日程，创建会议邀请。</p><div class="dn-card-meta"><span class="dn-tag is-success">已连接</span><span>3 天前</span></div><div class="dn-card-actions"><button class="dn-button is-sm" type="button">设置</button><button class="dn-button is-sm is-plain" type="button">断开</button></div></div>
</div>
```

### 带预览的卡片

```css
.dn-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr)); gap: var(--card-gap); align-items: start; }
/* A phone always gets two columns, even where the page margins leave less than 2 × 160. */
@media (max-width: 480px) { .dn-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.dn-tile { position: relative; display: grid; gap: var(--space-2); min-width: 0; color: var(--ink); text-decoration: none; }
.dn-tile-preview { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); background: var(--surface); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release); }
.dn-tile-preview.is-photo { aspect-ratio: 1; }
.dn-tile-preview.is-pending { background: var(--surface-sunken); }
.dn-tile-preview > img { display: block; width: 100%; height: 100%; object-fit: cover; }
/* Text that runs past the preview fades out instead of being cut through a line. */
.dn-tile-excerpt { box-sizing: border-box; height: 100%; margin: 0; padding: var(--space-3); -webkit-mask-image: linear-gradient(#000 calc(100% - var(--space-6)), transparent); mask-image: linear-gradient(#000 calc(100% - var(--space-6)), transparent); color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-serif); overflow-wrap: anywhere; }
.dn-tile-excerpt strong { display: block; margin-bottom: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); }
.dn-tile-text { display: grid; gap: 2px; padding: 0 2px; }
.dn-tile-title { overflow: hidden; color: inherit; font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-decoration: none; text-overflow: ellipsis; white-space: nowrap; }
/* 标题是链接时，铺满整张卡片 */
a.dn-tile-title::before { content: ""; position: absolute; inset: 0; }
.dn-tile-meta { color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; }
@media (hover: hover) { :is(a.dn-tile, .dn-tile:has(a.dn-tile-title)):hover .dn-tile-preview { border-color: var(--line-control); } }
@media (prefers-reduced-motion: no-preference) {
  :is(a.dn-tile:active, .dn-tile:has(a.dn-tile-title:active)) .dn-tile-preview { transform: scale(var(--press-scale)); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard); }
}
.dn-tile:is([aria-current="true"], :has(a.dn-tile-title[aria-current="true"])) .dn-tile-preview { border-color: var(--ink); outline: var(--stroke-line) solid var(--ink); }
.dn-tile-preview > .dn-tile-more { position: absolute; top: var(--space-1); right: var(--space-1); z-index: 1; background: var(--surface-raised); opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard); }
.dn-tile:is(:hover, :focus-within) .dn-tile-more, .dn-tile-more[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-tile-preview > .dn-tile-more { opacity: 1; } }
.dn-tile-preview:has(> .dn-tile-more) > .dn-tile-excerpt strong { padding-right: var(--button-height-md); }
```

```html
<div class="dn-gallery">
  <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>支付超时复盘</strong>重试间隔从 2 秒改成指数退避，上限 30 秒。</p></div><div class="dn-tile-text"><span class="dn-tile-title">支付超时复盘</span><span class="dn-tile-meta">11 月 10 日</span></div></a>
  <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>三件事：设置页上线、搜索支持文件夹、iPad 版进入测试。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a>
  <article class="dn-tile"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>读书笔记</strong>好的设计是把已知的东西重新变得陌生。</p><button class="dn-icon-button dn-tile-more" type="button" aria-label="更多操作" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div><div class="dn-tile-text"><a class="dn-tile-title" href="#">读书笔记</a><span class="dn-tile-meta">10 月 30 日</span></div></article>
  <a class="dn-tile" href="#"><div class="dn-tile-preview is-pending"></div><div class="dn-tile-text"><span class="dn-tile-title">杭州周末去哪儿</span><span class="dn-tile-meta">11 月 2 日</span></div></a>
</div>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: Deernova.space1) {
    Text(note.title).font(.deernovaHeadline).lineLimit(2)
    Text(note.summary).font(.deernovaFootnote).foregroundStyle(.inkSecondary).lineLimit(2)
    Spacer(minLength: 0) // 同一行等高时，日期贴着底边
    Text(note.date, format: .relative(presentation: .named))
        .font(.caption).foregroundStyle(.inkTertiary)
}
.padding(.horizontal, Deernova.cardPaddingX)
.padding(.vertical, Deernova.cardPaddingY)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
.background(isSelected ? Color.fillSelected : Color.surface, in: .rect(cornerRadius: Deernova.cardRadius))
.overlay(
    RoundedRectangle(cornerRadius: Deernova.cardRadius)
        .strokeBorder(.line, lineWidth: Deernova.strokeLine)
)
.contextMenu { /* 更多操作：Mac 上右键，iPhone 上长按 */ }
```

网格用 `LazyVGrid(columns: [GridItem(.adaptive(minimum: 200), spacing: Deernova.cardGap)], spacing: Deernova.cardGap)`；同一行等高要放进 `Grid`，或者给卡片固定的最小高度。

## 不要

- 给卡片加阴影或玻璃效果。
- 在卡片左侧加一条彩色竖条。
- 卡片里套卡片；一张卡片里放多个主按钮。
- 在 `<a>` 卡片里套按钮；要「更多」按钮时改用标题里的链接。
- 靠截断标题或摘要去凑齐一行卡片的高度；一行等高靠网格拉伸。
- 一个网格里混用不同比例的预览。

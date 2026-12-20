# 卡片

网格里的可点击内容摘要块；看板卡片更紧凑（正文字重、圆角更小），见 page 看板页。

**需要提供**：标题、一行元信息（时间、分类、状态[标签](tag.md)，<= 3 项）、点击目标；标题不清时加摘要。

## 尺寸

<!-- tokens:card -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `card-padding-x` | 16 | 16 | 24 | 卡片左右内边距。 |
| `card-padding-y` | 12 | 14 | 24 | 卡片上下内边距。 |
| `card-radius` | 12 | 12 | 12 | 卡片、分组列表、任务清单的圆角。 |
| `card-gap` | 12 | 12 | 16 | 卡片网格的间距。 |
<!-- /tokens -->

- `surface`、1px（`stroke-line`）`line`、`card-radius`、无阴影，网格间距 `card-gap`。
- `type-headline` 标题（<= 2 行）、`footnote` `ink-secondary` 摘要（<= 2 行）、`caption` `ink-tertiary` 元信息（间距 `space-1`），长串任意折行、元信息整项换行；不放装饰图标与「了解更多」。
- 悬停 `line-control`、按下 `::after` 缩到 `press-scale`、选中 `fill-selected` + `line`；元信息与按钮贴底对齐实现同行等高。
- **更多操作**：标题放链接铺满卡片，右上角放「更多」（悬停/聚焦/展开显，触屏常驻），标题留右距。
- **操作卡**：不可点，底放 `dn-card-actions`（<= 1 主按钮），悬停不变。**加载**：保留外框放三行[骨架](skeleton.md)。

## 带预览的卡片

画面条目用 `dn-tile`（固定比例预览 + 单行省略标题 + `caption` `ink-tertiary` 信息）。

- 同网格统一比例（文档 4:3，照片 1:1）。`surface` + `line` + `card-radius`（待生成用 `surface-sunken`，无插画）；无图文档排半粗标题与衬线 `caption` 正文。
- 悬停 `line-control`，按下 `press-scale`，选中 2px `ink` 外圈；右上角按钮用 `surface-raised`。

## Web

整卡可点用 `<a>`/`<button>`；含「更多」按钮时用 `<article class="dn-card">` + 标题链接。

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

带「更多」的卡片与操作卡：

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

网格用 `LazyVGrid(columns: [GridItem(.adaptive(minimum: 200), spacing: Deernova.cardGap)], spacing: Deernova.cardGap)`（等高用 `Grid` 或最小高度）。

## 不要

- 加阴影、玻璃或左侧彩色竖条。
- 卡片套卡片、放多个主按钮，或 `<a>` 里套按钮。
- 截断文案凑等高，或同网格混用预览比例。

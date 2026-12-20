# 侧边栏

应用主导航，从上到下：带图标全局入口（新建、搜索、定时任务…）、可折叠项目分组（会话名不带图标）、底部账号与设置。macOS、iPadOS 与桌面 Web 使用；iPhone 与窄屏 Web 收起为导航栈或抽屉。

**需要提供**：全局入口（图标、名称、可选快捷键）、分组（名称、展开状态）及条目、当前选中项、账号与设置入口。

## 尺寸

<!-- tokens:sidebar -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `row-height` | 36 | 44 | 40 | 侧边栏项、列表行的最小高度。 |
| `row-padding-x` | 10 | 16 | 12 | 行的左右内边距；分隔线从这里开始。 |
| `row-radius` | 8 | 10 | 8 | 悬停和选中底色的圆角。 |
| `row-gap` | 2 | 0 | 2 | 侧边栏项之间的间隔。触屏上的列表用分隔线，不留间隔。 |
<!-- /tokens -->

- **macOS / iPadOS**：用系统 `NavigationSplitView` 悬浮玻璃侧边栏，行高和字号交给系统，不加实色底。
- **Web**：宽 `sidebar-width`、`surface` 底、右侧 1px `line`，可拖动调宽。
- **列表项**：高 `row-height`、间距 `row-gap`、左右内边距 `row-padding-x`、`row-radius`（离边缘 `space-2`）。悬停 `fill-hover`，选中 `fill-selected`（字重不变，不填黑）。
- **全局入口与分组**：入口用 `icon-size-md` `ink-secondary` 图标 + `type-body` `ink` 文字。分组标题用 `footnote` **常规字重** `ink-tertiary`（名字放 `<span>`、尾随折叠箭头；不可折叠的 `p`/`legend` 无悬停变化），组距 `space-4`；空组保留标题并显示「还没有会话」（`ink-tertiary`）。
- **会话行**：`callout` `ink`、无图标、单行截断（悬停显示全称）。尾部 `icon-size-sm` 状态：`spinner`（进行中）、`warning` 图标（待确认）、6px `ink` 圆点（未读）。悬停时状态让位给「更多」按钮（触屏改长按菜单）。
- **滚动与底部**：仅中间 `.dn-sidebar-scroll` 滚动，入口与底部行固定。底部上方一条 1px `line`，放默认[头像](avatar.md)、`callout` 账号名与设置齿轮；计数和快捷键靠右用 `caption` 等宽数字（`ink-tertiary`）。

## Web

```css
.dn-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: var(--sidebar-width);
  max-width: 100%;
  padding: var(--space-2);
  min-height: 0;
  border-right: var(--stroke-line) solid var(--line);
  background: var(--surface);
}
/* 会话多了只滚中间这一段，全局入口和底部账号行不动 */
.dn-sidebar-scroll { display: flex; flex: 1; flex-direction: column; gap: var(--space-4); min-height: 0; margin-inline: calc(var(--space-2) * -1); padding-inline: var(--space-2); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.dn-sidebar-section, .dn-sidebar-group { display: flex; flex-direction: column; gap: var(--row-gap); }
.dn-sidebar-group { interpolate-size: allow-keywords; }
.dn-sidebar-group::details-content { display: flex; flex-direction: column; gap: var(--row-gap); block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-sidebar-group[open]::details-content { block-size: auto; }
@media (prefers-reduced-motion: reduce) { .dn-sidebar-group::details-content { transition: none; } }
/* 窄于 breakpoint-sm 时侧边栏不占位，收进抽屉，由顶栏左边的按钮打开（见场景说明） */
@media (max-width: 760px) { .dn-app > .dn-sidebar { display: none; } }
.dn-sidebar-heading {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--row-height);
  margin: 0;
  padding: 0 var(--row-padding-x);
  overflow: hidden;
  border-radius: var(--row-radius);
  color: var(--ink-tertiary);
  font: var(--type-footnote);
  white-space: nowrap;
  list-style: none;
}
/* 只有能折叠的标题（summary）可点；p 或 legend 写的标题只是一行字 */
summary.dn-sidebar-heading { cursor: pointer; }
.dn-sidebar-heading > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-sidebar-heading::-webkit-details-marker { display: none; }
.dn-sidebar-heading .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-sidebar-group:not([open]) > .dn-sidebar-heading .dn-icon { transform: rotate(-90deg); }
@media (hover: hover) { summary.dn-sidebar-heading:hover { color: var(--ink-secondary); } }
.dn-sidebar-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  min-height: var(--row-height);
  padding: 0 var(--row-padding-x);
  border-radius: var(--row-radius);
  color: var(--ink);
  font: var(--type-body);
  text-decoration: none;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
.dn-sidebar-group .dn-sidebar-item { font: var(--type-callout); }
.dn-sidebar-item .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
@media (hover: hover) { .dn-sidebar-item:hover { background: var(--fill-hover); } }
.dn-sidebar-item:active { background: var(--fill-selected); }
.dn-sidebar-item[aria-current="page"] { background: var(--fill-selected); }
.dn-sidebar-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* 会话的状态，在名字后面：进行中转圈、等你确认、有新回复的圆点 */
.dn-sidebar-item > .dn-sidebar-status { --loader-size: var(--icon-size-sm); flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); }
.dn-sidebar-item > .dn-sidebar-status.is-waiting { color: var(--warning); }
.dn-sidebar-item > .dn-sidebar-status.is-unread { width: 6px; height: 6px; margin-inline: 3px; border-radius: var(--radius-full); background: var(--ink); }
/* 会话行：悬停时右端换成「更多」，状态先让开；底色画在整行上，名字和按钮各占一段，不叠在一起。触屏上用长按菜单 */
.dn-sidebar-row { display: flex; align-items: center; min-width: 0; border-radius: var(--row-radius); transition: background-color var(--duration-instant) var(--ease-standard); }
.dn-sidebar-row > .dn-sidebar-item { flex: 1; background: transparent; }
@media (hover: hover) { .dn-sidebar-row:hover { background: var(--fill-hover); } }
.dn-sidebar-row:is(:has(> .dn-sidebar-item:active), :has(> [aria-current="page"])) { background: var(--fill-selected); }
.dn-sidebar-row > .dn-sidebar-action { display: none; margin-inline-end: calc(var(--row-padding-x) - (var(--button-height-sm) - var(--icon-size-sm)) / 2); }
@media (hover: hover) {
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-action { display: inline-grid; }
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-item { padding-inline-end: var(--space-1); }
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-item > .dn-sidebar-status { display: none; }
}
.dn-sidebar-empty { display: flex; align-items: center; min-height: var(--row-height); margin: 0; padding: 0 var(--row-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-sidebar-count { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-sidebar-footer {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: auto;
  padding: var(--space-2) var(--row-padding-x) 0;
  border-top: var(--stroke-line) solid var(--line);
  font: var(--type-callout);
}
```

```html
<nav class="dn-sidebar" aria-label="侧边栏">
  <div class="dn-sidebar-section">
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span class="dn-sidebar-label">新建</span><span class="dn-sidebar-count">⌘N</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">定时任务</span></a>
  </div>
  <div class="dn-sidebar-scroll">
  <details class="dn-sidebar-group" open>
    <summary class="dn-sidebar-heading"><span>deernova-style</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
    <div class="dn-sidebar-row"><a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Acme UI 风格指南优化</span><dn-loader class="dn-sidebar-status" name="spinner" aria-label="进行中"></dn-loader></a><button class="dn-icon-button is-sm dn-sidebar-action" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
    <div class="dn-sidebar-row"><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">首页麋鹿的散步动画</span><span class="dn-sidebar-status is-unread" role="img" aria-label="有新回复"></span></a><button class="dn-icon-button is-sm dn-sidebar-action" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </details>
  <details class="dn-sidebar-group" open>
    <summary class="dn-sidebar-heading"><span>dumbo</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
    <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">沙箱个人助理实现审查</span></a>
  </details>
  </div>
  <div class="dn-sidebar-footer"><span class="dn-avatar" aria-hidden="true">林</span><span class="dn-sidebar-label">林一</span><span class="dn-sidebar-count">Pro</span><button class="dn-icon-button" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button></div>
</nav>
```

## SwiftUI

使用自带玻璃和行高的 `NavigationSplitView` 与可折叠 `Section`。

```swift
NavigationSplitView {
    List(selection: $selection) {
        Label("新建", systemImage: "plus").tag(Item.new)
        Label("搜索", systemImage: "magnifyingglass").tag(Item.search)
        ForEach(projects) { project in
            Section(project.name, isExpanded: $expanded[project.id]) {
                ForEach(project.chats) { chat in
                    Text(chat.title).lineLimit(1).tag(Item.chat(chat.id))
                }
            }
        }
    }
    .navigationSplitViewColumnWidth(min: 220, ideal: Deernova.sidebarWidth, max: 360)
    .safeAreaInset(edge: .bottom) { AccountRow() }    // 头像、账号名、设置
} detail: {
    DetailView(selection: selection)
}
.tint(.brandAccent)
```

## 不要

- SwiftUI 端用实色盖掉系统玻璃；Web 端给侧边栏加模糊。
- 分组标题用粗体或全大写；会话名前加图标。
- 会话「更多」常驻显示；列表滚动把底部账号行推出屏幕。
- 一级导航超过两层，或用彩色图标区分条目（图标一律灰色）。

# 侧边栏

应用的主导航。由上到下：带图标的全局入口（新建、搜索、定时任务……）、按项目分组的会话（组标题可以折叠，会话名不带图标）、底部的账号和设置。macOS、iPadOS 和桌面 Web 应用都用它；iPhone 和窄屏 Web 收起成导航栈或抽屉。

**需要提供**：全局入口（图标、名称、可选的快捷键）；分组（名称、是否展开）和每组的条目；当前选中项；账号信息和设置入口。

## 尺寸

<!-- tokens:sidebar -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `row-height` | 36 | 44 | 40 | 侧边栏项、列表行的最小高度。 |
| `row-padding-x` | 10 | 16 | 12 | 行的左右内边距；分隔线从这里开始。 |
| `row-radius` | 8 | 10 | 8 | 悬停和选中底色的圆角。 |
| `row-gap` | 2 | 0 | 2 | 侧边栏项之间的间隔。触屏上的列表用分隔线，不留间隔。 |
<!-- /tokens -->

- **macOS / iPadOS**：用系统的 `NavigationSplitView` 侧边栏，它是悬浮的玻璃面板；行高、字号交给系统，不要加实色背景。
- **Web**：宽 `sidebar-width`，`surface` 底（比内容区亮一层），右边一条 1px `line`；用户可以拖动调整宽度。
- 每项高 `row-height`，项与项之间 `row-gap`，左右内边距 `row-padding-x`，选中块离侧边栏边缘 `space-2`，圆角 `row-radius`。
- 全局入口：图标 `icon-size-md`、`ink-secondary`，文字 `type-body`、`ink`。
- 分组标题：`footnote` 字号、**常规字重**、`ink-tertiary`，后面一个小箭头，点击折叠。组与组之间 `space-4`。
- 会话名：`callout` 字号、`ink`，不带图标，末尾截断，悬停时显示完整名称。
- 会话的状态放在名字后面，`icon-size-sm`：AI 正在做用 `spinner` 加载动效，等你确认用 `warning` 色的图标，有新回复用一个 6px 的 `ink` 圆点。没有状态就什么都不放。
- 会话的操作（重命名、置顶、删除）收进一个「更多」：悬停这一行时出现在最右端，状态先让开，名字截断得更早一点；触屏上没有这个按钮，用长按菜单。
- 分组标题和会话名太长时都截断成一行；分组标题的名字放在 `<span>` 里，后面的小箭头留在原地。不能折叠的标题（`p` 或 `legend`）只是一行字，悬停没有变化。
- 一个分组空了，写一行「还没有会话」，`ink-tertiary`，不删掉标题。
- 会话多了，全局入口和底部账号行不动，只有中间的分组（`dn-sidebar-scroll`）滚动。
- 悬停 `fill-hover`；选中 `fill-selected`，字重不变。选中块不用黑色填满，保持安静。
- 底部：头像、账号名（`callout`）、设置齿轮，上方一条 1px `line`。
- **头像和标记**全站共用这里的两个：人用圆形的 `dn-avatar`（名字的一个字，`fill-selected` 底），智能体、工作区、连接这类东西用方形带框的 `dn-mark`（一个衬线字或一个线性图标；字用 display 字族，和人的头像一眼分开）。尺寸只有四档：默认 `button-height-sm`；配两行文字、信息流里的作者用 `is-lg`（`button-height-md`）；挤在一行文字里时用 `is-sm`；个人主页顶上的大头像用 `is-xl`（两倍 `button-height-md`）。页面里不要另改尺寸。几个人叠在一起（谁在看、谁点了喜欢）用 `dn-avatar-stack`，最多三个，多了最后一个写「+2」。
- 计数和快捷键放在右侧，`caption` 字号、`ink-tertiary`，用等宽数字。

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
.dn-avatar { display: grid; place-items: center; flex: none; width: var(--button-height-sm); height: var(--button-height-sm); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-avatar.is-sm { width: var(--icon-size-lg); height: var(--icon-size-lg); font-size: var(--type-caption-size); }
.dn-avatar.is-lg { width: var(--button-height-md); height: var(--button-height-md); font-size: var(--type-footnote-size); }
.dn-avatar.is-xl { width: calc(var(--button-height-md) * 2); height: calc(var(--button-height-md) * 2); font: var(--weight-semibold) var(--type-title-size)/1 var(--font-display); }
.dn-mark { display: grid; place-items: center; flex: none; width: var(--button-height-md); height: var(--button-height-md); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-sm); background: var(--surface); color: var(--ink); font: var(--weight-semibold) var(--type-headline-size)/1 var(--font-display); }
.dn-mark > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-mark.is-sm { width: var(--button-height-sm); height: var(--button-height-sm); font-size: var(--type-footnote-size); }
.dn-avatar-stack { display: flex; align-items: center; }
.dn-avatar-stack > .dn-avatar { box-shadow: 0 0 0 2px var(--canvas); }
.dn-avatar-stack > .dn-avatar + .dn-avatar { margin-left: calc(-1 * var(--space-1)); }
.dn-avatar-stack > .dn-avatar.is-more { background: var(--surface-sunken); color: var(--ink-secondary); }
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
    <div class="dn-sidebar-row"><a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Deernova UI 风格指南优化</span><dn-loader class="dn-sidebar-status" name="spinner" aria-label="进行中"></dn-loader></a><button class="dn-icon-button is-sm dn-sidebar-action" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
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

系统侧边栏自带玻璃和系统行高，直接用；分组用可折叠的 `Section`。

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

- 在 SwiftUI 端给侧边栏加实色背景盖掉系统玻璃；在 Web 上给侧边栏加模糊效果。
- 分组标题用粗体或大写字母；会话名前加图标。
- 会话的「更多」一直显示；会话多了把底部账号行一起推出屏幕。
- 一级导航超过两层；用彩色图标区分每一项（图标一律灰色）。

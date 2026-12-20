# 菜单与下拉

从按钮或下拉框弹出的一列选项，用于三类场景：对象命令（⋯ 按钮、右键）、单选值（下拉选择）和跳转链接（产品/账户切换）。

**需要提供**：触发器、每项文案，以及可选图标、快捷键、当前值和危险标记。

## 先选对控件

| 需要 | 用 |
| --- | --- |
| 2–4 个互斥项且需常显 | [分段控件](segmented.md) |
| 表单单选一值 | 下拉选择：Web 自绘正下方展开；SwiftUI 用 `Picker` |
| 对当前对象的命令 | 菜单：⋯ 按钮、右键、长按 |
| 一组跳转链接 | 展开式链接列表，外观同菜单 |
| 需搜索或含表单/说明 | 可搜 combobox、[popover 或弹窗](sheet.md) |

## 尺寸

<!-- tokens:menu -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `menu-item-height` | 28 | 44 | 36 | 菜单项和下拉选项的高度。 |
| `menu-item-padding-x` | 8 | 10 | 10 | 菜单项左右内边距。 |
| `menu-font-size` | 14 | 17 | 15 | 菜单项字号。 |
| `menu-padding` | 4 | 6 | 6 | 菜单面板的内边距，也是分隔线上下的间距。 |
| `menu-radius` | 8 | 12 | 12 | 菜单和 popover 的圆角；菜单项的圆角 = 它减去 menu-padding。 |
| `menu-offset` | 4 | 8 | 8 | 菜单和触发它的控件之间的距离。 |
| `menu-min-width` | 160 | 220 | 200 | 菜单最小宽度；同时不窄于触发器。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `menu-max-width` | `320px` | 菜单最大宽度；放不下的文字用省略号。 |
<!-- /tokens -->

- **面板**：`surface-raised` 底、`stroke-line` `line` 描边、`menu-radius`、`shadow-float`、`z-dropdown`、内边距 `menu-padding`。
- **菜单项**：高 `menu-item-height`、上下内边距 0、行高 1、常规字重、`ink` 色、圆角 `menu-radius - menu-padding`。单行省略；宽度随内容在 `menu-min-width`（且不窄于触发器）与 `menu-max-width` 之间。
- **图标与头像**：图标 `icon-size-md`（间距 `space-2`），头像/标记用 `icon-size-lg`（桌面 20）；同菜单内要么全有图标、要么全无。
- **快捷键、分隔线、子菜单**：快捷键靠右 `caption` `ink-tertiary`（间距至少 `space-6`）；分隔线 1px `line` 缩进 `menu-item-padding-x`（上下留 `menu-padding`），组标题 `caption` `ink-tertiary`；子菜单最多一层，右端 `icon-size-sm` 箭头，顶对齐展开。
- **文案**：动词开头不加句号，需后续输入或确认的加「…」（「导出…」）。
- **身份头与搜索**：账户顶部放不可点的 `dn-menu-header`（头像、名字、截断邮箱 + 分隔线）；超过约 10 项在顶部放 `dn-menu-search`（打开即聚焦，↑↓ 选、Enter 确认，无果显 `dn-menu-empty` 并可接「新建…」）。
- **玻璃页眉菜单**：仅官网吸顶玻璃页眉展开的菜单可用 `.dn-menu.is-glass`（减弱透明时退回 `surface-raised`），整条页眉触发时取半宽。Web 应用不用玻璃。

## 状态

- **高亮**：悬停和键盘方向键统一铺 `fill-hover`，无下划线和焦点环，同时只亮一项。
- **当前值**：最左侧留 `icon-size-sm` 对勾位（`dn-menu-check`），不放右边；混用不可勾选项时加 `dn-menu-gutter` 占位对齐。不用 `fill-selected` 表示当前值。
- **选项多**：限高内部滚动，打开时滚到当前值可见。
- **禁用与危险**：暂不可用留在原位降为 `opacity-disabled`（方向键跳过）。危险项放最后（上加分隔线）用 `danger` 字，悬停底不变红；不可逆操作前用[弹窗](sheet.md)确认。

## 位置与开合

- 默认在触发器下方 `menu-offset` 处左对齐展开（靠右按钮改右对齐），下方不足向上翻（`is-above`），距窗口边缘至少 `space-2`，加 `overscroll-behavior: contain`。
- 点击开关（不悬停打开），选中、Esc、点外部或焦点移出关闭并归还焦点；右键菜单在指针处展开。
- 打开淡入并从 0.96 放大到 1（`duration-base`、`ease-enter`），关闭缩回 0.96（`duration-instant`、`ease-exit`）；减弱动态效果只淡入淡出，见[动效](../foundations/motion.md)。

## 键盘

- **触发器**：Enter/Space 打开；↓ 落首项，↑ 落末项。
- **菜单内**：↑↓ 循环，Home/End 跳首尾，首字母跳转，Enter 执行（命令菜单 Space 也可），→/← 开关子菜单，Esc 关闭，Tab 关闭并按序移焦。

## Web

- **跳转链接**：展开式 `<button aria-expanded aria-controls>` + `<nav>` 链接列表，不加 `role="menu"`。
- **命令**：`aria-haspopup="menu"`、`role="menu"`、`role="menuitem"` / `menuitemcheckbox` / `menuitemradio`（`aria-checked`）、`aria-keyshortcuts`、roving tabindex。
- **下拉选值**：禁用原生 `<select>` 和 `<datalist>`。在 `.dn-select` 内放输入框外观的 `<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded aria-controls>`（表单提交同步 `<input type="hidden">`），需输入筛选时改 `<input role="combobox" aria-autocomplete="list">`。面板 `.dn-menu[role="listbox"]` 放 `role="option"`（`aria-selected`），用 `aria-activedescendant` + `is-highlighted` 追踪高亮；祖先有 `overflow: hidden` 时加 `popover` 放到顶层定位。

```css
/* height: fit-content：放在 flex 行里也不被拉高，面板总是贴着按钮的下边展开。 */
.dn-menu-anchor { position: relative; display: inline-block; height: fit-content; }
.dn-menu-anchor > .dn-menu { position: absolute; top: calc(100% + var(--menu-offset)); left: 0; z-index: var(--z-dropdown); min-width: max(var(--menu-min-width), 100%); }
.dn-menu-anchor > .dn-menu.is-end { left: auto; right: 0; transform-origin: top right; }
.dn-menu-anchor > .dn-menu.is-above { top: auto; bottom: calc(100% + var(--menu-offset)); transform-origin: bottom left; }
.dn-menu-anchor > .dn-menu.is-above.is-end { transform-origin: bottom right; }
.dn-menu {
  box-sizing: border-box;
  flex: none; /* 面板按内容定宽，放进 flex 行里也不被压窄 */
  min-width: var(--menu-min-width);
  max-width: min(var(--menu-max-width), 100vw - 2 * var(--space-2));
  max-height: min(24rem, 100dvh - 2 * var(--space-2));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--menu-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transform-origin: top left;
  transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), display var(--duration-base) allow-discrete;
}
.dn-menu[hidden] { display: none; opacity: 0; transform: scale(0.96); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-menu:not([hidden]) { opacity: 0; transform: scale(0.96); } }
.dn-menu.is-glass { border-color: var(--glass-stroke); background: var(--glass-fill); -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); }
.dn-menu-item {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: var(--menu-item-height);
  padding: 0 var(--menu-item-padding-x);
  border: 0;
  border-radius: calc(var(--menu-radius) - var(--menu-padding));
  background: none;
  color: var(--ink);
  font: var(--weight-regular) var(--menu-font-size)/1 var(--font-sans);
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
}
.dn-menu-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-menu-shortcut { margin-inline-start: var(--space-6); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-menu-item > .dn-menu-check { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); visibility: hidden; }
/* 同一个菜单里有的项能勾选、有的不能（账户菜单）：不能勾选的项放一个空的 dn-menu-gutter 占住对勾列，文字仍然对齐。 */
.dn-menu-gutter { flex: none; width: var(--icon-size-sm); }
.dn-menu-item:is([aria-checked="true"], [aria-selected="true"]) > .dn-menu-check { visibility: visible; }
.dn-menu-item > .dn-menu-more { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); }
@media (hover: hover) { .dn-menu-item:hover { background: var(--fill-hover); } }
.dn-menu-item:active { background: var(--fill-selected); }
.dn-menu-item:focus { outline: none; }
.dn-menu-item:focus-visible, .dn-menu-item[aria-expanded="true"] { background: var(--fill-hover); }
/* 下拉选择的焦点留在触发器上，高亮的项由脚本加 is-highlighted（就是 aria-activedescendant 指向的那一项）。 */
.dn-menu-item.is-highlighted { background: var(--fill-hover); }
.dn-menu-item.is-danger { color: var(--danger); }
.dn-menu-item[aria-disabled="true"] { opacity: var(--opacity-disabled); pointer-events: none; }
.dn-menu-separator { height: var(--stroke-line); margin: var(--menu-padding) var(--menu-item-padding-x); border: 0; background: var(--line); }
.dn-menu-heading { margin: 0; padding: var(--space-2) var(--menu-item-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
/* 项里的头像、工作区标记：缩到 icon-size-lg，不顶着项的上下边。 */
.dn-menu-item > :is(.dn-avatar, .dn-mark) { width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-xs); font-size: var(--type-caption-size); }
.dn-menu-item > .dn-avatar { border-radius: var(--radius-full); }
/* 菜单顶部的身份：头像加名字和邮箱，不能点；下面接一条分隔线。 */
.dn-menu-header { display: flex; align-items: center; gap: var(--space-2); min-width: 0; padding: var(--space-2) var(--menu-item-padding-x); }
.dn-menu-header > .dn-item-text { min-width: 0; }
.dn-menu-header .dn-item-title { font: var(--weight-medium) var(--menu-font-size)/var(--type-callout-line) var(--font-sans); }
.dn-menu-header .dn-item-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* 可以搜索的菜单：顶部一行搜索框，和菜单项同高，没有框，下面一条分隔线；焦点在框里，方向键移动高亮。 */
.dn-menu-search { display: flex; align-items: center; gap: var(--space-2); height: var(--menu-item-height); margin: calc(-1 * var(--menu-padding)) calc(-1 * var(--menu-padding)) var(--menu-padding); padding: var(--menu-padding) calc(var(--menu-padding) + var(--menu-item-padding-x)); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); box-sizing: content-box; }
.dn-menu-search > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-menu-search > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--weight-regular) var(--menu-font-size)/1.2 var(--font-sans); text-overflow: ellipsis; }
.dn-menu-search > input::placeholder { color: var(--ink-tertiary); }
.dn-menu-search > input::-webkit-search-cancel-button { appearance: none; }
/* 没有结果：一句 ink-tertiary 的说明，高度和一项相同；能新建时下面接一项「新建……」。 */
.dn-menu-empty { display: flex; align-items: center; min-height: var(--menu-item-height); margin: 0; padding: 0 var(--menu-item-padding-x); color: var(--ink-tertiary); font: var(--weight-regular) var(--menu-font-size)/1.2 var(--font-sans); }
.dn-select { position: relative; display: grid; min-width: 0; }
.dn-select > button {
  box-sizing: border-box;
  width: 100%;
  height: var(--field-height);
  padding: 0 calc(var(--field-padding-x) + var(--icon-size-sm) + var(--space-1)) 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink);
  font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans);
  text-align: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  appearance: none;
}
/* 还没选的时候，按钮里的提示文字和输入框的占位符一样淡；出错、禁用也和输入框一样，箭头跟着一起变。 */
.dn-select > button.is-placeholder { color: var(--ink-tertiary); }
/* 能输入的触发器放在设置行里（is-inline）：整个下拉按值的宽度靠右，最宽占行的 60%，和别的行的值对齐 */
.dn-select:has(> .dn-input.is-inline) { flex: 0 1 auto; max-width: 60%; margin-left: auto; }
.dn-select > .dn-input.is-inline { max-width: none; margin-left: 0; }
.dn-select > button[aria-invalid="true"] { background: var(--danger-soft); }
.dn-select:has(> button:disabled) { opacity: var(--opacity-disabled); }
.dn-select > button:disabled { cursor: default; }
.dn-select > .dn-select-chevron { position: absolute; top: 50%; right: var(--field-padding-x); width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); translate: 0 -50%; pointer-events: none; }
/* 下拉选择的选项列表放在 .dn-select 里，从框的正下方展开，至少和框一样宽。 */
.dn-select > .dn-menu { position: absolute; top: calc(100% + var(--menu-offset)); left: 0; z-index: var(--z-dropdown); min-width: 100%; }
.dn-select > .dn-menu.is-end { left: auto; right: 0; transform-origin: top right; }
.dn-select > .dn-menu.is-above { top: auto; bottom: calc(100% + var(--menu-offset)); transform-origin: bottom left; }
.dn-select > .dn-menu.is-above.is-end { transform-origin: bottom right; }
/* 在列表、表格、弹窗这类会裁切内容的容器里，打开时用 popover 放到顶层，由脚本按框的位置写 top、left。 */
.dn-select > .dn-menu:popover-open { position: fixed; inset: auto; margin: 0; }
@media (prefers-reduced-motion: reduce) {
  .dn-menu[hidden] { transform: none; }
  @starting-style { .dn-menu:not([hidden]) { transform: none; } }
}
@media (prefers-reduced-transparency: reduce) { .dn-menu.is-glass { background: var(--surface-raised); -webkit-backdrop-filter: none; backdrop-filter: none; } }
```

```html
<div class="dn-row is-top">
  <div class="dn-field">
    <span class="dn-field-label" id="sort-label">排序</span>
    <div class="dn-select">
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="sort-options" aria-labelledby="sort-label">最近编辑</button>
      <svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg>
      <div class="dn-menu" id="sort-options" role="listbox" aria-labelledby="sort-label" hidden>
        <div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">最近编辑</span></div>
        <div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">创建时间</span></div>
        <div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">标题</span></div>
      </div>
    </div>
  </div>
  <div class="dn-menu" role="menu" aria-label="笔记">
    <button class="dn-menu-item" type="button" role="menuitem" aria-keyshortcuts="Meta+R"><svg class="dn-icon" aria-hidden="true"><use href="#dn-edit"/></svg><span class="dn-menu-label">重命名</span><span class="dn-menu-shortcut">⌘R</span></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-keyshortcuts="Shift+Meta+C"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg><span class="dn-menu-label">复制链接</span><span class="dn-menu-shortcut">⇧⌘C</span></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-haspopup="menu" aria-expanded="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-menu-label">移到</span><svg class="dn-icon dn-menu-more" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-disabled="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg><span class="dn-menu-label">导出…</span></button>
    <div class="dn-menu-separator" role="separator"></div>
    <button class="dn-menu-item is-danger" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-menu-label">删除</span></button>
  </div>
</div>
```

示例将命令菜单画为展开、下拉选择收起；真实页面分别用 `.dn-menu-anchor` 和 `.dn-select` 配 `hidden` 控制开合，空间不足时加 `is-above` 或 `is-end`。

## SwiftUI

iOS 26 与 macOS 26 系统菜单自动渲染为 Liquid Glass，直接用 `Menu`、`Picker`、`.contextMenu`。

```swift
// 命令：⋯ 按钮
Menu {
    Button("重命名", systemImage: "pencil") { rename() }
        .keyboardShortcut("r")
    Button("复制链接", systemImage: "link") { copyLink() }
    Menu("移到", systemImage: "folder") {
        ForEach(folders) { folder in
            Button(folder.name) { move(to: folder) }
        }
    }
    Divider()
    Button("删除", systemImage: "trash", role: .destructive) { confirmDelete = true }
} label: {
    Label("更多", systemImage: "ellipsis")
}

// 选一个值：系统会给当前值打上对勾
Picker("排序", selection: $sort) {
    ForEach(SortOrder.allCases) { Text($0.title).tag($0) }
}
.pickerStyle(.menu)

// 右键（Mac）和长按（iOS）
.contextMenu {
    Button("复制链接", systemImage: "link") { copyLink() }
}
```

iOS 选项很多或需搜索时，用 `.pickerStyle(.navigationLink)` 推入新页或用[底部弹窗](sheet.md)。

## 不要

- 把主要操作藏进菜单。
- 悬停打开菜单，或子菜单超过一层。
- 2–4 个选项仍用下拉（改分段控件），或十几个以上不提供搜索。
- 给导航链接加 `role="menu"`，或 Web 选值用原生 `select` / `datalist`。
- 在菜单里放段落、输入框或开关（改用 [popover 或弹窗](sheet.md)）。
- 用彩色图标或彩色底色区分项（颜色只留给危险操作文字）。
- 在 macOS、iOS 自绘菜单或给系统菜单加实色背景。
- 在 Web 应用菜单用玻璃或模糊效果（官网页眉除外）。

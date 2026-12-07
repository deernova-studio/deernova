# 菜单与下拉

从一个按钮或下拉框弹出的一列选项。它有三种用途：对当前对象执行的命令（⋯ 按钮、右键），从一组值里选一个（下拉选择），一组跳转链接（产品切换、账户）。

**需要提供**：触发它的控件（按钮、图标按钮或下拉框）、每一项的文字，以及可选的图标、快捷键和当前值；危险操作要单独标出。

## 先选对控件

| 需要 | 用 |
| --- | --- |
| 2–4 个互斥选项，需要一直看得见 | [分段控件](segmented.md) |
| 表单里从一组值中选一个 | 下拉选择：Web 自己画，选项列表在框的正下方展开；SwiftUI 用 `Picker` |
| 对当前对象执行的一组命令 | 菜单：⋯ 图标按钮、右键、长按 |
| 一组跳转链接（产品切换、账户） | 展开式链接列表，外观和菜单相同 |
| 选项多到需要搜索，或者要放表单、说明文字 | 可搜索的下拉框（combobox）、[popover 或弹窗](sheet.md) |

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

- 面板：`surface-raised` 底，`stroke-line` 宽的 `line` 色描边，圆角 `menu-radius`，阴影 `shadow-float`，叠放层级 `z-dropdown`，内边距 `menu-padding`。
- 菜单项：高度 `menu-item-height`，上下内边距为 0，文字行高 1，常规字重，`ink` 色。圆角等于 `menu-radius` 减 `menu-padding`，和面板同心。
- 宽度：跟随内容，不窄于 `menu-min-width`，不宽于 `menu-max-width`；从按钮或下拉框展开时，也不窄于它。文字只占一行，放不下时用省略号，不换行。
- 图标用 `icon-size-md`，和文字间距 `space-2`。产品图标、头像、工作区标记这类图像用 `icon-size-lg`（桌面 20），不放 28 的标记，免得顶着项的上下边。同一个菜单里，要么每项都有图标，要么都没有。
- 快捷键靠右放，`caption` 字号、`ink-tertiary` 色，和文字之间至少 `space-6`。
- 分组之间放一条 1px 的 `line` 色分隔线，左右缩进 `menu-item-padding-x`，上下各留 `menu-padding`。分组标题用 `caption` 字号、常规字重、`ink-tertiary` 色。
- 有子菜单的项，在右端放一个 `icon-size-sm` 的右箭头，用 `ink-tertiary` 色。子菜单最多一层，从父项右侧展开，顶部和父项对齐。
- 文案：动词开头，不加句号。点了之后还要再输入或确认的命令，在文字后加「…」，例如「导出…」。
- **身份头部**：账户菜单顶部可以放头像、名字和邮箱（`dn-menu-header`），不能点，下面一条分隔线；邮箱太长时截断。
- **搜索**：选项超过 10 个左右时，菜单顶部放一行搜索框（`dn-menu-search`），和菜单项同高、没有框，下面一条分隔线；打开时焦点就在框里，方向键移动下面的高亮，Enter 选中。没有结果时显示一行 `dn-menu-empty`（「没有叫「财务报表」的文件夹」），能新建时下面接一项「新建「财务报表」」。
- 官网吸顶的玻璃页眉展开的菜单，可以沿用页眉的玻璃（`.dn-menu.is-glass`），用户开启「降低透明度」后换回 `surface-raised`；整条页眉都是触发器时，菜单从页眉左边缘展开，宽度取页眉的一半，不受 `menu-max-width` 限制。Web 应用里的菜单不用玻璃。

## 状态

- **高亮**：指针悬停和键盘方向键定位是同一个样子，都铺 `fill-hover`，不加下划线，不画焦点环。同一时间只高亮一项：指针移到哪一项，高亮就跟到哪一项。
- **当前值**：下拉选项和可勾选的命令（包括切换工作区、账户），在最左侧留一列 `icon-size-sm` 宽的对勾位，当前选中的项显示对勾，其余项留空，保证文字对齐。对勾不放在右边。同一个菜单里混着不能勾选的命令时，它们前面放一个空的 `dn-menu-gutter` 占住这一列。不要用 `fill-selected` 底色表示当前值。
- **选项很多**：面板限高、内部滚动；打开时滚到当前值，让它出现在可见范围里，不要每次都从第一项开始。
- **禁用**：整项降到 `opacity-disabled`，指针点不了，方向键会跳过它。暂时不能用的命令留在原处并禁用，不要隐藏，否则菜单的布局每次都会变。
- **危险操作**：文字用 `danger` 色，放在最后，前面加一条分隔线；高亮时的底色不变红。执行前用 [弹窗](sheet.md) 确认，能撤销的操作除外。

## 位置与开合

- 默认在触发器下方 `menu-offset` 处展开，左边对齐；从靠右的按钮弹出时，改成右边对齐。下方放不下就翻到上方；上下都放不下时限制最大高度，在面板内部滚动，并用 `overscroll-behavior: contain` 防止带动页面滚动。面板离窗口边缘至少留 `space-2`。
- 点击触发器打开，再点一次关闭；不要在悬停时打开。选中一项、按 Esc、点击菜单外面、焦点移出菜单，都会关闭菜单。按 Esc 关闭或选中一项后，焦点回到触发器。
- 右键菜单在指针位置展开，其他规则相同。
- 打开时淡入并从 0.96 放大到 1，用时 `duration-base`、缓动 `ease-enter`，从触发器那一侧展开；关闭时淡出并缩回 0.96，用时 `duration-instant`、缓动 `ease-exit`。中途反向（刚打开就关闭）时从当前位置退回。开启「减弱动态效果」后只保留淡入淡出。见 [动效](../foundations/motion.md)。

## 键盘

- **在触发器上**：Enter 或 Space 打开菜单；↓ 打开并移到第一项，↑ 打开并移到最后一项。
- **在菜单里**：↑↓ 逐项移动，到头后从另一端继续；Home、End 跳到第一项、最后一项；输入字母跳到以它开头的项；Enter 执行（命令菜单里 Space 也可以）；→ 打开子菜单，← 关闭子菜单并回到父项；Esc 关闭菜单。
- Tab 关闭菜单，焦点按正常顺序移到下一个控件，不要把焦点困在菜单里。

## Web

按用途选择语义：

- **跳转链接**（产品切换、文档目录）：用展开式（disclosure）。触发器是带 `aria-expanded`、`aria-controls` 的 `<button>`，面板是 `<nav>` 里的链接列表，不加 `role="menu"`。方向键只是额外的便利。
- **命令**：触发器加 `aria-haspopup="menu"` 和 `aria-expanded`；面板用 `role="menu"`，项用 `role="menuitem"`，可勾选的项用 `menuitemcheckbox` 或 `menuitemradio` 加 `aria-checked`。打开后焦点移进菜单，菜单里只有当前项能被 Tab 到（roving tabindex）。快捷键用 `aria-keyshortcuts` 标出。
- **选一个值**：不用原生 `<select>`。它弹出的列表由系统画，在 Mac 上会盖住输入框，样式也和菜单对不上。自己画：
  - 触发器是 `.dn-select` 里的 `<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded aria-controls>`，外观和输入框一样。名字来自标签（`<label for>`、`aria-labelledby` 或 `aria-label`），按钮里的文字就是当前值，读屏会读出「标签、当前值」。还没选时按钮里写提示（「选择地区」），加 `is-placeholder` 显示成占位符的颜色；出错加 `aria-invalid="true"`，禁用用 `disabled`，样子都和输入框一致。
  - 面板是 `.dn-menu`，加 `role="listbox"`，放在 `.dn-select` 里、触发器后面，收起时加 `hidden`。下拉常放在列表、表格和弹窗里，这些容器会裁掉超出的部分，所以打开时给面板加 `popover` 放到顶层，再按框的位置定位，页面滚动时关闭；项用 `role="option"` 加 `aria-selected`，当前值打对勾。面板在框的正下方 `menu-offset` 处展开，左边对齐，和框一样宽（选项更长时可以更宽），下方放不下时才翻到上方。
  - 打开时高亮当前值；焦点留在触发器上，用 `aria-activedescendant` 指向高亮的项，并给那一项加 `is-highlighted`。↑↓ 移动，Enter 或点击选中并关闭，Esc 关闭、不改值，输入字母跳到以它开头的项。
  - 表单要提交这个值时，旁边放一个 `<input type="hidden">` 同步它。
  - 既能直接输入、也能从列表里挑的值（模型名、标签），或选项多到要搜索时，触发器换成能输入的框：`.dn-select` 里的 `<input role="combobox" aria-autocomplete="list" aria-expanded aria-controls>`，面板和上面一样。输入时按前缀筛选列表，焦点一直在输入框里。不用 `<datalist>`：它的列表也由浏览器画。
- 祖先元素有 `overflow: hidden`、会把菜单裁掉时，给面板加 `popover` 属性放到顶层，或者把面板挂到 `body` 下面再定位。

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

示例里的命令菜单画成展开状态，下拉选择是收起的，点开看列表。真实页面里，命令菜单的触发器和面板一起放进 `.dn-menu-anchor`；下拉选择的列表直接放在 `.dn-select` 里。两者都用 `hidden` 控制开合，空间不够时由脚本给面板加 `is-above` 或 `is-end`。

## SwiftUI

在 iOS 26 和 macOS 26 上，系统菜单自动渲染成 Liquid Glass，尺寸、键盘操作和无障碍也都由系统处理。直接用 `Menu`、`Picker`、`.contextMenu`，不要自己画菜单。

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

iOS 上选项很多（例如选择国家）或者需要搜索时，推入一个新页面（`Picker` 加 `.pickerStyle(.navigationLink)`），或者用 [底部弹窗](sheet.md)。

## 不要

- 把一屏的主要操作藏进菜单；主要操作放在按钮上。
- 悬停时就打开菜单；子菜单超过一层。
- 只有 2–4 个选项还用下拉（改用分段控件）；十几个以上的选项不提供搜索。
- 给导航链接加 `role="menu"`；在 Web 上用原生 `select` 或 `datalist` 选值。
- 在菜单里放段落、输入框或开关；需要这些时改用 [popover 或弹窗](sheet.md)。
- 用彩色图标或彩色底色区分选项；颜色只留给危险操作的文字。
- 在 macOS、iOS 上自己画菜单，或者给系统菜单加实色背景。
- 在 Web 应用的菜单上用玻璃或模糊效果（官网页眉展开的菜单除外）。

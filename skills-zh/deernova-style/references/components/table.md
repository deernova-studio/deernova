# 表格

成行成列的数据：文件列表、用量明细、运行记录、成员管理。几行简单数据用[分组列表](list.md)；需要横向对比、排序、筛选或批量操作时用表格。

**需要提供**：列定义（标题、类型、对齐、是否可排序）、行数据与主键；可选的选中、批量操作、行操作、分页、空状态和加载状态。

## 尺寸

<!-- tokens:table -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `table-row-height` | 40 | 44 | 40 | 表格每一行（包括表头）的高度。 |
| `table-cell-padding-x` | 12 | 16 | 12 | 单元格左右内边距。 |
<!-- /tokens -->

- 直接放在内容区上，不加外框和底色，宽度不超过 `wide-max`；表头和每行下方（含末行）用 1px `line` 分隔。
- 行高 `table-row-height`，左右内边距 `table-cell-padding-x`，文字 `callout`、`ink`。会变长的内容放进 `dn-table-cell`（最宽 320，单行省略号，悬停 `title` 显示全文）。
- 吸顶表头：`caption`、`weight-medium`、`ink-secondary`，不透明底色（默认 `canvas`），底线同为 1px `line`。
- 不用斑马纹，靠分隔线和对齐扫读。
- **一张表只有一个表头。** 分组用组标题行，不在每组前、表格上方或分页后重复列名。

## 对齐

- 文字左对齐；数字、金额、时长、日期右对齐并用等宽数字（`tabular-nums`）；状态和图标居中或左对齐。表头与列内容对齐一致。
- 每列只放一种数据；单位写在表头（「费用（元）」），不在单元格重复。
- 第一列为主列（`ink`，可带图标），次要列用 `ink-secondary`。
- 单元格垂直居中。主列带一行说明时，整表改用两行高（`is-tall`，桌面 56），说明单行截断。
- 主列头像或标记按行数选档：单行表用默认 `dn-avatar`（桌面 28）或 `dn-mark is-sm`；两行表（`is-tall`）用 `dn-avatar is-lg` 或 `dn-mark`（见[头像与标记](avatar.md)）。

## 交互

- **悬停**：整行 `fill-hover`、`row-radius` 圆角，上下分隔线隐藏。
- **能点开的行**：主列链接用 `dn-table-link`（无下划线），伪元素铺满整行（手形光标，按下 `fill-selected`），勾选框和行尾操作压在上面。
- **选中**：最左列放复选框（见[选择控件](choice.md)），表头控制全选与半选；选中行用 `fill-selected` 底，工具行切为批量操作栏（「已选 3 项」、批量按钮、「取消选择」）。
- **排序**：可排序表头为文字按钮（悬停 `fill-hover`），当前列变 `ink` 并显示 `icon-size-sm` 的 `arrow-down`（升序旋转 180°，数字列箭头放列名前）。一次只按一列排序。
- **行操作**：最右列（`width: 1%`）放「更多」[菜单](menu.md)按钮，最多加两个 `is-reveal` 图标按钮（指针设备悬停或聚焦才显，触屏常驻）。不做悬停文字按钮，不把操作盖在最后一列值上。
- **筛选和搜索**：上方工具行左侧放搜索和筛选标签，右侧放主操作（「新建」）和视图设置；无结果时显示「没有符合条件的记录」和「清除筛选」。
- **分页或加载更多**：底部左侧「共 1,280 条」，右侧上一页 / 页码 / 下一页；滚到底加载更多时显示「正在加载」。
- 宽表在容器内横向滚动并固定主列（`is-sticky`），页面本身不横向滚动。

## 空、加载和错误

- 空表：保留表头，表体放一行 `dn-table-message` 承载[空状态](empty-state.md)。
- 筛选为空：居中显示「没有符合条件的记录」和「清除筛选」。
- 加载：首次加载显示 5 行对齐列的[骨架](skeleton.md)（`dn-table-skeleton`）；翻页保留旧数据，在表顶显示细进度条，不闪白。
- 加载失败：居中说明原因并提供「重试」。

## 触屏

- 窄于 `breakpoint-sm` 时改成列表：主列作标题，2–3 个关键字段放进说明行，其余收进详情页。

## Web

用 `<table>`、`<thead>`、`<th scope="col">`；可排序表头内放 `<button>`，当前排序列设 `aria-sort="ascending"` 或 `descending`；每行复选框都要命名（「选择 周报草稿.md」）。

```css
.dn-table-demo { display: grid; gap: var(--space-1); max-width: var(--wide-max); }
.dn-table-wrap { max-width: var(--wide-max); overflow-x: auto; overscroll-behavior-x: contain; }
/* separate 而不是 collapse：吸顶的表头和固定的主列滚动时，下面的线跟着走；圆角的行底也只在这种模式下画得出来 */
.dn-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--ink); font: var(--weight-regular) var(--type-callout-size)/1.3 var(--font-sans); }
.dn-table th, .dn-table td { height: var(--table-row-height); padding: 0 var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); text-align: start; vertical-align: middle; white-space: nowrap; }
.dn-table.is-tall td { height: calc(var(--table-row-height) + var(--space-4)); }
/* 吸顶的表头和固定的主列要不透明：底色跟着表格所在的那一层，默认 canvas，放在卡片或弹窗里时改 --table-surface */
.dn-table thead th { position: sticky; top: 0; z-index: 3; background-color: var(--table-surface, var(--canvas)); color: var(--ink-secondary); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-table :is(th, td).is-sticky { position: sticky; left: 0; z-index: 2; background-color: var(--table-surface, var(--canvas)); }
.dn-table thead th.is-sticky { z-index: 4; }
/* 层次：行里的勾选框和按钮 1，固定的主列 2，吸顶的表头 3，表头和主列的交角 4 */
.dn-table td { color: var(--ink-secondary); }
.dn-table td.is-primary { color: var(--ink); }
.dn-table :is(th, td).is-number { text-align: end; font-variant-numeric: tabular-nums; }
.dn-table :is(th, td).is-check { width: var(--check-size); padding-inline-end: 0; }
.dn-table :is(th, td).is-actions { width: 1%; text-align: end; }
/* 能点开的行：主列里的链接铺满整行；行里的勾选框和按钮压在它上面，点它们不打开这一行 */
.dn-table tbody tr:has(.dn-table-link) { position: relative; cursor: pointer; }
.dn-table-link { color: inherit; text-decoration: none; }
.dn-table-link::before { content: ""; position: absolute; inset: 0; }
.dn-table td :is(.dn-choice-box, .dn-button, .dn-icon-button, .dn-select, .dn-tag) { position: relative; z-index: 1; }
/* 行的底色画在单元格的 background-image 上：底色是半透明的，固定的主列还要保留自己的不透明底色。
   左右两端是 row-radius 圆角，这一行和上一行的分隔线让开 */
.dn-table tbody td { transition: background-color var(--duration-instant) var(--ease-standard); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td:first-child { border-start-start-radius: var(--row-radius); border-end-start-radius: var(--row-radius); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td:last-child { border-start-end-radius: var(--row-radius); border-end-end-radius: var(--row-radius); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td,
.dn-table tr:has(+ tr:is([aria-selected="true"], :has(.dn-table-link:active))) > :is(td, th) { border-bottom-color: transparent; }
@media (hover: hover) {
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton, [aria-selected="true"]):hover > td { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td:first-child { border-start-start-radius: var(--row-radius); border-end-start-radius: var(--row-radius); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td:last-child { border-start-end-radius: var(--row-radius); border-end-end-radius: var(--row-radius); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td,
  .dn-table tr:has(+ tr:not(.dn-table-message, .dn-table-skeleton):hover) > :is(td, th) { border-bottom-color: transparent; }
}
/* 一格里的图标、头像加文字；放不下时截断，完整内容放进 title */
.dn-table-cell { display: flex; align-items: center; gap: var(--space-2); min-width: 0; max-width: 320px; }
.dn-table-cell > :is(span, a):not(.dn-avatar, .dn-mark, .dn-tag, .dn-item-text), .dn-table-cell > .dn-item-text > * { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-table-cell > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-table-cell > :is(.dn-avatar, .dn-mark, .dn-button, .dn-icon-button) { flex: none; }
.dn-table .is-actions > .dn-table-cell { justify-content: flex-end; max-width: none; }
/* 行尾只在悬停时出现的操作：位置一直留着，触屏上常驻 */
.dn-table td.is-reveal > * { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-table tr:is(:hover, :focus-within) > td.is-reveal > *, .dn-table td.is-reveal:has([aria-expanded="true"]) > * { opacity: 1; }
@media (hover: none) { .dn-table td.is-reveal > * { opacity: 1; } }
.dn-sort { display: inline-flex; align-items: center; gap: 2px; height: var(--button-height-sm); margin-inline: calc(var(--space-1) * -1); padding: 0 var(--space-1); border: 0; border-radius: var(--radius-xs); background: transparent; color: inherit; font: inherit; cursor: pointer; }
@media (hover: hover) { .dn-sort:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-sort .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
th[aria-sort] .dn-sort { color: var(--ink); }
/* 只用一个向下的箭头，升序时转过来；数字列的箭头放在文字前面，列名的右边和数字对齐 */
th[aria-sort="ascending"] .dn-sort .dn-icon { transform: rotate(180deg); }
th.is-number .dn-sort { flex-direction: row-reverse; }
/* 整行说明：筛选后为空、加载失败；完整的空状态也放在这一行里 */
.dn-table-message > td { height: auto; padding: var(--space-5) var(--table-cell-padding-x); color: var(--ink-secondary); text-align: center; white-space: normal; }
.dn-table-message > td:has(> .dn-empty) { padding: 0; }
.dn-table-message-text { margin-inline-end: var(--space-3); }
.dn-table-message .dn-button { vertical-align: middle; }
.dn-table-skeleton .dn-skeleton-line { display: block; width: 60%; }
.dn-table-skeleton .is-number .dn-skeleton-line { width: 40%; margin-inline-start: auto; }
.dn-table-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); min-height: var(--toolbar-height); }
.dn-table-bar-end { display: flex; align-items: center; gap: var(--gap-stack); margin-left: auto; }
.dn-table-count { color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-table-foot { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); min-height: var(--toolbar-height); color: var(--ink-tertiary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-pager { display: flex; align-items: center; gap: var(--space-1); }
.dn-pager-text { padding-inline: var(--space-1); color: var(--ink-secondary); }
```

```html
<div class="dn-table-demo">
  <div class="dn-table-bar">
    <span class="dn-table-count">已选 1 项</span>
    <button class="dn-button is-sm" type="button">下载</button>
    <button class="dn-button is-sm is-danger" type="button">删除</button>
    <div class="dn-table-bar-end"><button class="dn-button is-plain is-sm" type="button">取消选择</button></div>
  </div>
  <div class="dn-table-wrap">
    <table class="dn-table">
      <thead><tr>
        <th class="is-check" scope="col"><span class="dn-choice-box"><input type="checkbox" aria-label="全选"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></th>
        <th scope="col">名称</th>
        <th scope="col" aria-sort="descending"><button class="dn-sort" type="button">更新时间<svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button></th>
        <th class="is-number" scope="col">大小（KB）</th>
        <th class="is-actions" scope="col"><span class="sr-only">操作</span></th>
      </tr></thead>
      <tbody>
        <tr aria-selected="true">
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" checked aria-label="选择 周报草稿.md"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">周报草稿.md</a></span></td>
          <td>今天 14:20</td><td class="is-number">12</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
        <tr>
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" aria-label="选择 第三季度经营分析.pdf"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">第三季度经营分析.pdf</a></span></td>
          <td>昨天 09:05</td><td class="is-number">2,410</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
        <tr>
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" aria-label="选择 会议录音.m4a"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">会议录音.m4a</a></span></td>
          <td>11 月 3 日</td><td class="is-number">18,920</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
      </tbody>
    </table>
  </div>
  <nav class="dn-table-foot" aria-label="分页"><span>共 128 条</span><span class="dn-pager"><button class="dn-icon-button is-sm" type="button" aria-label="上一页" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="dn-pager-text">第 1 / 7 页</span><button class="dn-icon-button is-sm" type="button" aria-label="下一页"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span></nav>
</div>
```

## SwiftUI

Mac 和 iPad 用 `Table(rows, selection: $selection, sortOrder: $sortOrder)` 与 `TableColumn("名称", value: \.name)`；数字列加 `.monospacedDigit()` 并右对齐。iPhone 上 `Table` 只显示首列，改用 `List` 并把次要字段放进说明行。

## 不要

- 给表格加外框、底色、斑马纹或加重表头底色。
- 出现多行表头，或在分组前、表格上方、分页后重复列名。
- 数字左对齐、单位写进单元格或一列混放多种数据。
- 让页面横向滚动，或在手机上硬塞宽表。
- 翻页时闪白，或空表只留空白。
- 能点开的行只让名字可点、给行链接加下划线，或长字不截断挤占邻列。
- 悬停才显示文字操作、行尾放超过三个图标按钮，或把操作盖在最后一列上。

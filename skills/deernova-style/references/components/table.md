# 表格

成行成列的数据：文件列表、用量明细、运行记录、成员管理。简单的几行数据用[分组列表](list.md)；需要横向比较多个字段、排序、筛选、批量操作时才用表格。

**需要提供**：列（标题、数据类型、对齐、是否可以排序）、行数据、每行的主键；可选的选中、批量操作、行操作、分页、空状态和加载状态。

## 尺寸

<!-- tokens:table -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `table-row-height` | 40 | 44 | 40 | 表格每一行（包括表头）的高度。 |
| `table-cell-padding-x` | 12 | 16 | 12 | 单元格左右内边距。 |
<!-- /tokens -->

- 表格直接放在内容区上，不加外框和底色；表头和每一行之间是 1px `line` 分隔线，最后一行下面也有一条。宽度不超过 `wide-max`。
- 行高 `table-row-height`，单元格左右内边距 `table-cell-padding-x`；文字 `callout`、`ink`，单行截断，悬停显示完整内容（`title`）。会变长的内容（名称、备注、邮箱）包在 `dn-table-cell` 里，最宽 320，放不下加省略号；不要让一格长字把别的列挤走或盖住。
- 表头：`caption` 字号、`weight-medium`、`ink-secondary`，吸顶（滚动时固定在顶部），下面的分隔线和其他行一样是 `line`，不加重。吸顶的表头有不透明底色，跟着表格所在的那一层（默认 `canvas`）。
- 斑马纹不用；靠分隔线和对齐让人扫读。
- **一张表只有一个表头。** 分组时用组标题行把行分开，不在每组前面再放一行列名；表格上方也不再放一行和表头重复的标题或列名。分页、加载更多之后还是同一个表头。

## 对齐

- 文字列左对齐；数字、金额、时长、日期右对齐，用等宽数字（`tabular-nums`）；状态和图标列居中或跟随左对齐的文字。表头和本列内容对齐方式一致。
- 每一列只放一种数据；单位写在表头里（「费用（元）」），不在每个单元格里重复。
- 第一列是主列（名称），用 `ink`，可以带图标；次要列用 `ink-secondary`。
- 单元格垂直居中。名字下面要带一行说明（成员的邮箱、智能体的介绍）时，整张表换成两行的行高（`is-tall`，桌面 56），每一行都一样高，单行的格子和两行的内容一起居中；说明也只占一行，放不下加省略号。
- 主列带头像或标记时，按旁边的文字选档：单行的表用默认档头像（`dn-avatar`，桌面 28）或小标记（`dn-mark is-sm`）；两行的表（`is-tall`）用大档头像（`is-lg`）或标记（`dn-mark`）。档位见[头像与标记](avatar.md)，不要在表格里另写头像的大小。

## 交互

- **悬停**：整行 `fill-hover`，左右两端是 `row-radius` 圆角，这一行上下的分隔线让开，看起来是一块圆角底，不是一条直角灰带。
- **能点开的行**：主列的名字是链接（`dn-table-link`），不加下划线，用伪元素铺满整行，点行里任何地方都打开详情，光标是手形；按下时整行 `fill-selected`。勾选框和行尾操作压在它上面，点它们不打开这一行。
- **选中**：最左边一列复选框（见[选择控件](choice.md)）；表头的复选框控制全选，部分选中时显示横线。选中的行 `fill-selected` 底。选中至少一行后，表格上方的工具行换成批量操作栏：「已选 3 项」、批量操作按钮、「取消选择」。
- **排序**：可以排序的表头是文字按钮，悬停出现 `fill-hover`；当前排序的列名变 `ink`，后面一个 `icon-size-sm` 的箭头，降序朝下、升序朝上（同一个 `arrow-down`，升序时转 180°）。数字列的箭头放在列名前面，让列名的右边和数字对齐。一次只按一列排序，默认是最常用的顺序（通常是时间倒序）。
- **行操作**：放在最右一列，一个「更多」图标按钮，点开是[菜单](menu.md)；常用的一两个操作可以直接显示成图标按钮，用鼠标或触控板时悬停才出现（`is-reveal`），位置一直留着，触屏上一直显示。
  - 这一列最多三个图标按钮宽（两个常用操作加「更多」），列宽跟着按钮走（`width: 1%`），不另给固定宽度；再多的操作收进「更多」。
  - 文字按钮不做悬停才出现：留出一段文字那么宽的空位，平时表格右边就空着一块。文字操作要么一直显示（一两个，而且是这一行要人去做的事，比如待处理邀请的「重新发送」「撤销」、账单的「发票」），要么换成图标按钮，要么收进「更多」。
  - 不把操作在悬停时盖到最后一列上：会挡住那一列的值，悬停的位置一变，按钮也跟着跳。
- **筛选和搜索**：在表格上方的工具行：左边搜索框和筛选标签，右边主操作（「新建」）和视图设置。筛选后结果为 0 时显示空状态「没有符合条件的记录」，并给一个「清除筛选」。
- **分页或加载更多**：数据多时在表格下方：左边「共 1,280 条」，右边上一页、「第 1 / 64 页」、下一页，两个小的图标按钮，到头的那个禁用；也可以滚到底自动加载更多，但要显示「正在加载」。
- 列很多、内容很宽时，表格在自己的容器里横向滚动，主列固定在左边（`is-sticky`），页面本身不横向滚动。

## 空、加载和错误

- 空表：表头保留，表体换成一行（`dn-table-message`），里面放[空状态](empty-state.md)，说明为什么空、怎么开始。
- 筛选后为空：同样的一行，居中一句「没有符合条件的记录」，后面一个「清除筛选」。
- 加载：第一次加载时显示 5 行[骨架](skeleton.md)（`dn-table-skeleton`），表头正常显示，骨架条按列的对齐方向排；之后翻页时保留旧数据，在表格上方显示细的进度条，不闪白。
- 加载失败：表体换成一行，居中写清原因，后面一个「重试」。

## 触屏

- 窄于 `breakpoint-sm` 时，表格改成列表：每条记录一行，主列做标题，其余两三个最重要的字段放在下方的说明里，其余收进详情页。不要让手机上出现横向滚动的宽表。

## Web

用真正的 `<table>`、`<thead>`、`<th scope="col">`；可以排序的表头里放 `<button>`，当前排序列加 `aria-sort="ascending"` 或 `descending`。选中行的复选框要有名称（「选择 周报草稿.md」）。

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

Mac 和 iPad 用 `Table(rows, selection: $selection, sortOrder: $sortOrder)`，列用 `TableColumn("名称", value: \.name)`；数字列的内容加 `.monospacedDigit()` 并右对齐。iPhone 上 `Table` 会自动退化成单列，只显示第一列，所以手机上直接用 `List`，把次要字段放进说明行。

## 不要

- 给表格加外框、底色、斑马纹或粗的表头底色。
- 一张表出现两行表头：每组前面重复列名，或者表格上方再放一排和表头一样的标题。
- 数字左对齐；单位重复写在每个单元格里；一列里混放多种数据。
- 让整个页面横向滚动；手机上塞一张宽表。
- 翻页时整张表闪白；空表只留一片空白。
- 能点开的行只有名字能点，或者名字带下划线。
- 一格长字不截断，盖住旁边的列或把整张表撑宽。
- 行尾放悬停才出现的文字按钮，或者三个以上的图标按钮，让表格右边空出一大块；悬停时把操作盖在最后一列的值上。

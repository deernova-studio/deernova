# 列表与设置页

两种列表：**分组列表**用于设置页、详情页和各种表单，一组组白色的列表浮在 `canvas` 上；**平铺列表**用于列表页、任务、通知这类一条条点开的内容，直接排在内容区上，见本页的[平铺列表](#平铺列表)。

**需要提供**：分组，每个分组可以有页头和页脚说明；每一行提供标题，以及可选的图标、右侧的值、开关或箭头，点击后跳转或执行动作。

## 尺寸

<!-- tokens:list -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `row-icon-size` | 20 | 28 | 24 | 列表行左侧图标底的边长。 |
| `switch-width` | 36 | 51 | 44 | 开关宽度。 |
| `switch-height` | 20 | 31 | 24 | 开关高度；圆钮直径 = 高度 − 4。 |
<!-- /tokens -->

行高、行内边距沿用[侧边栏](sidebar.md)的 `row-height`、`row-padding-x`；分组圆角沿用[卡片](card.md)的 `card-radius`。

- 页面底色 `canvas`，分组底色 `surface-raised`，分组之间 `gap-group`。
- 每行最小高度 `row-height`，文字 `type-body`、`ink`；右侧的值用 `ink-secondary`、等宽数字，箭头用 `ink-tertiary`。值放不下时截断加省略号，最多占行宽的 60%，名字不被挤成一字一行。
- 图标放在边长 `row-icon-size` 的方块里，`accent-soft` 底、`ink` 图标、`radius-sm`。整个列表统一用灰色，不要每行一个颜色。
- 分隔线 `stroke-line`、`line` 色，从文字起点开始。
- 页头 `footnote` 字号、`ink-secondary`；页脚 `footnote` 字号、`ink-tertiary`，写清楚这个设置会带来什么后果。
- 开关打开时是墨色轨道（`accent`），圆钮换成 `on-accent`：浅色主题黑底白钮，深色主题浅底黑钮，两套主题都看得清。开关是页面里最常出现的控件，用彩色会让它比内容更抢眼。原生应用用系统开关，圆钮固定是白色，轨道沿用 `success`。
- **跳转行**：点了进下一页的行，整行是一个 `a`，右边是值和箭头。悬停整行铺 `fill-hover`，按下 `fill-selected`，它上下两条分隔线让开；文字不加下划线。开关行、单选行整行是 `label`，点哪里都能切换，不铺悬停底。
- **设置行**：一行一项，左边是名字和一句说明（[`dn-item-text`](../foundations/layout.md)），右边是控件（开关、下拉、分段、按钮），放在 `dn-list-control` 里。控件按自己的宽度靠右，不拉伸，最宽 300px。下拉在行里和 `is-inline` 输入框一样：平时是靠右的值加一个向下的箭头，没有框，悬停出 `fill-hover` 底，点开时 `fill-selected`；宽度跟着当前值。控件上下各留 `space-2`，有底色的控件放进来时行跟着长高（小按钮的行 44，默认高度的控件 48），不顶着行的上下边。说明只写后果或当前来源，不复述名字。
- **能写成文字的值**：名字、邮箱、地址这类，在行尾显示成靠右的值，用 `is-inline` 的输入框在原位改（见[文本框](text-field.md)），不放常驻的输入框；要常驻输入框时改用[表单](form.md)。
- **整行动作**：「退出登录」「删除账户」这类，整行是一个 `button.dn-list-row.is-action`，文字靠左，危险的加 `is-danger` 用 `danger` 色；单独成一组放在最后，后果写在组的页脚。不要写成「退出登录」加一个「退出」按钮。
- **选一个**：从几项里选一个、选完立即生效（语言、外观）时，用对勾行：每行是 `role="option"` 的 `dn-list-row is-option`，当前值行尾打对勾（`dn-list-check`）。选项需要说明时用下面的单选行。
- **恢复继承**：值来自团队或上一级默认、又被单独改过时，名字后面一个恢复按钮（`dn-list-reset`），说明写「单独设置，默认是“低”」；跟随默认时说明写「默认」，没有恢复按钮。
- **单选行**：一组互斥的选项排成一组列表（`div.dn-list` 加 `role="radiogroup"`，每行是一个 `label.dn-list-row`），每行左边是单选圆：一行字时和文字居中，有说明时对齐第一行；不把单选组散着铺在页面上。
- **子项**：一行下面附属的几项（一个连接里的几个操作），缩进到主行文字的起点，分隔线也从那里开始。
- 一组里的前导统一：都是小图标，或者都是同一档的头像或标记（档位见[头像与标记](avatar.md)：只有一行字的行用默认档，带说明的行用 `is-lg` 头像或 `dn-mark`）。
- **禁用的行**：加 `is-disabled`，行里的内容降到 `opacity-disabled`，说明里写清为什么不能改。
- **空分组**：一行 `dn-list-empty`，`ink-tertiary` 的一句话说明还没有什么、怎么会有；不放插画和按钮。加载中用[骨架](skeleton.md)行，行数和高度接近真实内容。

## 平铺列表

列表页、任务列表、最近编辑、通知这类一屏很多条、每条都能点开的列表，用平铺列表 `dn-rows`：直接排在内容区上，没有分组底色，行之间一条细线。整页怎么排见 page 的列表页。

- 一行从左到右：行首（勾选框、状态图标、文件图标、头像或标记，最多一个；头像和标记的档位见[头像与标记](avatar.md)，这里的行带两行字，用 `is-lg` 头像或 `dn-mark`）、文字（标题一行，下面最多两行灰色备注）、行尾的值（时间或金额）、行尾操作。
- **整行可点**：标题是链接，用伪元素铺满整行，点行里任何空白处都打开它。勾选框和行尾操作压在它上面，点它们不打开这一行。
- **悬停**整行铺 `fill-hover`、圆角 `row-radius`，它上下两条分隔线让开；**按下** `fill-selected`；列表加详情里**当前这一条**也是 `fill-selected`，链接上加 `aria-current="true"`。
- **对齐第一行**：勾选框、状态图标、行尾的值都和标题第一行对齐，备注变长时它们留在原地。代表整条的头像和标记例外，和整块文字垂直居中；行尾的按钮也居中。
- 行首图标 `icon-size-md`、`ink-secondary`；表示状态时由页面给颜色（等你确认 `warning`、完成 `success`），进行中用 `spinner` 加载动效。
- **完成**：勾上的那一行，标题和备注都换成 `ink-tertiary`，留在原地，不加删除线。
- 行尾的值不折行，写短格式（「周五」「11 月 20 日」），把宽度留给标题。备注里的网址、文件名在任意位置折行。
- **行尾操作**：每行最多一两个，悬停或 Tab 到这一行时才出现，触屏上常驻；它的位置一直留着，所以行尾的值不跟着跳。
- **分组**：按时间或状态分组时，组名 `footnote`、`ink-tertiary`，下面一条线；第一个组名上面不留空。空的分组写一句「没有……」，`ink-tertiary`，不删掉这个组名。

## Web

什么时候用开关、复选框还是单选，见[选择控件](choice.md)。开关用原生的 `<input type="checkbox" role="switch">`，保留键盘和读屏支持。

```css
.dn-list-section { display: grid; gap: var(--space-2); }
.dn-list-section + .dn-list-section { margin-top: var(--gap-group); }
.dn-list-header, .dn-list-footer { margin: 0; padding: 0 var(--row-padding-x); font: var(--weight-regular) var(--type-footnote-size)/var(--type-footnote-line) var(--font-sans); }
.dn-list-header { color: var(--ink-secondary); }
.dn-list-footer { color: var(--ink-tertiary); }
.dn-list { margin: 0; padding: 0; overflow: hidden; list-style: none; border-radius: var(--card-radius); background: var(--surface-raised); }
.dn-list-row {
  --separator-inset: var(--row-padding-x);
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  box-sizing: border-box;
  width: 100%;
  min-height: var(--row-height);
  margin: 0;
  padding: 0 var(--row-padding-x);
  border: 0;
  background: transparent;
  color: var(--ink);
  font: var(--type-body);
  text-align: start;
  text-decoration: none;
}
.dn-list-row.has-icon { --separator-inset: calc(var(--row-padding-x) + var(--row-icon-size) + var(--space-3)); }
/* 分隔线画在每一行的上边，从文字起点开始；行可以直接是 li，也可以是 li 里的 a、button、label。 */
.dn-list > * + .dn-list-row::before, .dn-list > * + * > .dn-list-row::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: var(--separator-inset);
  border-top: var(--stroke-line) var(--line-style-divider) var(--line);
}
/* 能点的行：跳转用 a，动作用 button。悬停铺满整行，它上下两条分隔线让开。 */
:is(a, button, label).dn-list-row, .dn-list-row.is-option { cursor: pointer; }
:is(a, button).dn-list-row, .dn-list-row.is-option { transition: background-color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) {
  :is(a, button).dn-list-row:hover, .dn-list-row.is-option:hover { background: var(--fill-hover); }
  :is(a, button).dn-list-row:hover::before, .dn-list-row.is-option:hover::before,
  .dn-list > :has(> :is(a, button).dn-list-row:hover) + * > .dn-list-row::before, .dn-list > .dn-list-row.is-option:hover + .dn-list-row::before { border-top-color: transparent; }
}
:is(a, button).dn-list-row:active, .dn-list-row.is-option:active { background: var(--fill-selected); }
:is(a, button).dn-list-row:active::before, .dn-list > :has(> :is(a, button).dn-list-row:active) + * > .dn-list-row::before { border-top-color: transparent; }
/* 整行就是一个动作（退出登录、删除账户）：文字靠左，危险的用 danger 色，单独成一组放在最后。 */
.dn-list-row.is-action.is-danger { color: var(--danger); }
.dn-list-icon { display: grid; place-items: center; flex: none; width: var(--row-icon-size); height: var(--row-icon-size); border-radius: var(--radius-sm); background: var(--accent-soft); color: var(--ink); }
.dn-list-icon .dn-icon { width: calc(var(--row-icon-size) * 0.6); height: calc(var(--row-icon-size) * 0.6); }
/* 行尾的值：放不下时截断，最多占 60%，给名字留出地方。 */
.dn-list-value { flex: 0 1 auto; min-width: 0; max-width: 60%; margin-left: auto; overflow: hidden; color: var(--ink-secondary); font-variant-numeric: tabular-nums; text-overflow: ellipsis; white-space: nowrap; }
.dn-list-row .dn-chevron { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-left: auto; color: var(--ink-tertiary); }
.dn-list-value + .dn-chevron { margin-left: 0; }
.dn-list-row:has(> .dn-item-text > .dn-item-detail) { padding-block: var(--space-2); }
.dn-list-row > .dn-item-text { flex: 1; min-width: 9em; }
.dn-list-row > :is(.dn-avatar, .dn-mark) { flex: none; }
.dn-list-row.has-lead { --separator-inset: calc(var(--row-padding-x) + var(--button-height-md) + var(--space-3)); }
.dn-list-row.is-sub { --separator-inset: calc(var(--row-padding-x) + var(--button-height-md) + var(--space-3)); padding-left: var(--separator-inset); }
/* 单选圆：一行时和文字居中，有说明时对齐第一行。 */
.dn-list-row:has(> .dn-item-text > .dn-item-detail) > .dn-choice-box { align-self: flex-start; margin-top: calc((var(--type-body-line) - var(--check-size)) / 2); }
/* 选一个的对勾行：当前值打对勾，其余的对勾位置留着。 */
.dn-list-check { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-left: auto; color: var(--ink); visibility: hidden; }
.dn-list-row[aria-selected="true"] > .dn-list-check { visibility: visible; }
.dn-list-row.is-disabled { cursor: default; }
.dn-list-row.is-disabled > * { opacity: var(--opacity-disabled); }
/* 行尾控件：按自己的宽度靠右，最宽 300；上下各留 space-2，有底色的控件不顶着行的上下边，行跟着长高。 */
.dn-list-control { display: flex; flex: 0 1 auto; align-items: center; justify-content: flex-end; gap: var(--space-2); min-width: 0; max-width: 300px; margin-left: auto; padding-block: var(--space-2); }
.dn-list-control > :is(.dn-select, .dn-segmented) { min-width: 0; }
/* 行里的下拉和 is-inline 输入框一样：平时是靠右的值加一个向下的箭头，没有框；悬停才出底色。箭头对齐别的行的值。 */
.dn-list-control > .dn-select { margin-inline-end: calc(-1 * var(--space-1)); }
.dn-list-control > .dn-select > button { height: max(var(--hit-min), calc(var(--row-height) - var(--space-2) * 2)); padding-inline: var(--space-1) calc(var(--space-1) + var(--icon-size-sm) + var(--space-1)); border-color: transparent; background: transparent; color: var(--ink-secondary); font: var(--type-body); text-align: end; }
.dn-list-control > .dn-select > .dn-select-chevron { right: var(--space-1); }
.dn-list-control:has(> .dn-select) { padding-block: 0; } /* 没有框，不用加高行 */
@media (hover: hover) { .dn-list-control > .dn-select > button:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-list-control > .dn-select > button[aria-expanded="true"] { background: var(--fill-selected); color: var(--ink); }
.dn-list-control > :is(.dn-switch, .dn-button, .dn-icon-button) { flex: none; margin-left: 0; }
.dn-list-reset { width: var(--button-height-sm); height: var(--button-height-sm); margin-block: calc(-1 * var(--space-1)); color: var(--ink-tertiary); vertical-align: middle; }
.dn-list-reset .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* 分组里还没有东西：一行 ink-tertiary 的说明，不放插画。 */
.dn-list-empty { display: flex; align-items: center; min-height: var(--row-height); padding: var(--space-2) var(--row-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }

.dn-switch {
  position: relative;
  flex: none;
  width: var(--switch-width);
  height: var(--switch-height);
  margin: 0 0 0 auto;
  border-radius: var(--radius-full);
  background: var(--fill-selected);
  appearance: none;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-standard);
}
.dn-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--switch-height) - 4px);
  height: calc(var(--switch-height) - 4px);
  border-radius: var(--radius-full);
  background: var(--knob);
  box-shadow: var(--shadow-control);
  transition: transform var(--duration-base) var(--ease-standard);
}
/* 开关只有 20 高，命中区用透明的 ::before 补到 hit-min；放在 label 行里时整行都能点。 */
.dn-switch::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-switch:checked { background: var(--accent); }
.dn-switch:checked::after { background: var(--on-accent); }
.dn-switch:checked::after { transform: translateX(calc(var(--switch-width) - var(--switch-height))); }
```

```html
<section class="dn-list-section">
  <h3 class="dn-list-header">同步</h3>
  <ul class="dn-list">
    <li><a class="dn-list-row has-icon" href="#"><span class="dn-list-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></span>个人资料<span class="dn-list-value">林一</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
    <li><label class="dn-list-row has-icon"><span class="dn-list-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-cloud"/></svg></span>iCloud 同步<input class="dn-switch" type="checkbox" role="switch" checked></label></li>
  </ul>
  <p class="dn-list-footer">关闭 iCloud 同步后，新笔记只保存在这台设备上。</p>
</section>
```

设置行：名字和说明在左，控件在右；单独改过的值有恢复按钮；单选行的圆对齐第一行：

```html
<section class="dn-list-section">
  <h3 class="dn-list-header">模型</h3>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">地址</span><span class="dn-item-detail">服务商文档里的 Base URL</span></span><input class="dn-input is-inline" value="https://api.deepseek.com/v1" aria-label="地址"></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">思考深度<button class="dn-icon-button dn-list-reset" type="button" aria-label="恢复成默认"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg></button></span><span class="dn-item-detail">单独设置，默认是「低」</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-list-1-options" aria-label="思考深度">中</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-list-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">低</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">中</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">高</span></div></div></span></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">连接</span><span class="dn-item-detail is-success">已连接，2 分钟前</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">测试连接</button></span></li>
  </ul>
</section>
<section class="dn-list-section">
  <h3 class="dn-list-header">整体权限</h3>
  <div class="dn-list" role="radiogroup" aria-label="整体权限">
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="list-level"></span><span class="dn-item-text"><span class="dn-item-title">每次都问</span><span class="dn-item-detail">新建、修改、发送前都先问你</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="list-level" checked></span><span class="dn-item-text"><span class="dn-item-title">只在外发前问</span><span class="dn-item-detail">发送、付费、删除前问你</span></span></label>
  </div>
</section>
<section class="dn-list-section">
  <ul class="dn-list">
    <li><button class="dn-list-row is-action" type="button">退出登录</button></li>
    <li><button class="dn-list-row is-action is-danger" type="button">删除账户…</button></li>
  </ul>
</section>
```

### 平铺列表

```css
.dn-rows { margin: 0; padding: 0; list-style: none; }
.dn-rows-group { margin: var(--space-5) 0 0; padding: 0 var(--row-padding-x) var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-rows-group:first-child { margin-top: 0; }
.dn-rows-item { position: relative; display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-2) var(--row-padding-x); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink); text-decoration: none; }
/* 悬停、按下、当前这一条：圆角底色，它自己和上一行的分隔线让开，写法同表格的行 */
@media (hover: hover) {
  .dn-rows-item:has(> a.dn-rows-text):hover { border-bottom-color: transparent; border-radius: var(--row-radius); background: var(--fill-hover); }
  .dn-rows-item:has(+ .dn-rows-item:hover > a.dn-rows-text) { border-bottom-color: transparent; }
}
.dn-rows-item:has(> a.dn-rows-text:active), .dn-rows-item:has(> [aria-current="true"]) { border-bottom-color: transparent; border-radius: var(--row-radius); background: var(--fill-selected); }
.dn-rows-item:has(+ .dn-rows-item > [aria-current="true"]) { border-bottom-color: transparent; }
.dn-rows-text { display: grid; flex: 1; min-width: 0; color: inherit; text-decoration: none; }
/* 链接铺满整行，点哪里都打开它 */
a.dn-rows-text::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
/* 行里能单独点的东西压在链接上面 */
.dn-rows-item > :is(.dn-choice-box, .dn-button, .dn-icon-button, .dn-list-control) { position: relative; z-index: 1; }
.dn-rows-title { overflow: hidden; font: var(--type-body); text-overflow: ellipsis; white-space: nowrap; }
.dn-rows-detail { display: -webkit-box; overflow: hidden; color: var(--ink-secondary); font: var(--type-footnote); overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-rows-item:has(> .dn-choice-box > input:checked) :is(.dn-rows-title, .dn-rows-detail) { color: var(--ink-tertiary); }
.dn-rows-item > :is(.dn-avatar, .dn-mark, .dn-button) { align-self: center; }
.dn-rows-item > :is(.dn-icon, dn-loader) { --loader-size: var(--icon-size-md); flex: none; width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-rows-item > .dn-button { flex: none; }
.dn-rows-meta { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-callout-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-rows-actions { flex: none; margin-block: calc((var(--type-body-line) - var(--button-height-md)) / 2); opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-rows-item:is(:hover, :focus-within) .dn-rows-actions, .dn-rows-actions[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-rows-actions { opacity: 1; } }
.dn-rows-empty { padding: var(--space-2) var(--row-padding-x); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-callout-size)/var(--type-body-line) var(--font-sans); }
```

勾选框和状态图标对齐标题第一行，头像居中；悬停时行尾出现「更多」：

```html
<ul class="dn-rows">
  <li class="dn-rows-group">本周</li>
  <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：设置页先出交互稿"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">设置页先出交互稿</span><span class="dn-rows-detail">设置页改版</span></a><span class="dn-rows-meta">周五</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
  <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：写周报" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">写周报</span><span class="dn-rows-detail">例行</span></a><span class="dn-rows-meta">周一</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
  <li class="dn-rows-group">提到你</li>
  <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">沈</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">沈遥在「发布清单」里提到你</span><span class="dn-rows-detail">灰度比例要不要从 5% 开始？@林一 你定一下。</span></a><span class="dn-rows-meta">09:15</span></li>
  <li class="dn-rows-group">进行中</li>
  <li class="dn-rows-empty">没有进行中的任务</li>
</ul>
```

## SwiftUI

```swift
Form {
    Section("账号") {
        NavigationLink { ProfileView() } label: {
            LabeledContent { Text("林一") } label: { Label("个人资料", systemImage: "person") }
        }
    }
    Section {
        Toggle(isOn: $iCloudSync) { Label("iCloud 同步", systemImage: "icloud") }
            .tint(.success)
    } header: {
        Text("同步")
    } footer: {
        Text("关闭 iCloud 同步后，新笔记只保存在这台设备上。")
    }
}
.scrollContentBackground(.hidden)
.background(.canvas)
.tint(.brandAccent)
```

Mac 上的设置窗口同样用 `Form` 加 `.formStyle(.grouped)`，系统会给出对应的 Mac 样式。

## 不要

- 每行用不同颜色的图标。
- 页脚写成一大段。
- 在列表行里放主按钮（主按钮放在页面底部）。
- 在行里放占满右半边的输入框或下拉；一组里一半是靠右的值、一半是从中间开始的框。
- 跳转行的文字带下划线；悬停底色压着分隔线。
- 平铺列表里只有标题文字能点；把行尾的值、勾选框也包进链接里。
- 平铺列表的行尾操作一直显示，或者悬停出现时把行尾的值挤开。

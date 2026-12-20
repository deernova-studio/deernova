# 文本框

单行文字输入，配标签和一句说明。

**需要提供**：名词标签、绑定文本、可选示例占位符（不重复标签）、说明文字及校验错误信息。

## 尺寸

<!-- tokens:text-field -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `field-height` | 32 | 44 | 40 | 单行输入框和下拉选择的高度。 |
| `field-padding-x` | 10 | 12 | 14 | 输入框左右内边距。 |
| `field-font-size` | 14 | 17 | 15 | 输入文字字号。触控档不小于 16，避免浏览器放大页面。 |
| `field-radius` | 6 | 8 | 8 | 输入框圆角。 |
| `field-action-size` | 20 | 32 | 28 | 输入框内部图标按钮（清除、显示密码）的可见尺寸，四周离边缘相等；命中区用 hit-min 补足。 |
<!-- /tokens -->

- 默认 `surface-sunken` 浅底加 1px（`stroke-line`）`line` 浅线，不用 `line-control`。
- 聚焦时外观不变（不换底、不加阴影、描边或焦点环），仅以闪烁光标提示。
- 出错时用 `danger-soft` 底（聚焦也保持）和 `danger` 说明文字写清改法，不靠红边。
- 标签在上方（`callout`、中粗、`ink-secondary`，间距 `space-2`）；说明在下方（`caption`、常规、`ink-tertiary`，间距 `space-1`）。
- 只读（`readonly`）：去浅底留 1px `line`，文字保持 `ink` 可选中复制，常配复制按钮。
- 禁用：整块降为 `opacity-disabled`，并在说明里写清原因。
- 触屏输入字号不小于 16px（`field-font-size`），避免聚焦放大。
- 下拉选择同高、共底共线，不用原生 `select`（见[菜单与下拉](menu.md)）。

表单分组、校验与提交见[表单](form.md)。

## 占位符

- 写具体示例或格式（「name@example.com」「2026-11-08」「搜索笔记」），不重复标签，不写「请输入……」。
- 简短短语，不加句号，超出截断（输入值同样不折行）。
- 颜色 `ink-tertiary`（在 `surface-sunken` 上不低于 4.5:1），字号、字重与基线同输入文字。
- 格式、长度、必填等硬要求放进标签或下方说明，不藏在占位符。
- 无标签搜索框须在占位符写清范围（「搜索全部笔记」）并加 `aria-label`。

## 内部布局

从左到右固定顺序，无则省略：

| 位置 | 内容 | 规格 |
| --- | --- | --- |
| 前置图标 | 搜索、链接、日历等 | `icon-size-md`，`ink-tertiary`，不可点 |
| 前缀 | 固定文字（「https://」「¥」） | `field-font-size`，`ink-tertiary` |
| 输入文字 | 输入内容或占位符 | `field-font-size`，`ink` |
| 后缀 | 单位（「px」「天」「%」） | `field-font-size`，`ink-tertiary` |
| 操作按钮 | 清除、显示密码、复制 | `field-action-size` 图标按钮，最多两个 |
| 快捷键提示 | 搜索框空着时显示「⌘K」 | `caption`，`ink-tertiary`，输入后隐藏 |

- 左右内边距 `field-padding-x`，内部间距 `gap-inline`；有操作按钮时右侧留白与按钮上下边距相等。
- 清除按钮提前占位，显隐不挤动文字宽度。
- 整块区域可点击聚焦；出错和禁用时整块（含图标与前后缀）一起变化。

## 对齐

- **垂直**：内容在 `field-height` 内居中，行高 1.2，不用上下内边距硬凑；前缀、文字、后缀同字号共基线。
- **水平**：文字左对齐；金额、数量、百分比右对齐并用等宽数字（`tabular-nums`），单位作后缀；定长验证码可居中。
- **外部**：同一表单所有输入框左边缘对齐；与按钮同排时同高（`field-height`）并按中线对齐。
- **多行文本框**：首行位置与单行一致（上内边距 = (`field-height` − 行高) ÷ 2），行高 1.5，最少 3 行、最多 8 行后内部滚动，仅支持纵向拖拽调高；字数统计放说明右侧（`caption`、`ink-tertiary`，近上限变 `warning`，超出变 `danger`）。
- **宽度**：默认占满表单栏（不超过 `form-max`），邮编、数量等短项可收窄，但不窄于占位符。
- **设置行原位编辑**（`is-inline`）：平时与同组数值一样右对齐、`ink-secondary` 无框，悬停显 `fill-hover`（高取 `hit-min` 与行内留白，左右 `space-1`），点击原位编辑。

## 浏览器自带的部分

| 东西 | 处理 |
| --- | --- |
| 搜索框（`type="search"`）右侧 ✕ | 隐藏，改用自己的清除按钮 |
| 数字框（`type="number"`）上下箭头 | 隐藏；用 `inputmode` 和前后按钮增减 |
| 日期、时间框选择器图标 | 保留，淡化至与前置图标一致 |
| 自动填充蓝/黄底 | 盖回 `surface-sunken` 底与 `ink` 字 |
| 长内容 | 未聚焦时 `text-overflow: ellipsis` |

## Web

```css
.dn-field { display: grid; gap: var(--space-2); min-width: 0; }
.dn-field > :is(.dn-field-help, .dn-field-foot) { margin-top: calc(var(--space-1) - var(--space-2)); }
.dn-field-label { color: var(--ink-secondary); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
.dn-input {
  box-sizing: border-box;
  width: 100%;
  height: var(--field-height);
  padding: 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink);
  font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans);
  text-overflow: ellipsis;
}
.dn-input::placeholder { color: var(--ink-tertiary); }
/* 聚焦不改外观，光标就是提示。 */
.dn-input:focus { outline: none; }
.dn-input[aria-invalid="true"] { background: var(--danger-soft); }
.dn-input:disabled { opacity: var(--opacity-disabled); }
/* 只读：去掉浅底，留一条线。 */
.dn-input[readonly], .dn-input-group:has(> input[readonly]) { background: transparent; }
/* 浏览器自带的部分：搜索框的 ✕ 和数字框的箭头隐藏，日期框的图标变淡，自动填充的底色盖回去。 */
:is(.dn-input, .dn-input-group > input)::-webkit-search-cancel-button, :is(.dn-input, .dn-input-group > input)::-webkit-search-decoration { appearance: none; }
:is(.dn-input, .dn-input-group > input)[type="number"] { appearance: textfield; }
:is(.dn-input, .dn-input-group > input)::-webkit-inner-spin-button, :is(.dn-input, .dn-input-group > input)::-webkit-outer-spin-button { appearance: none; margin: 0; }
:is(.dn-input, .dn-input-group > input)::-webkit-calendar-picker-indicator { opacity: 0.5; cursor: pointer; }
:is(.dn-input, .dn-input-group > input):autofill { box-shadow: inset 0 0 0 100vmax var(--surface-sunken); -webkit-text-fill-color: var(--ink); caret-color: var(--ink); }
/* Edited in place inside a setting row: reads like the other rows' values; the hover fill is hit-min tall, inside the row,
   and padded by space-1, so the text stays on the values' line. Focus changes nothing, the caret is the cue. */
.dn-input.is-inline { width: auto; min-width: 4em; max-width: 60%; height: max(var(--hit-min), calc(var(--row-height) - var(--space-2) * 2)); padding-inline: var(--space-1); margin-inline: auto calc(-1 * var(--space-1)); border-color: transparent; background: transparent; color: var(--ink-secondary); text-align: end; field-sizing: content; }
@media (hover: hover) { .dn-input.is-inline:hover { background: var(--fill-hover); } }
.dn-field-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-field-help.is-error { color: var(--danger); }
.dn-field-foot { display: flex; gap: var(--space-3); }
.dn-field-foot > .dn-field-help:first-child { flex: 1; min-width: 0; }
.dn-field-count { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-input-group {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--gap-inline);
  width: 100%;
  height: var(--field-height);
  padding: 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink-tertiary);
  cursor: text;
}
.dn-input-group:has(.dn-input-action) { padding-inline-end: calc((var(--field-height) - var(--field-action-size)) / 2); }
.dn-input-group > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans); text-overflow: ellipsis; }
.dn-input-group > input::placeholder { color: var(--ink-tertiary); }
.dn-input-group > input:focus { outline: none; box-shadow: none; }
.dn-input-group > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-input-affix { flex: none; font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans); white-space: nowrap; }
.dn-input-kbd { flex: none; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-input-group > input:not(:placeholder-shown) ~ .dn-input-kbd { display: none; }
.dn-input-action {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--field-action-size);
  height: var(--field-action-size);
  padding: 0;
  border: 0;
  border-radius: calc(var(--field-radius) - (var(--field-height) - var(--field-action-size)) / 4);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
}
.dn-input-action::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-input-action .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-input-action:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-input-action:active { background: var(--fill-selected); color: var(--ink); }
.dn-input-group > input:placeholder-shown ~ .dn-input-action.is-clear { visibility: hidden; }
.dn-input-group:has(> input[aria-invalid="true"]) { background: var(--danger-soft); }
.dn-input-group:has(> input:disabled) { opacity: var(--opacity-disabled); cursor: default; }
.dn-input-group > input.is-number, .dn-input.is-number { text-align: end; font-variant-numeric: tabular-nums; }
textarea.dn-input {
  height: auto;
  min-height: calc(var(--field-font-size) * 1.5 * 3 + var(--field-height) - var(--field-font-size) * 1.5);
  max-height: calc(var(--field-font-size) * 1.5 * 8 + var(--field-height) - var(--field-font-size) * 1.5);
  padding: calc((var(--field-height) - var(--field-font-size) * 1.5) / 2 - var(--stroke-line)) var(--field-padding-x); /* 减去边线，第一行和单行输入框对齐 */
  line-height: 1.5;
  resize: vertical;
  field-sizing: content;
}
```

```html
<div class="dn-row is-top">
  <div class="dn-field">
    <label class="dn-field-label" for="email">邮箱</label>
    <input class="dn-input" id="email" type="email" placeholder="name@example.com" aria-describedby="email-help">
    <p class="dn-field-help" id="email-help">用于接收登录验证码。</p>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="name">昵称</label>
    <input class="dn-input" id="name" value="林" aria-invalid="true" aria-describedby="name-help">
    <p class="dn-field-help is-error" id="name-help">昵称至少需要 2 个字。</p>
  </div>
</div>
```

内部槽位（前置图标、前后缀、清除、快捷键）及多行文本框与字数统计：

```html
<div class="dn-form">
  <div class="dn-input-group">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
    <input type="search" aria-label="搜索全部笔记" placeholder="搜索全部笔记">
    <span class="dn-input-kbd" aria-hidden="true">⌘K</span>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="site">网址</label>
    <div class="dn-input-group">
      <span class="dn-input-affix">https://</span>
      <input id="site" value="deernova.app/notes">
      <button class="dn-input-action is-clear" type="button" aria-label="清除"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    </div>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="budget">预算</label>
    <div class="dn-input-group">
      <span class="dn-input-affix">¥</span>
      <input id="budget" class="is-number" inputmode="decimal" value="1,280.00">
      <span class="dn-input-affix">/ 月</span>
    </div>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="bio">简介</label>
    <textarea class="dn-input" id="bio" placeholder="一句话介绍你自己" aria-describedby="bio-help bio-count"></textarea>
    <div class="dn-field-foot">
      <p class="dn-field-help" id="bio-help">会显示在共享页面上。</p>
      <span class="dn-field-count" id="bio-count">0 / 120</span>
    </div>
  </div>
</div>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: Deernova.space1) {
    Text("邮箱").font(.deernovaCallout.weight(.medium)).foregroundStyle(.inkSecondary)
    TextField("name@example.com", text: $email)
        .textFieldStyle(.roundedBorder)          // Mac；iOS 用自定义样式实现上面的规格
        .textContentType(.emailAddress)
        .keyboardType(.emailAddress)             // iOS
    Text(error ?? "用于接收登录验证码。")
        .font(.caption)
        .foregroundStyle(error == nil ? .inkTertiary : .danger)
}
```

iOS 设置页在 `Form` 里直接用 `TextField` 交由系统分组样式（见[分组列表](list.md)）。

## 不要

- 用占位符代替标签、把要求藏进占位符，或写「请输入……」。
- 用上下内边距撑高输入框、让清除按钮挤动文字宽度，或数字左对齐。
- 出错只变红边框而不给说明。
- 同张表单输入框宽窄不一（除邮编、数量等短项外均占满栏宽）。
- 让只读框看起来可编辑。
- 聚焦时换底色、加阴影、描边或焦点环。
- 把多行输入塞进单行框（多行用 `textarea`、`TextField(axis: .vertical)` 或 [Composer](composer.md)）。

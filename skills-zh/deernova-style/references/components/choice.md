# 选择控件

复选框、单选、开关和滑块用于有限选项或连续范围。

**需要提供**：选项标签（不用「是否」）、当前值、禁用原因；滑块另需范围、步长与单位。

## 先选对控件

| 情况 | 用 |
| --- | --- |
| 即时生效设置（通知、深色模式） | 开关（[分组列表](list.md)） |
| 随表单提交（同意条款、记住我） | 复选框 |
| 多选 | 一组复选框 |
| 2–5 个可见单选 | 单选组（2–4 短项用[分段控件](segmented.md)） |
| 6 个以上单选 | [下拉选择](menu.md) |
| 连续范围取值 | 滑块 + 当前值（需精确时配输入框） |

## 尺寸

<!-- tokens:choice -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `check-size` | 16 | 22 | 18 | 复选框和单选的边长。 |
| `slider-thumb-size` | 16 | 24 | 20 | 滑块圆钮的直径。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `slider-track-height` | `4px` | 滑块轨道的高度。 |
<!-- /tokens -->

- **复选框**：`check-size`、`radius-xs`；未选 `stroke-control` `line-control`（>= 3:1）+ `surface-raised`，选中 `accent` + `on-accent` 对勾，半选 `accent` + 横线。
- **单选**：`check-size` 圆形；选中 `accent` + `surface-raised` 圆点。
- **开关**：见[分组列表](list.md)（网页 `ink`/`on-accent` 开、`fill-selected` 关；原生 `success` 轨）。
- **滑块**：`slider-track-height`（`radius-full`、`accent`/`fill-selected`）、`slider-thumb-size` `surface-raised` 圆钮（`shadow-control`）、右侧等宽 `callout` 数值。

## 排列和状态

- 控件在左对齐首行中线（`space-2`，[布局与对齐](../foundations/layout.md)），整行可点（`>= hit-min`）；设置行开关靠右。
- 竖排 `space-2` 配 `callout` `weight-medium` `ink-secondary` 组标签；2–3 短项用 `is-row`（`space-6`）；说明用 `caption` `ink-tertiary` 放在标签下方。
- **悬停**：描边 `ink-secondary`，已选降为 `opacity-solid-hover`；无聚焦环（[交互状态](../foundations/states.md)）。
- **键盘/禁用/错误**：Tab 停选中项、方向键切换，空格切复选；禁用整行 `opacity-disabled`；组错用底部单行 `danger` 提示。

## Web

用原生输入配 `appearance: none`，单选组用 `<fieldset>` + `<legend>`，半选用脚本设 `indeterminate`。

```css
.dn-choice { display: flex; align-items: flex-start; gap: var(--space-2); min-height: var(--hit-min); color: var(--ink); font: var(--type-body); cursor: pointer; }
.dn-choice-box { position: relative; display: grid; place-items: center; flex: none; width: var(--check-size); height: var(--check-size); margin-top: calc((var(--type-body-line) - var(--check-size)) / 2); }
.dn-choice-box > input {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  margin: 0;
  border: var(--stroke-control) solid var(--line-control);
  border-radius: var(--radius-xs);
  background: var(--surface-raised);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), border-color var(--duration-instant) var(--ease-standard);
}
/* 不在 label 里的勾选框（平铺列表的行首、表格的选择列）：看得见的框不变，点击区域补到 hit-min */
.dn-choice-box > input::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-choice-box > input[type="radio"] { border-radius: var(--radius-full); }
/* 只有复选框有「部分选中」；一组都没选的单选在浏览器里也算 :indeterminate，不能画成选中。 */
.dn-choice-box > input:is(:checked, [type="checkbox"]:indeterminate) { border-color: var(--accent); background: var(--accent); }
.dn-choice-box > input[type="radio"]:checked { box-shadow: inset 0 0 0 calc(var(--check-size) / 4) var(--surface-raised); }
.dn-choice-box > .dn-icon { position: absolute; width: calc(var(--check-size) - 4px); height: calc(var(--check-size) - 4px); color: var(--on-accent); stroke-width: 2.4; opacity: 0; pointer-events: none; }
.dn-choice-box > input:checked + .dn-icon.is-check, .dn-choice-box > input:indeterminate + .dn-icon.is-check + .dn-icon.is-mixed { opacity: 1; }
.dn-choice-box > input:indeterminate + .dn-icon.is-check { opacity: 0; }
@media (hover: hover) {
  .dn-choice:hover .dn-choice-box > input:not(:checked, [type="checkbox"]:indeterminate) { border-color: var(--ink-secondary); }
  .dn-choice:hover .dn-choice-box > input:is(:checked, [type="checkbox"]:indeterminate) { opacity: var(--opacity-solid-hover); }
}
.dn-choice:has(input:disabled) { opacity: var(--opacity-disabled); cursor: default; }
.dn-choice-text { display: grid; gap: 2px; min-width: 0; }
.dn-choice-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-choice-group { display: grid; gap: var(--space-2); margin: 0; padding: 0; border: 0; min-width: 0; }
.dn-choice-group > legend { margin-bottom: var(--space-1); padding: 0; color: var(--ink-secondary); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
/* 2–3 个很短的选项横排；说明和错误信息仍然在下面单独一行。 */
.dn-choice-group.is-row { display: flex; flex-wrap: wrap; column-gap: var(--space-6); row-gap: var(--space-2); }
.dn-choice-group.is-row > :is(.dn-field-help, .dn-choice-help) { flex-basis: 100%; }
.dn-slider-row { display: flex; align-items: center; gap: var(--space-3); min-height: var(--hit-min); }
.dn-slider-value { flex: none; min-width: 4ch; color: var(--ink); font: var(--type-callout); font-variant-numeric: tabular-nums; text-align: end; }
.dn-slider {
  --value: 50%;
  flex: 1;
  min-width: 0;
  height: max(var(--slider-thumb-size), var(--hit-min)); /* 看得见的是细轨道和圆钮，能拖的高度不小于 hit-min */
  margin: 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}
.dn-slider::-webkit-slider-runnable-track { height: var(--slider-track-height); border-radius: var(--radius-full); background: linear-gradient(to right, var(--accent) var(--value), var(--fill-selected) var(--value)); }
.dn-slider::-moz-range-track { height: var(--slider-track-height); border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-slider::-moz-range-progress { height: var(--slider-track-height); border-radius: var(--radius-full); background: var(--accent); }
.dn-slider::-webkit-slider-thumb { appearance: none; width: var(--slider-thumb-size); height: var(--slider-thumb-size); margin-top: calc((var(--slider-track-height) - var(--slider-thumb-size)) / 2); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control), 0 0 0 var(--stroke-line) var(--line); }
.dn-slider::-moz-range-thumb { width: var(--slider-thumb-size); height: var(--slider-thumb-size); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control), 0 0 0 var(--stroke-line) var(--line); }
.dn-slider-row:has(> .dn-slider:disabled) { opacity: var(--opacity-disabled); }
.dn-slider:disabled { cursor: default; }
```

```html
<div class="dn-row is-top">
  <fieldset class="dn-choice-group">
    <legend>通知我</legend>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">任务完成时</span><span class="dn-choice-help">后台运行的任务结束后发一条通知。</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">需要我确认时</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" disabled><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">每日摘要</span><span class="dn-choice-help">升级到 Pro 后可用。</span></span></label>
  </fieldset>
  <fieldset class="dn-choice-group">
    <legend>回答长度</legend>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length"></span><span class="dn-choice-text"><span class="dn-choice-label">简短</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length" checked></span><span class="dn-choice-text"><span class="dn-choice-label">适中</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length"></span><span class="dn-choice-text"><span class="dn-choice-label">详细</span></span></label>
  </fieldset>
  <div class="dn-field">
    <label class="dn-field-label" for="temp">创造性</label>
    <div class="dn-slider-row"><input class="dn-slider" id="temp" type="range" min="0" max="100" value="50" aria-describedby="temp-value"><output class="dn-slider-value" id="temp-value" for="temp">0.5</output></div>
  </div>
</div>
```

拖动滑块时用脚本设 `--value`（`percent + '%'`）更新 WebKit 已选轨道。

## SwiftUI

原生控件配 `.tint(.brandAccent)`：`Toggle`（Mac `.checkbox`，iOS 开关）、`Picker`（Mac `.radioGroup`，iOS `.inline`）、`Slider` + `Text(value, format:)`。

## 不要

- 混用开关与复选框职责，或单选组无默认选项（需不选加「无」）。
- 仅框可点、不对齐首行、滑块不显值或用于精确输数。
- 用彩色区分选中（原生开关 `success` 除外）。

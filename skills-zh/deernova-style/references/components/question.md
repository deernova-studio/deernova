# AI 提问

AI 做到一半遇到只有用户能定的事（选方案、定范围、选账号），停下来给出一张提问卡。与[确认与审批](approval.md)共用同一种卡片：确认卡问「做不做」，提问卡问「怎么做」；回答后收起成一行留在对话里。

**需要提供**：一句问号结尾的问题、2–4 个选项（短标签 + 可选说明）、推荐选项、单选或多选；每张卡最多 4 个问题。

## 尺寸

<!-- tokens:question -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `question-option-height` | 36 | 48 | 40 | 提问卡里每个选项的最小高度（只有一行字时的高度）。 |
<!-- /tokens -->

- **卡片**：同确认卡（`surface-raised` 底、1px `line` 描边、`card-radius`、`card-padding-y` / `card-padding-x`、无阴影、同正文宽）。
- **标题行**：`icon-size-md` 问号图标、可换行的 `headline` 问题、右侧 `caption` `ink-tertiary` 状态（单题写「等待你回答」，多题写「1 / 3」）；需要时下方加 `callout` `ink-secondary` 说明。
- **选项**：竖排（距标题 `space-2`，项间 2px），最低 `question-option-height`，左右 `space-2`，`radius-sm`，整行可点（悬停 `fill-hover`，选中 `fill-selected`）。
  - 左：对齐首行的[选择控件](choice.md)单选圆或复选框。
  - 中：`body` `ink` 标签 + `caption` `ink-tertiary` 说明；推荐项排第一并跟灰底「推荐」[标签](tag.md)。
  - 右：`caption` `ink-tertiary` 数字快捷键（1、2、3…），触控隐藏。
  - 末项固定「其他」：选中后下方出现无阴影的 `surface-raised` [输入框](text-field.md)并自动聚焦。
- **按钮行**：距选项 `space-3`。左「跳过」（文字按钮），右「上一题」（次按钮，首题无）和主按钮（「下一题」或末题「提交」）。

## 交互

- **单选**：点击即选中并切下一题，末题直接提交；选「其他」后等待输入，按回车或主按钮提交。
- **多选**：可多选，点主按钮前进或提交；未选时主按钮禁用。
- **多题**：一次显示一题，原地 `duration-base` 淡入替换并平滑调高；支持「上一题」修改，末题一起提交。
- **键盘**：出现时不抢焦点；焦点在卡内时数字键选对应项（输入框有文字时失效）、方向键移动、回车确认、Esc 跳过。
- **直接打字**：也可直接在 [Composer](composer.md) 输入（占位符改为「也可以直接输入你的回答」），视同「其他」。
- **跳过与等待**：跳过后 AI 按默认继续并说明「你跳过了 X，我按 Y 处理」。运行状态行显示 `waiting` 图标和「等待你回答」，同[确认与审批](approval.md)。

## 回答之后

- 卡片收起成 `.dn-activity` 灰字行：单题写「已回答：快速修复」，多题写「已回答 3 个问题」（可展开看问答），跳过写「已跳过」。
- 展开列表里问题用 `callout` `ink-tertiary`，答案用 `body` `ink`。收起后只读，想改在 Composer 里说明。

## 怎么写问题

- 只问上下文、文件、设置里查不到的事；有公认做法直接做并说明。
- 最多 4 个问题放同一张卡。问题具体（「先快速修，还是重构同步模块？」），选项 2–12 字互不重叠、说明写后果；不把「其他」写进选项；最多一个推荐且排第一。

## Web

卡片用 `role="group"` + `aria-labelledby` 关联问题；选项用原生 `radio` 或 `checkbox`，外层 `role="radiogroup"` / `role="group"`；出现时 `aria-live="polite"` 读出而不抢焦点，输入上标 `aria-keyshortcuts`。需配合[确认与审批](approval.md)、[选择控件](choice.md)、[标签](tag.md) CSS：

```css
.dn-question .dn-approval-title { overflow: visible; white-space: normal; }
.dn-question .dn-approval-head { align-items: flex-start; }
.dn-question .dn-approval-head > .dn-icon { margin-top: calc((var(--type-headline-line) - var(--icon-size-md)) / 2); }
.dn-question .dn-approval-status { margin-top: calc((var(--type-headline-line) - var(--type-caption-size)) / 2); font-variant-numeric: tabular-nums; }
.dn-question-options { display: grid; gap: 2px; min-width: 0; margin: var(--space-2) calc(var(--space-2) * -1) 0; }
.dn-question-option {
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  min-height: var(--question-option-height);
  padding: calc((var(--question-option-height) - var(--type-body-line)) / 2) var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--ink);
  font: var(--type-body);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-question-option:hover { background: var(--fill-hover); } }
.dn-question-option:has(> .dn-choice-box > input:checked) { background: var(--fill-selected); }
.dn-question-text { display: grid; flex: 1; gap: 2px; min-width: 0; }
.dn-question-label { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.dn-question-label > .dn-tag { font-weight: var(--weight-regular); }
.dn-question-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-question-key { flex: none; min-width: 1.5ch; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; text-align: center; }
@media (pointer: coarse) { .dn-question-key { display: none; } }
.dn-question-other { margin-top: var(--space-1); background: var(--surface-raised); }
.dn-question-option:not(:has(> .dn-choice-box > input:checked)) .dn-question-other { display: none; }
.dn-activity > summary .dn-approval-done > .dn-icon { transform: none; }
.dn-question-answers { display: grid; gap: var(--space-2); margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); }
.dn-question-answers dt { color: var(--ink-tertiary); font: var(--type-callout); }
.dn-question-answers dd { margin: 0; color: var(--ink); font: var(--type-body); }
```

单选（第 1 题，共 3 题），选中「其他」：

```html
<div class="dn-stack">
  <div class="dn-approval dn-question" role="group" aria-labelledby="q1">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-question"/></svg><h3 class="dn-approval-title" id="q1">这个 bug 先快速修，还是重构整个同步模块？</h3><span class="dn-approval-status">1 / 3</span></div>
    <div class="dn-question-options" role="radiogroup" aria-labelledby="q1">
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="1"></span><span class="dn-question-text"><span class="dn-question-label">快速修复<span class="dn-tag">推荐</span></span><span class="dn-question-help">改动 3 个文件，今天能发版。</span></span><span class="dn-question-key" aria-hidden="true">1</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="2"></span><span class="dn-question-text"><span class="dn-question-label">重构同步模块</span><span class="dn-question-help">彻底解决重复保存，大约需要两天。</span></span><span class="dn-question-key" aria-hidden="true">2</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="3" checked></span><span class="dn-question-text"><span class="dn-question-label">其他</span><input class="dn-input dn-question-other" type="text" aria-label="其他回答" placeholder="写下你的想法" value="先快速修，下周再重构"></span><span class="dn-question-key" aria-hidden="true">3</span></label>
    </div>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">跳过</button>
      <button class="dn-button is-primary" type="button">下一题</button>
    </div>
  </div>
</div>
```

多选（第 3 题）与收起态：

```html
<div class="dn-stack">
  <div class="dn-approval dn-question" role="group" aria-labelledby="q3">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-question"/></svg><h3 class="dn-approval-title" id="q3">修完以后要同步给哪些地方？</h3><span class="dn-approval-status">3 / 3</span></div>
    <p class="dn-approval-body">可以多选。</p>
    <div class="dn-question-options" role="group" aria-labelledby="q3">
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="1" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">更新日志</span></span><span class="dn-question-key" aria-hidden="true">1</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="2" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">本周周报</span></span><span class="dn-question-key" aria-hidden="true">2</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="3"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">团队群通知</span><span class="dn-question-help">发到「客户端」群，会 @ 值班的人。</span></span><span class="dn-question-key" aria-hidden="true">3</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="4"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">其他</span><input class="dn-input dn-question-other" type="text" aria-label="其他回答" placeholder="写下你的想法"></span><span class="dn-question-key" aria-hidden="true">4</span></label>
    </div>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">跳过</button>
      <button class="dn-button" type="button">上一题</button>
      <button class="dn-button is-primary" type="button">提交</button>
    </div>
  </div>
  <details class="dn-activity">
    <summary><span class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>已回答 3 个问题</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <dl class="dn-question-answers">
      <div><dt>这个 bug 先快速修，还是重构整个同步模块？</dt><dd>先快速修，下周再重构</dd></div>
      <div><dt>修复要不要带上离线提示？</dt><dd>要</dd></div>
      <div><dt>修完以后要同步给哪些地方？</dt><dd>更新日志、本周周报</dd></div>
    </dl>
  </details>
</div>
```

真实页面由脚本处理切题、数字快捷键与「其他」聚焦；收起行用[步骤行](step-row.md)的 `.dn-activity`。

## SwiftUI

带描边的 `VStack` 内用 `ForEach` 渲染选项 `Button`（`HStack` 配 `largecircle.fill.circle`/`circle` 或 `checkmark.square.fill`/`square`、`VStack(alignment: .leading)` 标签说明、`.frame(minHeight: Deernova.questionOptionHeight)`、选中 `.background(.fillSelected, in: .rect(cornerRadius: Deernova.radiusSm))`）。数字快捷键用 `.keyboardShortcut(KeyEquivalent(Character("\(index + 1)")), modifiers: [])`；「其他」下用 `@FocusState` 聚焦 `TextField`；多题用当前题号切换加 `.transition(.opacity)`。

## 不要

- 问能自己查到的事、把一件事拆成多张卡，或一卡超过 4 题。
- 写「你想怎么做？」、选项重叠，或手动把「其他」写进选项。
- 多个选项标推荐，或推荐项不排第一。
- 多题同时铺开，或单选还需要再点确定。
- 卡片出现时抢走 Composer 焦点。
- 回答后一直展开或整张删掉；给选项或推荐标签上彩色。

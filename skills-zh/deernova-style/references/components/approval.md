# 确认与审批

AI 暂停等用户拍板时在对话里出确认卡。三种模式共用：**权限请求**、**计划审批**、**变更确认**。决定后收起成一行留在对话里。

**需要提供**：动作（动词加对象）、内容（命令、文件、网址、计划或改动）、影响、可选「总是允许」范围，以及结果摘要。

## 尺寸

<!-- tokens:approval -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `diff-line-height` | 20 | 22 | 22 | 变更对比里每一行的高度。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `diff-gutter-width` | `40px` | 变更对比左侧行号栏的宽度。 |
| `approval-code-max-height` | `160px` | 确认卡里命令、参数块的最大高度，超出时内部滚动。 |
<!-- /tokens -->

- 卡片：`surface-raised`、`stroke-line` `line` 描边、`card-radius`、`card-padding-y` × `card-padding-x`，无阴影，宽 `<= content-max`。
- 标题行：`icon-size-md` 图标（`ink`）、`headline` 动作标题、右侧 `caption`「等待你确认」（`ink-tertiary`）。
- 内容：距标题 `space-1` 放 `callout` `ink-secondary` 说明；命令放 `surface-sunken` `radius-sm` 等宽块（高限 `approval-code-max-height`），计划用编号列表，变更用文件列表。
- 按钮行：距内容 `space-3`，默认[按钮](button.md)尺寸；左「拒绝」（文字按钮），右「总是允许」+ `ink-secondary` 范围、最右「允许一次」（主按钮）。

## 权限请求

- 写清动作、对象与位置；命令原样展示。
- 「总是允许」仅用于可重复操作并写清范围（会话、项目、命令），可在设置收回。
- **危险操作**（删除、强制推送、付款、外发、离开工作目录）：`danger` 图标与警示语、`is-primary is-danger` 主按钮、不提供「总是允许」。
- 拒绝后 AI 换做法或停下；在 Composer 发新指示也算拒绝并改向。

## 计划审批

- 标题「计划」，编号步骤以动词开头（同[任务清单](task-list.md)），批准后原地转为任务清单；超 5 步折叠为「还有 4 步」。
- 按钮：左「修改」（载入 Composer），右「开始执行」（主按钮）。

## 变更确认

- 标题写改动数，右侧等宽 `+42`（`success`）`−8`（`danger`）。
- 文件行高 `button-height-md`：图标、省略中间目录的等宽路径、行数、箭头；标注「新建」「删除」。
- 展开对比：`diff-gutter-width` 行号栏、`diff-line-height` 行；`+` 配 `success-soft`，`−` 配 `danger-soft`，折叠长段未改（「展开 24 行未修改」）。颜色必配 `+`/`−`。
- 按钮随状态用「拒绝 / 应用」或「撤销 / 保留」，支持单文件处理。

## 决定之后

- 用 `duration-base` 高度收起为可展开的[执行步骤](step-row.md)摘要行（`ink-secondary`），不删除卡片。超时或停止收起为「未处理，运行已停止」（`ink-tertiary`）。

## 等待中的行为

- 对话末尾同时仅显一张待确认卡；排队时右侧写「还有 2 项」。
- 仅停在底部时自动滚入；上翻时「回到底部」显「1 项等待确认」。
- 状态行切「等待你确认」配 `waiting` 图标；停止按钮直接拒绝全部并停止。
- 离开会话时侧栏显 `ink` 圆点并按权限发系统通知。
- 键盘：Tab 遍历（主按钮最后）；空 Composer 时 ⌘-Return 触发主按钮，Esc 拒绝（先关浮层，见 [Composer 的 Esc 顺序](composer.md#键盘和输入法)）。不用倒计时。

## Web

`role="group"` + `aria-labelledby` 指向标题；`aria-live="assertive"` 播报出现，不抢焦点。

```css
.dn-approval {
  box-sizing: border-box;
  display: grid;
  gap: var(--space-1);
  width: 100%;
  min-width: 0;
  max-width: var(--content-max);
  padding: var(--card-padding-y) var(--card-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  background: var(--surface-raised);
  color: var(--ink);
}
.dn-approval-head { display: flex; align-items: center; gap: var(--space-2); min-width: 0; }
.dn-approval-head > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-approval-title { margin: 0; overflow: hidden; font: var(--type-headline); text-overflow: ellipsis; white-space: nowrap; }
.dn-approval-status { flex: none; margin-left: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-approval-body { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-approval-code { margin: var(--space-2) 0 0; max-height: var(--approval-code-max-height); overflow: auto; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink); font: var(--type-code); white-space: pre-wrap; overflow-wrap: anywhere; }
.dn-approval-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-top: var(--space-3); }
.dn-approval-actions > :first-child { margin-right: auto; }
.dn-approval-scope { color: var(--ink-secondary); }
.dn-approval.is-danger .dn-approval-head > .dn-icon, .dn-approval-warning { color: var(--danger); }
.dn-approval-warning { margin: 0; font: var(--type-callout); }
.dn-approval-plan { margin: var(--space-2) 0 0; padding-left: 1.4em; color: var(--ink); font: var(--type-body); }
.dn-approval-plan li + li { margin-top: var(--space-1); }
.dn-approval-total { display: inline-flex; gap: var(--space-2); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); font-variant-numeric: tabular-nums; }
.dn-diff-add { color: var(--success); }
.dn-diff-del { color: var(--danger); }
.dn-changes { margin: var(--space-2) 0 0; padding: 0; list-style: none; }
.dn-change { display: flex; align-items: center; gap: var(--space-2); height: var(--button-height-md); padding: 0 var(--space-2); border-radius: var(--radius-sm); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); }
@media (hover: hover) { .dn-change:hover { background: var(--fill-hover); } }
.dn-change > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-change-path { min-width: 0; overflow: hidden; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); text-overflow: ellipsis; white-space: nowrap; }
.dn-change-tag { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-change .dn-approval-total { margin-left: auto; }
.dn-diff { margin: var(--space-1) 0 var(--space-2); overflow-x: auto; border-radius: var(--radius-sm); background: var(--surface-sunken); font: var(--weight-regular) var(--type-code-size)/var(--diff-line-height) var(--font-mono); }
.dn-diff-line { display: grid; grid-template-columns: var(--diff-gutter-width) 1.2em max-content; min-height: var(--diff-line-height); color: var(--ink); white-space: pre; }
.dn-diff-line > span:first-child { padding-right: var(--space-2); color: var(--ink-tertiary); text-align: right; font-variant-numeric: tabular-nums; }
.dn-diff-line.is-add { background: var(--success-soft); }
.dn-diff-line.is-del { background: var(--danger-soft); }
.dn-diff-line.is-add > span:nth-child(2) { color: var(--success); }
.dn-diff-line.is-del > span:nth-child(2) { color: var(--danger); }
.dn-diff-fold { padding: 0 var(--space-2) 0 calc(var(--diff-gutter-width) + 1.2em); color: var(--ink-tertiary); font-family: var(--font-sans); font-size: var(--type-caption-size); }
.dn-approval-done { display: flex; align-items: center; gap: var(--space-1); min-height: var(--button-height-md); color: var(--ink-secondary); font: var(--type-body); }
.dn-approval-done > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
```

权限请求与危险操作：

```html
<div class="dn-stack">
  <div class="dn-approval" role="group" aria-labelledby="ap1">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ap1">运行命令</h3><span class="dn-approval-status">等待你确认</span></div>
    <p class="dn-approval-body">在 deernova-style 目录里执行，会更新 node_modules。</p>
    <pre class="dn-approval-code">npm install @deernova/style@latest</pre>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">拒绝</button>
      <button class="dn-button" type="button">总是允许 <span class="dn-approval-scope">本项目</span></button>
      <button class="dn-button is-primary" type="button">允许一次</button>
    </div>
  </div>
  <div class="dn-approval is-danger" role="group" aria-labelledby="ap2">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg><h3 class="dn-approval-title" id="ap2">删除 12 个文件</h3><span class="dn-approval-status">等待你确认</span></div>
    <p class="dn-approval-warning">这个操作不能撤销。</p>
    <pre class="dn-approval-code">rm -rf dist/ releases/old/</pre>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">拒绝</button>
      <button class="dn-button is-primary is-danger" type="button">删除 12 个文件</button>
    </div>
  </div>
</div>
```

计划审批与收起状态：

```html
<div class="dn-stack">
  <div class="dn-approval" role="group" aria-labelledby="ap3">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg><h3 class="dn-approval-title" id="ap3">计划</h3><span class="dn-approval-status">等待你确认</span></div>
    <ol class="dn-approval-plan">
      <li>读取周报草稿和上周的周报</li>
      <li>按「进展、风险、下周计划」重新分段</li>
      <li>把结果写入 weekly.md</li>
    </ol>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">修改</button>
      <button class="dn-button is-primary" type="button">开始执行</button>
    </div>
  </div>
  <div class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>已允许运行 npm test</div>
  <div class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-skipped"/></svg>已拒绝写入 3 个文件</div>
</div>
```

变更确认与文件对比：

```html
<div class="dn-approval" role="group" aria-labelledby="ap4">
  <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg><h3 class="dn-approval-title" id="ap4">修改了 3 个文件</h3><span class="dn-approval-total"><span class="dn-diff-add">+42</span><span class="dn-diff-del">−8</span></span></div>
  <ul class="dn-changes">
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">docs/weekly.md</span><span class="dn-approval-total"><span class="dn-diff-add">+3</span><span class="dn-diff-del">−2</span></span></li>
  </ul>
  <div class="dn-diff" role="table" aria-label="docs/weekly.md 的改动">
    <div class="dn-diff-line"><span>12</span><span> </span><span>## 本周进展</span></div>
    <div class="dn-diff-line is-del"><span>13</span><span>−</span><span>- 首页改版进行中</span></div>
    <div class="dn-diff-line is-add"><span>13</span><span>+</span><span>- 首页改版定稿，下周三交给开发</span></div>
    <div class="dn-diff-line is-add"><span>14</span><span>+</span><span>- 离线重复保存的问题已修复</span></div>
    <div class="dn-diff-fold">展开 24 行未修改</div>
  </div>
  <ul class="dn-changes">
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/report/format.ts</span><span class="dn-approval-total"><span class="dn-diff-add">+31</span><span class="dn-diff-del">−6</span></span></li>
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/report/template.md</span><span class="dn-change-tag">新建</span><span class="dn-approval-total"><span class="dn-diff-add">+8</span></span></li>
  </ul>
  <div class="dn-approval-actions">
    <button class="dn-button is-plain" type="button">撤销全部</button>
    <button class="dn-button is-primary" type="button">保留全部</button>
  </div>
</div>
```

## SwiftUI

对话流内放 `VStack` 卡片（`Text(command).font(.deernovaCode).textSelection(.enabled)` 配 `surfaceSunken`），按钮用 `HStack { Button("拒绝") {}.buttonStyle(.plain); Spacer(); Button("总是允许") {}; Button("允许一次") {}.buttonStyle(.borderedProminent) }`，危险操作加 `role: .destructive`。不用系统 Alert 遮挡上下文。

## 不要

- 用弹窗打断对话、用「是否继续？」当标题或改写命令。
- 给危险操作提供「总是允许」或用倒计时催促。
- 决定后删除卡片、并排多张待确认卡，或用黄/彩色边框表示等待。

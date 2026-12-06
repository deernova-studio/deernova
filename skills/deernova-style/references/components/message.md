# 消息

对话里的一条消息。用户说的话放在比内容区亮一层的气泡里，靠右；AI 的回答直接排在内容区上，用和界面一样的无衬线正文，靠左。执行过程见 [工具调用与执行步骤](step-row.md)，任务进度见 [任务清单](task-list.md)。

**需要提供**：发送者（用户或 AI）、内容（Markdown，可以包含代码块、列表、链接、引用角标）、AI 消息的操作（复制、重新生成、反馈），生成中、已停止、失败的状态，以及有多个版本时的分支信息。一轮回答里各个块的顺序见 [AI 交互](../foundations/ai.md)。

## 尺寸

<!-- tokens:message -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `message-font-size` | 15 | 15 | 15 | 用户消息气泡的字号。AI 回答用 type-body，和界面正文一致。 |
| `message-action-size` | 24 | 32 | 28 | AI 消息下方操作按钮的可见尺寸。 |
| `cite-height` | 16 | 18 | 18 | 正文里引用角标的高度。 |
<!-- /tokens -->

- 用户消息：靠右，最大宽度 80%，`surface-raised` 底，`radius-lg`，内边距上下 `space-3`、左右 `space-4`，字号 `message-font-size`、行高同 `type-body`。
- AI 消息：靠左，不加气泡，正文用 `type-body`（桌面 15/24），栏宽不超过 `content-max`。段落之间 `space-3`；加粗用 600；列表缩进一级、项与项之间 4。代码见[代码块](code-block.md)，行内代码用等宽字加 `fill-selected` 底；链接用靛青 `link` 加一条浅下划线。
- 一轮里的块（AI 回答、工具调用行、卡片）之间统一 `space-4`。新的一轮从用户消息开始，它和上一轮之间留 `space-6`，比轮内多一档，对话长了也看得出哪些是一问一答。操作行隐藏时仍占着位置，这段间距从操作行下方算起。
- 操作按钮放在 AI 消息下方，`message-action-size` 的图标按钮，`ink-tertiary` 色；什么时候显示见下文「操作和分支」。
- 生成中：回答末尾显示「正在运行」状态（见 [思考、工具调用与执行步骤](step-row.md)），Composer 的发送按钮变成「停止」。

## 流式输出和滚动

- 正文边生成边出现，不加闪烁的光标；已经出现的文字位置不再变化。代码块一开始就按代码块排版，表格和图片先留出位置，避免整段跳动。
- 正文开始出现后，运行状态行消失；回答结束后，操作行淡入。
- **跟随滚动**：用户停在对话底部（离底部 48px 以内）时，新内容出现就跟着滚到底；用户往上翻，就停止跟随，不把他拉回去。
- **回到底部**：停止跟随后，在 Composer 正上方居中出现一个 `button-height-md` 的圆形按钮（`surface-raised` 底、`shadow-float`、向下箭头）；有待确认的事项或新回答时，按钮变成带文字的胶囊（「1 项等待确认」「新回答」）。点一下平滑滚到底，减弱动态效果时直接跳过去。

## 引用和来源

- 引用了网页或文件的句子，句末放一个编号角标：高 `cite-height`，`caption` 字号、等宽数字，`link-soft` 底、`link` 字、`radius-xs`，和正文基线对齐。
- 悬停或聚焦角标，出现[悬停卡片](tooltip.md)：来源标题、域名或文件路径、一两行摘录；点击打开来源。
- 回答末尾、操作行上方放一行来源：「来源」加编号列表，每项是图标、标题和域名（`ink-secondary`），超过 3 条时折叠成「还有 5 个来源」。不用网站的彩色图标，统一用地球或文件图标。

## 操作和分支

- AI 消息下方的操作行依次是：分支切换（有多个版本时）、复制、重新生成、赞、踩、更多（分享、朗读）。按钮是 `message-action-size` 的图标按钮，`ink-tertiary`。
- **什么时候显示操作行**：用鼠标或触控板时，每条回答都一样，平时不显示，鼠标移到这条回答上、或者用键盘 Tab 到这一行时才出现；最新一条也不例外，不要让某一条回答下面单独挂着一排按钮。触屏没有悬停，每条回答的操作行都一直显示。通用写法见 [悬停才出现的操作](tooltip.md#悬停才出现的操作)。
- **分支切换**：「‹ 2 / 3 ›」，`caption` 等宽数字，两侧是小箭头按钮；重新生成或编辑用户消息都会产生新的分支，旧的版本不删除。
- **用户消息带附件**：附件条排在气泡上方，靠右，和气泡右边缘对齐。
- **编辑用户消息**：悬停用户消息，气泡下方靠右出现编辑和复制两个图标按钮（触屏上一直显示）；点编辑后气泡原地变成一个和 Composer 一样的输入框（`surface-raised` 底、`line` 描边），占满对话栏宽度，下面靠右是「取消」和「发送」，发送后从这一条开始生成新的分支。
- **反馈**：点赞或点踩后按钮保持选中（`ink` 色）；点踩后可以在小浮层里选原因（不准确、没有回答问题、太长），也可以直接关掉，不强迫填写。提交后用轻提示「已收到反馈」。
- 复制后按钮图标短暂变成对勾，不弹轻提示。

## 停止、失败和排队

- **已停止**：保留已经生成的内容，末尾一行 `caption`、`ink-tertiary` 的「已停止」，后面紧跟一个小号文字按钮「继续生成」。它一直显示，不放进悬停才出现的操作行。
- **失败**：在回答原位显示一行：`danger` 的图标、原因（`ink`，写清楚怎么回事和已保留的内容）、「重试」小按钮。不弹窗，不清空已经生成的部分。
- **排队**：运行中发出的消息排在 Composer 正上方，每条一行：`ink-secondary` 的文字、「排队中」、删除按钮；轮到它时才进入对话。

## Web

```css
.dn-thread { display: flex; flex-direction: column; gap: var(--space-4); max-width: var(--content-max); }
/* A user message starts a new turn: turns are space-6 apart, blocks inside one turn space-4. */
.dn-thread > .dn-message-user:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-user {
  align-self: flex-end;
  max-width: 80%;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--surface-raised);
  color: var(--ink);
  font: var(--weight-regular) var(--message-font-size)/var(--type-body-line) var(--font-sans);
  overflow-wrap: anywhere; /* 网址、路径这类没有空格的长串在任意位置折行，不撑出气泡 */
}
/* 带附件或操作的用户消息：外面包一层，附件、气泡、操作都靠右 */
.dn-message-user-group { display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-1); align-self: flex-end; max-width: 80%; }
.dn-thread > .dn-message-user-group:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-user-group > .dn-message-user { max-width: 100%; }
.dn-message-files { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--space-1); }
.dn-message-user-actions { display: flex; gap: var(--gap-tight); }
.dn-message-user-actions .dn-icon-button { width: var(--message-action-size); height: var(--message-action-size); color: var(--ink-tertiary); }
.dn-message-user-actions .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) and (pointer: fine) {
  .dn-message-user-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-message-user-group:hover .dn-message-user-actions, .dn-message-user-actions:focus-within { opacity: 1; }
}
/* 编辑用户消息：气泡原地变成输入框，样子同 Composer */
.dn-message-edit { display: grid; gap: var(--space-2); padding: var(--space-2) var(--space-2) var(--space-2) var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface-raised); }
.dn-thread > .dn-message-edit:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-edit textarea { min-height: calc(var(--type-body-line) * 2); max-height: calc(var(--type-body-line) * 8); padding: var(--space-1) 0 0; border: 0; outline: none; resize: none; field-sizing: content; background: transparent; color: var(--ink); font: var(--weight-regular) var(--message-font-size)/var(--type-body-line) var(--font-sans); }
.dn-message-edit-actions { display: flex; justify-content: flex-end; gap: var(--gap-stack); }
.dn-message-assistant { color: var(--ink); font: var(--type-body); overflow-wrap: anywhere; }
.dn-message-assistant p:not([class]) { margin: 0 0 var(--space-3); }
.dn-message-assistant p:not([class]):last-of-type { margin-bottom: 0; }
/* Prose the model wrote has no class; component parts inside the reply (sources, follow-ups, citations) keep their own styles */
.dn-message-assistant :is(ul, ol):not([class]) { margin: 0 0 var(--space-3); padding-left: 1.4em; }
.dn-message-assistant :is(ul, ol):not([class]) > li + li { margin-top: var(--space-1); }
.dn-message-assistant strong { font-weight: var(--weight-semibold); }
.dn-message-assistant code { padding: 1px 5px; border-radius: var(--radius-xs); background: var(--fill-selected); font: 0.9em/1 var(--font-mono); }
.dn-message-assistant a:not([class]) { color: var(--link); text-decoration: underline 1px color-mix(in srgb, var(--link) 40%, transparent); text-underline-offset: 3px; }
@media (hover: hover) { .dn-message-assistant a:not([class]):hover { text-decoration-color: var(--link); } }
.dn-message-actions { display: flex; align-items: center; gap: var(--gap-tight); margin: var(--space-2) 0 0 calc(var(--space-1) * -1); }
.dn-message-actions .dn-icon-button { width: var(--message-action-size); height: var(--message-action-size); color: var(--ink-tertiary); }
.dn-message-actions .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) and (pointer: fine) {
  .dn-message-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-message-assistant:hover .dn-message-actions, .dn-message-actions:focus-within { opacity: 1; }
}
.dn-message-actions .dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-branch { display: inline-flex; align-items: center; gap: 2px; margin-right: var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-cite { position: relative; display: inline-grid; place-items: center; min-width: var(--cite-height); height: var(--cite-height); margin: 0 1px; padding: 0 3px; border-radius: var(--radius-xs); background: var(--link-soft); color: var(--link); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: proportional-nums; text-decoration: none; vertical-align: 0.1em; }
/* 看得见的角标不变，点击区域补到 hit-min */
.dn-cite::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
@media (hover: hover) { .dn-cite:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-sources { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-1) var(--space-3); margin: var(--space-3) 0 0; padding: 0; list-style: none; color: var(--ink-secondary); font: var(--type-callout); }
.dn-sources > li { display: inline-flex; align-items: center; gap: var(--gap-inline); min-width: 0; }
.dn-sources .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-sources-label { color: var(--ink-tertiary); }
.dn-message-stopped { display: flex; align-items: center; gap: var(--space-2); margin: var(--space-2) 0 0; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-message-error { display: flex; align-items: center; gap: var(--space-2); margin: var(--space-3) 0 0; color: var(--ink); font: var(--type-callout); }
.dn-message-error > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--danger); }
.dn-jump { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: var(--gap-inline); min-width: var(--button-height-md); height: var(--button-height-md); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); color: var(--ink); box-shadow: var(--shadow-float); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); cursor: pointer; }
.dn-jump .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-jump[aria-label] { width: var(--button-height-md); padding: 0; }
```

```html
<div class="dn-thread">
  <div class="dn-message-user">帮我把这份周报整理成三条要点</div>
  <div class="dn-message-assistant">
    <p>这周的进展可以归成三件事：</p>
    <ul>
      <li><strong>首页改版定稿。</strong>信息层级按「最近、收藏、全部」排列，下周三前交给开发。</li>
      <li><strong>同步问题修复。</strong>离线编辑后重复保存的问题已经解决。</li>
      <li><strong>订阅转化提升。</strong>年付转化率从 3.1% 升到 4.4%<a class="dn-cite" href="#" aria-label="来源 1">1</a>。</li>
    </ul>
    <p>需要的话，我可以按 <a href="#">周报模板</a> 再排一次，或者导出成 <code>weekly.md</code>。</p>
    <ul class="dn-sources" aria-label="来源"><li class="dn-sources-label">来源</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>1. 订阅数据周报.xlsx</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>2. 定价实验说明（notion.so）</li></ul>
    <div class="dn-message-actions">
      <span class="dn-branch"><button class="dn-icon-button" type="button" aria-label="上一个版本"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>2 / 3<button class="dn-icon-button" type="button" aria-label="下一个版本"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span>
      <button class="dn-icon-button" type="button" aria-label="复制"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="重新生成"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="有帮助" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-thumbs-up"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="没帮助" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-thumbs-down"/></svg></button>
    </div>
  </div>
  <div class="dn-message-user">第二条再写短一点</div>
  <div class="dn-message-assistant">
    <p><strong>同步问题修复。</strong>离线编辑后不再重复保存。</p>
  </div>
</div>
```

已停止、失败，以及停止跟随滚动后出现的「回到底部」：

```html
<div class="dn-thread">
  <div class="dn-message-assistant">
    <p>可以从三个方向压缩首屏的加载时间：先把图集拆小，再延迟加载</p>
    <p class="dn-message-stopped">已停止<button class="dn-button is-plain is-sm" type="button">继续生成</button></p>
  </div>
  <div class="dn-message-assistant">
    <p>正在整理第二部分的数据。</p>
    <div class="dn-message-error" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>网络中断，已生成的内容已保留。<button class="dn-button is-sm" type="button">重试</button></div>
  </div>
  <div class="dn-row">
    <button class="dn-jump" type="button" aria-label="回到底部"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button>
    <button class="dn-jump" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg>1 项等待确认</button>
  </div>
</div>
```

## SwiftUI

```swift
// 对话：一轮里的块之间 space4；用户消息开始新的一轮，和上一轮之间共 space6
LazyVStack(alignment: .leading, spacing: Deernova.space4) {
    ForEach(blocks) { block in
        BlockView(block)
            .padding(.top, block.isUser && block.id != blocks.first?.id ? Deernova.space6 - Deernova.space4 : 0)
    }
}

// 用户消息
Text(message.text)
    .font(.system(size: Deernova.messageFontSize))
    .padding(.vertical, Deernova.space3).padding(.horizontal, Deernova.space4)
    .background(.surfaceRaised, in: .rect(cornerRadius: Deernova.radiusLg))
    .frame(maxWidth: .infinity, alignment: .trailing)

// AI 消息：用 AttributedString(markdown:) 渲染，或接入 Markdown 渲染库
Text(try AttributedString(markdown: message.text))
    .font(.deernovaBody)
    .lineSpacing(6)
    .textSelection(.enabled)
    .frame(maxWidth: Deernova.contentMax, alignment: .leading)
```

## 不要

- 给 AI 回答加气泡，或者用衬线排 AI 回答。
- 用头像区分谁在说话（靠位置就够了）。
- 在正文里用彩色强调文字（强调用加粗）。
- 生成时用户往上翻，还强行把他拉回底部；失败时清空已经生成的内容，或者弹窗报错。
- 重新生成时覆盖旧的回答，不留分支；引用只写在末尾，正文里看不出哪句话来自哪里。

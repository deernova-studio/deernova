# Composer 输入区（AI 输入框）

放在对话栏底部的输入区。它承载用户正在写的内容，所以用纸面，不用玻璃。

由上到下三部分：可选的**提示条**、**输入框**（附件、文字、添加、工具、语音、发送）、**信息行**（右下：模型、思考强度、权限模式、上下文用量；需要免责提示时放同一行左端）。

**需要提供**：绑定文本、占位符、发送动作、可否发送（空或生成中禁用）。可选：附件、提示条、模型与权限选择、上下文用量。

## 尺寸

<!-- tokens:composer -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `composer-radius` | 14 | 24 | 16 | Composer 外框圆角。 |
| `composer-min-height` | 44 | 44 | 48 | 单行布局的高度：加号、输入、发送排在同一行，输入多行时向上长高。 |
| `composer-thumb-size` | 48 | 56 | 56 | 图片附件缩略图的边长。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `composer-attachment-max-width` | `240px` | 文件附件条的最大宽度，文件名放不下时中间省略。 |
<!-- /tokens -->

## 两种布局

框内只留「写」和「发」（添加、工具、文字、语音、发送）；模型、思考强度、权限统一放在框外右下方的信息行。框内所有按钮和标签均为 `button-height-md`，发送键为同尺寸圆形且固定在最右。

| 布局 | 适用场景 | 排列 |
| --- | --- | --- |
| 单行（默认） | 对话进行中 | 一行：添加、文字、语音、发送 |
| 双行（`is-stacked`） | 新对话、首页、需常驻工具 | 上：附件与文字（满宽）；下工具行：左添加、工具、已开标签，右语音、发送 |

- 顺序全应用一致：左输入（添加、工具），右输出（语音、发送），右下设置。
- 双行布局下，文字左缘对齐下方第一个图标，文字区最少 2 行高。
- 窄于 `breakpoint-sm` 改用单行；信息行只留模型和上下文用量，其余收进模型菜单。

## 外框

- `surface-raised` 底、1px（`stroke-line`）`line` 边线、`composer-radius`、`shadow-float`。双行四周内边距 `space-2`；单行高 `composer-min-height`（桌面 44），按钮垂直居中。多行向上长高，最多 8 行，超出内部滚动。
- 聚焦不改外观，不画焦点环或额外阴影。
- 宽度与对话栏一致，不超过 `content-max`；吸底时让出 `env(safe-area-inset-bottom)`。

## 文字和占位符

- `type-body` 左对齐；首行与两侧按钮中线对齐（行高 `type-body-line`，上下内边距 =（`button-height-md` − 行高）÷ 2）。
- 占位符用 `ink-tertiary`，单行截断不加句号：单行「按 ⏎ 发送，按 ⌘⏎ 加入队列稍后发送」，双行「描述你要做的事，可以拖入文件」，窄屏「发消息」。

## 附件

- 置于文字上方独立一行，`space-1` 间距；超出横向滚动（隐藏滚动条），不撑高输入框。
- **文件**：`button-height-sm` 条（`surface-sunken` 底、`radius-sm`，最宽 `composer-attachment-max-width`）：单色文件 logo（`icon-size-md`、`ink-secondary`，按扩展名选 deernova-material 的 [Logo](../../../deernova-material/references/logos.md)，未知用 `file`）、文件名（`ink`，中间省略保留扩展名）、大小/页数（`ink-tertiary`）、移除按钮。
- **图片**：`composer-thumb-size` 方形缩略图（`radius-sm`，内侧 1px `line` 边）；移除按钮浮右上角，键鼠悬停/聚焦显示，触屏常驻。
- **上传中**：logo 换进度环，说明「上传中 42%」；上传期间禁发。
- **失败**：`danger-soft` 底，`error` 图标与 `danger` 文案（「上传失败」），按钮改重试；失败附件不随消息发出。
- 超限报错放上方提示条，不弹窗。

## 添加、工具和模型

- **添加**（+）：[图标按钮](button.md)。单来源直开文件选择；多来源开[菜单](menu.md)（文件、图片、截图、连接的应用）。
- **工具**（滑块）：打开菜单开关能力（`menuitemcheckbox` 加对勾）。
- **已开启工具**：双行放工具行「工具」后，单行放信息行最左。高 `button-height-md`、`fill-selected` 底、`ink` 字、`icon-size-sm` 图标，点击关闭（`aria-pressed="true"`）。填色标签前后隔 `gap-stack`（见[顶栏](toolbar.md)），最多显 3 个，其余收为「+2」。
- **模型**：右下信息行文字按钮（`ink-secondary`，悬停 `fill-hover`，带向下箭头），展开含思考强度的分组菜单。

## 发送、停止和语音

- `button-height-md` 圆形（`accent` 底、`on-accent` 箭头）。
- **状态**：空或上传中禁用（`fill-selected` 底、`ink-tertiary` 箭头，不隐藏）；生成中变实心停止方块（`aria-label="停止生成"`）。尺寸与位置始终不变。
- **语音**：在发送左边。录音时文字区换为一行状态（`danger` 圆点、「录音中」和等宽计时），右侧取消（×）与完成（✓ 占发送位）；完成后转文字填入输入框，不直接发送。

## 键盘和输入法

- 输入 `@`、`/`、`#` 弹建议浮层，选中转行内标签，见[提及与命令](mention.md)。
- 实体键盘：Return 发送、Shift-Return 换行、生成中 ⌘-Return 入队。触屏键盘：Return 换行，仅按钮发送。
- **Esc**：聚焦时按顺序只执行第一项，且不清空输入：
  1. 关闭打开的浮层（`@`/`/` 或菜单）；
  2. 输入框为空时拒绝待确认卡片（[权限确认](approval.md)）；
  3. 停止正在进行的生成。
- **输入法**：选词时忽略 Return（检查 `event.isComposing` 或 `keyCode === 229`）。
- 发送后焦点留框内并清空；发送失败还原全部内容。

## 拖放和粘贴

- 拖入文件时叠一层 `fill-selected`，占位符变「松开以添加文件」。
- 粘贴图片转缩略图；粘贴超长文本（如超 2000 字）转为「粘贴的文本」`txt` 附件条，不撑满输入框。

## 提示条和信息行

- **提示条**：同输入框宽，`surface-raised` 底、`banner-radius`、`composer-min-height`（折行上下留 `space-2`），与输入框隔 `space-2`。左图标配话（次要字 `ink-secondary`），右关闭按钮。
- **排队消息**（见[消息](message.md)）：`dn-queue-item` 行（`surface-raised`，2px 间距）叠在输入框正上方，截断文本配「排队中」和删除按钮。
- **信息行**：在框下 `space-2` 靠右（`callout`，按钮间距 `space-1`），放模型（含思考强度）、权限模式、上下文用量圆环（悬停显数字）；无权限设置时不放权限项。
- **免责提示**：放信息行最左端（内缩 `space-2`，`caption`、`ink-tertiary`，不可点）；单行有工具标签或放不下时折到下方单独一行靠左。全界面只出现这一次。

## 无障碍

- 文字区设 `aria-label="消息"`；图标按钮均需标签；添加/工具/模型加 `aria-haspopup="menu"`，工具标签用 `aria-pressed`。
- 附件行用 `role="list"`，移除按钮含文件名（「移除 周报草稿.md」），进度和失败用 `aria-live="polite"`。

## Web

```css
.dn-composer-stack { display: grid; gap: var(--space-2); width: 100%; max-width: var(--content-max); }
.dn-composer-notice {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--composer-min-height);
  padding: var(--space-2) var(--space-1) var(--space-2) var(--space-3); /* 一句话折成两行时，上下也留出空 */
  border-radius: var(--banner-radius);
  background: var(--surface-raised);
  color: var(--ink);
  font: var(--type-callout);
}
.dn-composer-notice > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-secondary); }
.dn-composer-notice .dn-muted { color: var(--ink-secondary); }
.dn-composer-notice > .dn-icon { flex: none; }
.dn-composer-notice .dn-icon-button { flex: none; margin-block: calc(var(--space-2) * -1); margin-left: auto; }
/* 排队中的消息：在 Composer 正上方，一条一行 */
.dn-queue { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.dn-queue-item { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); padding: 0 var(--space-1) 0 var(--space-3); border-radius: var(--banner-radius); background: var(--surface-raised); color: var(--ink-secondary); font: var(--type-callout); }
.dn-queue-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-queue-state { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-queue-item > .dn-icon-button { flex: none; }
.dn-composer {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-1);
  min-width: 0;
  min-height: var(--composer-min-height);
  padding: calc((var(--composer-min-height) - var(--button-height-md)) / 2 - var(--stroke-line)) var(--space-2); /* 减去边线，单行仍是 composer-min-height */
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--composer-radius);
  background: var(--surface-raised);
  box-shadow: var(--shadow-float);
}
.dn-composer textarea {
  flex: 1;
  min-width: 0;
  min-height: var(--button-height-md);
  max-height: calc(var(--type-body-line) * 8 + 4px);
  padding: calc((var(--button-height-md) - var(--type-body-line)) / 2) var(--space-1);
  border: 0;
  outline: none;
  resize: none;
  field-sizing: content;
  background: transparent;
  color: var(--ink);
  font: var(--type-body);
}
.dn-composer textarea::placeholder { color: var(--ink-tertiary); }
.dn-composer textarea:focus { outline: none; box-shadow: none; }
.dn-composer-attachments { display: flex; align-items: center; flex-basis: 100%; gap: var(--space-1); padding: 0 0 var(--space-1); overflow-x: auto; scrollbar-width: none; }
.dn-composer-attachments::-webkit-scrollbar { display: none; }
.dn-attachment {
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--button-height-sm);
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
}
.dn-attachment { flex: none; max-width: var(--composer-attachment-max-width); padding-inline-end: 2px; }
/* 文件类型 logo、进度环和失败图标占同一个位置，一样大。 */
.dn-attachment > :is(.dn-icon, .dn-context-ring, .dn-logo) { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
/* 单色 logo 用遮罩跟随文字颜色；--logo 指向 @deernova/material/logos/file/<id>.svg 在项目里的地址。 */
.dn-attachment > .dn-logo { background: currentColor; mask: var(--logo, none) center / contain no-repeat; }
.dn-attachment-name { min-width: 0; overflow: hidden; color: var(--ink); text-overflow: ellipsis; white-space: nowrap; }
.dn-attachment-ext { flex: none; margin-inline-start: calc(var(--gap-inline) * -1); color: var(--ink); }
.dn-attachment-meta { flex: none; color: var(--ink-tertiary); white-space: nowrap; }
.dn-attachment.is-error { background: var(--danger-soft); }
.dn-attachment.is-error > .dn-icon, .dn-attachment.is-error .dn-attachment-meta { color: var(--danger); }
.dn-attachment-remove {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  padding: 0;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
}
.dn-attachment-remove::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-attachment-remove .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-attachment-remove:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-attachment-thumb { position: relative; display: grid; place-items: center; flex: none; width: var(--composer-thumb-size); height: var(--composer-thumb-size); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink-tertiary); outline: var(--stroke-line) solid var(--line); outline-offset: calc(var(--stroke-line) * -1); }
.dn-attachment-thumb img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.dn-attachment-thumb > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-attachment-thumb .dn-attachment-remove { position: absolute; top: 2px; right: 2px; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control); }
@media (hover: hover) and (pointer: fine) {
  .dn-attachment-thumb .dn-attachment-remove { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-attachment-thumb:is(:hover, :focus-within) .dn-attachment-remove { opacity: 1; }
}
.dn-send {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--button-height-md);
  height: var(--button-height-md);
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  isolation: isolate;
  background: none;
  color: var(--on-accent);
  cursor: pointer;
}
/* 底色画在 ::after 上，按下时只缩它，箭头不动；写法同按钮 */
.dn-send::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background-color: var(--accent); transition: transform var(--duration-release) var(--ease-release); }
@media (prefers-reduced-motion: no-preference) {
  .dn-send:active:not(:disabled)::after { transform: scale(var(--press-scale)); transition: transform var(--duration-press) var(--ease-standard); }
}
.dn-send .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); stroke-width: 2.2; }
.dn-send:disabled { color: var(--ink-tertiary); cursor: default; }
.dn-send:disabled::after { background-color: var(--fill-selected); }
.dn-send.is-stop .dn-icon { fill: currentColor; stroke: none; }
.dn-send::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--hit-min));
  height: max(100%, var(--hit-min));
  transform: translate(-50%, -50%);
}
.dn-composer-meta { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: var(--space-1); }
/* 有免责提示时：同一行放得下就左右排开，放不下（或信息行左端有工具标签）时免责提示换到下一行 */
.dn-composer-footer { display: flex; flex-wrap: wrap-reverse; align-items: center; gap: var(--space-1) var(--space-3); }
.dn-composer-footer > .dn-composer-meta { margin-left: auto; }
.dn-composer-footer > .dn-composer-meta:has(.dn-tool-chip) { flex-basis: 100%; }
.dn-composer-disclaimer { margin: 0; padding: 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-meta-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--button-height-sm);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius-sm);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  cursor: pointer;
}
@media (hover: hover) { .dn-meta-button:hover { background: var(--fill-hover); } }
.dn-meta-button:active { background: var(--fill-selected); }
.dn-meta-button b { color: var(--ink); font-weight: var(--weight-regular); }
.dn-meta-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); margin-inline-start: -2px; color: var(--ink-tertiary); }
.dn-meta-button[aria-expanded="true"] { background: var(--fill-selected); }
.dn-composer.is-stacked { flex-direction: column; flex-wrap: nowrap; align-items: stretch; gap: var(--space-1); padding: var(--space-2); }
.dn-composer.is-stacked .dn-composer-attachments { flex-basis: auto; }
.dn-composer.is-stacked textarea { flex: none; min-height: calc(var(--type-body-line) * 2 + var(--button-height-md) - var(--type-body-line)); padding-inline: calc((var(--button-height-md) - var(--icon-size-md)) / 2); }
.dn-composer.is-dropping { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-composer-toolbar { display: flex; align-items: center; gap: var(--space-1); min-width: 0; }
.dn-composer-end { display: flex; align-items: center; gap: var(--space-1); margin-left: auto; }
.dn-tool-chip {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: var(--gap-inline);
  height: var(--button-height-md);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius-sm);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-tool-chip { background: var(--fill-selected); color: var(--ink); }
.dn-tool-chip .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* 芯片有底色：和前面的按钮、和下一个芯片都隔 gap-stack，不跟图标按钮挤在 space-1 里 */
.dn-composer-toolbar > .dn-tool-chip { margin-inline-start: calc(var(--gap-stack) - var(--space-1)); }
@media (hover: hover) { .dn-tool-chip:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-tool-chip:active { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-recording { display: flex; flex: 1; align-items: center; gap: var(--space-2); min-width: 0; min-height: var(--button-height-md); padding: 0 var(--space-1); color: var(--ink-secondary); font: var(--type-body); font-variant-numeric: tabular-nums; }
.dn-recording-dot { flex: none; width: var(--space-2); height: var(--space-2); border-radius: var(--radius-full); background: var(--danger); }
.dn-context-ring {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  border-radius: var(--radius-full);
  background: conic-gradient(var(--ink-secondary) calc(var(--used, 0.3) * 1turn), var(--fill-selected) 0);
  -webkit-mask: radial-gradient(circle, transparent 55%, #000 57%);
  mask: radial-gradient(circle, transparent 55%, #000 57%);
}
```

```html
<div class="dn-composer-stack">
  <div class="dn-composer-notice" role="status">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg>
    <span>本周额度将提前用完 <span class="dn-muted">已使用 52%，11 月 9 日重置</span></span>
    <button class="dn-icon-button" type="button" aria-label="关闭提示"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
  </div>
  <div class="dn-composer">
    <div class="dn-composer-attachments" role="list" aria-label="附件"><span class="dn-attachment" role="listitem"><span class="dn-logo" style="--logo: url(assets/logos/file/md.svg)" aria-hidden="true"></span><span class="dn-attachment-name">周报草稿</span><span class="dn-attachment-ext">.md</span><span class="dn-attachment-meta">12 KB</span><button class="dn-attachment-remove" type="button" aria-label="移除 周报草稿.md"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span></div>
    <button class="dn-icon-button" type="button" aria-label="添加" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <textarea rows="1" aria-label="消息" placeholder="按 ⏎ 发送，按 ⌘⏎ 加入队列稍后发送"></textarea>
    <button class="dn-icon-button" type="button" aria-label="语音输入"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg></button>
    <button class="dn-send" type="button" aria-label="发送"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
  <div class="dn-composer-footer">
    <p class="dn-composer-disclaimer">AI 可能会出错，请核对重要信息</p>
    <div class="dn-composer-meta">
      <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>Opus 5.5</b>高<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>询问权限</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <span class="dn-context-ring" role="img" aria-label="上下文已用 30%"></span>
    </div>
  </div>
</div>
```

附件状态（图片、文件、上传中、失败）：

```html
<div class="dn-composer-stack">
  <div class="dn-composer is-stacked">
    <div class="dn-composer-attachments" role="list" aria-label="附件">
      <span class="dn-attachment-thumb" role="listitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><button class="dn-attachment-remove" type="button" aria-label="移除 截图.png"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment" role="listitem"><span class="dn-logo" style="--logo: url(assets/logos/file/pdf.svg)" aria-hidden="true"></span><span class="dn-attachment-name">第三季度经营分析报告终稿</span><span class="dn-attachment-ext">.pdf</span><span class="dn-attachment-meta">2.4 MB</span><button class="dn-attachment-remove" type="button" aria-label="移除 第三季度经营分析报告终稿.pdf"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment" role="listitem"><span class="dn-context-ring" aria-hidden="true"></span><span class="dn-attachment-name">会议录音</span><span class="dn-attachment-ext">.m4a</span><span class="dn-attachment-meta" aria-live="polite">上传中 30%</span><button class="dn-attachment-remove" type="button" aria-label="取消上传 会议录音.m4a"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment is-error" role="listitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-attachment-name">数据</span><span class="dn-attachment-ext">.xlsx</span><span class="dn-attachment-meta">上传失败</span><button class="dn-attachment-remove" type="button" aria-label="重试上传 数据.xlsx"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button></span>
    </div>
    <textarea rows="2" aria-label="消息" placeholder="描述你要做的事，可以拖入文件"></textarea>
    <div class="dn-composer-toolbar">
      <button class="dn-icon-button" type="button" aria-label="添加" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="工具" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button>
      <button class="dn-tool-chip" type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>联网搜索</button>
      <div class="dn-composer-end">
        <button class="dn-icon-button" type="button" aria-label="语音输入"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg></button>
        <button class="dn-send" type="button" aria-label="发送"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
      </div>
    </div>
  </div>
</div>
```

窄屏单行、禁用发送与录音状态：

```html
<div class="dn-composer-stack">
  <div class="dn-composer">
    <button class="dn-icon-button" type="button" aria-label="添加" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <textarea rows="1" aria-label="消息" placeholder="发消息"></textarea>
    <button class="dn-icon-button" type="button" aria-label="工具" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button>
    <button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
  <div class="dn-composer-meta">
    <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>Opus 5.5</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
    <span class="dn-context-ring" role="img" aria-label="上下文已用 30%"></span>
  </div>
  <div class="dn-composer">
    <div class="dn-recording" role="status"><span class="dn-recording-dot" aria-hidden="true"></span>录音中 0:12</div>
    <button class="dn-icon-button" type="button" aria-label="取消录音"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    <button class="dn-send" type="button" aria-label="完成录音"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></button>
  </div>
</div>
```

## SwiftUI

```swift
VStack(alignment: .trailing, spacing: Deernova.space2) {
    HStack(alignment: .bottom, spacing: Deernova.space1) {
        Menu { addMenu } label: { Image(systemName: "plus") }
            .menuStyle(.borderlessButton)
        TextField("按 ⏎ 发送，按 ⌘⏎ 加入队列稍后发送", text: $draft, axis: .vertical)
            .lineLimit(1...8)
            .textFieldStyle(.plain)
            .font(.deernovaBody)
            .onSubmit(send)                                   // Mac：Return 发送
        Button("语音输入", systemImage: "mic") { dictate() }
            .labelStyle(.iconOnly).buttonStyle(.borderless)
        Button(action: isGenerating ? stop : send) {
            Image(systemName: isGenerating ? "stop.fill" : "arrow.up").fontWeight(.semibold)
                .frame(width: Deernova.buttonHeightMd, height: Deernova.buttonHeightMd)
        }
        .buttonStyle(.borderedProminent)
        .buttonBorderShape(.circle)
        .disabled(!isGenerating && draft.isEmpty)
    }
    .padding(.horizontal, Deernova.space2)
    .frame(minHeight: Deernova.composerMinHeight)
    .background(.surfaceRaised, in: .rect(cornerRadius: Deernova.composerRadius))
    .overlay(RoundedRectangle(cornerRadius: Deernova.composerRadius).strokeBorder(.line, lineWidth: 1))
    .shadow(color: .black.opacity(0.08), radius: 10, y: 6)

    HStack(spacing: Deernova.space2) {                        // 信息行：左边免责提示，右边设置
        Text("AI 可能会出错，请核对重要信息")
            .font(.deernovaCaption).foregroundStyle(.inkTertiary)
            .padding(.leading, Deernova.space2)
            .frame(maxWidth: .infinity, alignment: .leading)
        Menu("Opus 5.5 高") { modelMenu }
        Menu("询问权限") { permissionMenu }
        ContextRing(used: contextUsed)
    }
    .font(.deernovaCallout)
    .menuStyle(.borderlessButton)
    .foregroundStyle(.inkSecondary)
}
```

吸底用 `.safeAreaInset(edge: .bottom)`。双行布局将内层 `HStack` 改为 `VStack`：上方横向附件 `ScrollView` 配 `TextField(axis: .vertical)`（`.lineLimit(2...8)`），下方工具行放添加/工具 `Menu`、已开标签、`Spacer()`、语音与发送。文件 logo 用 Asset Catalog 模板图（`Deernova.iconSizeMd`、`.foregroundStyle(.secondary)`）。免责提示与设置用 `ViewThatFits(in: .horizontal)` 自适应折行。

## 不要

- 把 Composer 做成玻璃、加粗描边或焦点外圈。
- 将模型、权限或上下文塞进输入框，或让信息行脱离右对齐。
- 在不同页面调换添加、工具、语音、发送与信息行的顺序。
- 输入法选词按 Return 就发，或发送失败清空草稿。
- 让附件挤掉文字区，或上传中仍可发送。
- 把发送按钮放框外，或禁用时直接隐藏导致跳动。
- 提示条与输入框不同宽或离得太远。

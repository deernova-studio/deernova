# 弹窗、抽屉与 popover

弹窗用于短小、独立的任务（确认删除、编辑字段、分享），背景压暗，完成后回到原处：桌面居中，触屏从底部弹出。侧边抽屉从左右边缘滑入，窄屏时承载收起的侧边栏与侧面板。popover 附着于控件，不压暗背景。

**需要提供**：标题、一两句说明、内容（短表单或选项）、主操作与取消操作；底部弹窗需提供高度档位；危险操作写清后果。

## 先选对控件

| 情况 | 用 |
| --- | --- |
| 不需要回应的提示 | [轻提示](banner.md) |
| 需要处理但不必马上打断 | [横幅](banner.md) |
| 不可撤销操作的确认 | 确认弹窗（`is-sm`）；SwiftUI 用 `.confirmationDialog` |
| 必须马上知道的错误 | 确认弹窗；SwiftUI 用 `.alert` |
| 短小、独立的任务 | 弹窗；触屏上是底部弹窗 |
| 附着在控件上的少量说明或短表单 | popover；手机上改底部弹窗 |
| 窄屏收起的侧边栏、侧面板 | 侧边抽屉 |
| 一列命令或选项 | [菜单](menu.md) |
| 长内容、多步流程 | 推入新页面或全高视图 |

## 尺寸

<!-- tokens:sheet -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `sheet-width-sm` | 360 | 360 | 400 | 确认弹窗、只有一两句话的提示。 |
| `sheet-width-md` | 480 | 540 | 560 | 默认宽度：短表单、选择分享方式这类短任务。 |
| `sheet-width-lg` | 720 | 720 | 800 | 预览、较长的设置，或分两栏的内容。 |
| `sheet-padding` | 20 | 20 | 24 | 弹窗内边距；标题、内容和按钮区都和它对齐。 |
| `sheet-margin` | 32 | 8 | 32 | 弹窗离窗口边缘的最小距离；触屏上底部弹窗悬浮时离屏幕边缘的距离。 |
| `sheet-radius` | 12 | 24 | 16 | 弹窗和底部弹窗的圆角。 |
| `popover-padding` | 12 | 16 | 16 | popover 的内边距；圆角用 menu-radius，宽度不超过 sheet-width-sm。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `sheet-grabber-width` | `36px` | 底部弹窗顶部拖拽条的宽度。 |
| `sheet-grabber-height` | `5px` | 拖拽条的高度。 |
<!-- /tokens -->

- **弹窗**：`surface-raised` 底、`stroke-line` `line` 描边、`sheet-radius`、`shadow-float`、`scrim` 遮罩、`z-overlay`（`<dialog>` 自动顶层）。宽度三档：`sheet-width-sm`（确认）、`sheet-width-md`（默认）、`sheet-width-lg`（预览/双栏），距窗边至少 `sheet-margin`。
- **结构**：固定标题区、可滚动内容区、固定按钮区（左右 `sheet-padding`，块间 `space-4`）。内容超出时仅内容区滚动，并在标题下与按钮上各加 1px `line`。
- **popover**：同[菜单](menu.md)面板（`menu-radius`、`shadow-float`、`z-dropdown`），内边距 `popover-padding`，宽随内容但不超 `sheet-width-sm`，不压暗背景。

## 内容与按钮

- **文案**：弹窗标题用 `type-title`（衬线），popover 标题用 `headline`；说明用 `callout` `ink-secondary`。按钮动词开头（「保存」「删除」「开启」），不用「确定」。
- **桌面按钮**：靠右一排，主按钮最右，次按钮（灰底，不用文字按钮）取消在左；无关的破坏操作（如编辑弹窗里的「删除」）用 `is-apart` 靠最左。
- **触屏按钮**：大号通栏主操作在上，等大取消在下，间距 `space-1`。
- **关闭按钮**：有取消按钮时不放右上角关闭；仅无按钮的只读弹窗在标题右端放关闭图标按钮（`aria-label="关闭"`），且内容区自留底部 `sheet-padding`。
- **危险确认**：标题写成问句并点明对象（「删除“周会记录”？」），说明写不可恢复后果；主按钮用 `is-primary is-danger` 并重复动词；默认焦点放「取消」。要求输入名字确认的高危操作，焦点放输入框并在匹配前禁用提交。可撤销操作改用带「撤销」的轻提示。

## 打开与关闭

- 打开时焦点移到首个输入框（无输入框则移至主按钮；危险确认移至「取消」），锁定背景操作与滚动。
- 关闭方式：取消、Esc、提交主操作、无输入项的弹窗点遮罩关闭（有输入的弹窗点遮罩不关闭）。有未保存输入时先问「放弃修改？」（「继续编辑」/「放弃」）。关闭后焦点回到触发控件；表单弹窗回车提交（危险确认除外）。
- **动效**：居中弹窗淡入加 0.96 缩放（进入 `duration-slow` `ease-enter`，退出 `duration-base` `ease-exit`）；底部弹窗与抽屉滑入滑出用 `ease-drawer`；遮罩同步淡入淡出；popover 同菜单。减弱动态效果时仅保留淡入淡出，见[动效](../foundations/motion.md)。

## 触屏上

- 底部弹窗悬浮于底部，左、右、下各留 `sheet-margin`（加安全区），顶部放 `line-control` 拖拽条（距标题 `space-3`）。在 `pointer: coarse` 或 `data-density="touch"` 时显式加上 `is-bottom`。
- 支持中等（约半屏）和全高两档；支持下拉关闭同时保留取消按钮；键盘弹起时保证焦点输入框可见。手机不用 popover，iPad 大屏不用全屏宽底部弹窗。

## 侧边抽屉

- 从对应边缘滑入（侧边栏左侧 `sidebar-width`，侧面板右侧 `sheet-width-md`），对侧至少露出 48px 页面。
- `surface` 底、靠页面侧 1px `line`、`shadow-float`、`scrim` 遮罩，锁定页面滚动。点遮罩、Esc、关闭按钮或选中导航后关闭，焦点随抽屉进出。
- 触屏跟手拖动时加 `is-dragging` 去掉过渡，拖过 1/3 或快甩即关闭，否则用 `ease-drawer` 弹回。

## Web

弹窗用 `<dialog>` + `showModal()`（危险确认加 `role="alertdialog"`）、`aria-labelledby`、`aria-describedby`、`autofocus` 与 `<form>` 提交；点遮罩关闭在 `click` 中判断是否点在面板外。popover 用 `popover` 与 `popovertarget`。

```css
.dn-sheet {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-md));
  max-width: none;
  max-height: calc(100dvh - 2 * var(--sheet-margin));
  padding: 0;
  overflow: hidden;
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--sheet-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transition: opacity var(--duration-slow) var(--ease-enter), transform var(--duration-slow) var(--ease-enter), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete;
}
dialog.dn-sheet:not([open]) { display: none; opacity: 0; transform: scale(0.96); transition-duration: var(--duration-base); transition-timing-function: var(--ease-exit); }
.dn-sheet.is-sm { width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-sm)); }
.dn-sheet.is-lg { width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-lg)); }
.dn-sheet::backdrop { background: var(--scrim); transition: opacity var(--duration-slow) var(--ease-enter), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete; }
dialog.dn-sheet:not([open])::backdrop { opacity: 0; transition-duration: var(--duration-base); transition-timing-function: var(--ease-exit); }
@starting-style {
  .dn-sheet[open] { opacity: 0; transform: scale(0.96); }
  .dn-sheet[open]::backdrop { opacity: 0; }
}
:root:has(:is(.dn-sheet, .dn-drawer):modal) { overflow: hidden; }
.dn-drawer {
  box-sizing: border-box;
  position: fixed;
  inset: 0 auto 0 0;
  width: min(var(--sidebar-width), 100vw - var(--space-12));
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 0;
  border-right: var(--stroke-line) solid var(--line);
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transition: transform var(--duration-slow) var(--ease-drawer), opacity var(--duration-slow) var(--ease-drawer), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete;
}
.dn-drawer.is-end { inset: 0 0 0 auto; width: min(var(--sheet-width-md), 100vw - var(--space-12)); border-right: 0; border-left: var(--stroke-line) solid var(--line); }
dialog.dn-drawer:not([open]) { display: none; transform: translateX(-100%); transition-duration: var(--duration-base); }
dialog.dn-drawer.is-end:not([open]) { transform: translateX(100%); }
.dn-drawer::backdrop { background: var(--scrim); transition: opacity var(--duration-slow) var(--ease-drawer), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete; }
dialog.dn-drawer:not([open])::backdrop { opacity: 0; transition-duration: var(--duration-base); }
@starting-style {
  .dn-drawer[open] { transform: translateX(-100%); }
  .dn-drawer.is-end[open] { transform: translateX(100%); }
  .dn-drawer[open]::backdrop { opacity: 0; }
}
.dn-drawer.is-dragging { transition: none; }
.dn-sheet-grabber { flex: none; width: var(--sheet-grabber-width); height: var(--sheet-grabber-height); margin: var(--space-2) auto 0; border-radius: var(--radius-full); background: var(--line-control); }
.dn-sheet-head { flex: none; display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--sheet-padding) var(--sheet-padding) 0; }
.dn-sheet-heading { flex: 1; min-width: 0; }
.dn-sheet-title { margin: 0; font: var(--type-title); }
.dn-sheet-description { margin: var(--space-1) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-sheet-close { flex: none; margin: calc(var(--space-1) * -1) calc(var(--space-2) * -1) 0 0; }
.dn-sheet-content { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: var(--space-4) var(--sheet-padding) 0; }
/* 没有按钮区的弹窗（只读预览），最后一块自己留出底部内边距 */
.dn-sheet-head:last-child, .dn-sheet-content:last-child { padding-bottom: var(--sheet-padding); }
.dn-sheet-actions { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--gap-stack); padding: var(--space-4) var(--sheet-padding) var(--sheet-padding); }
/* 单独靠到左边的按钮：编辑弹窗里的「删除」 */
.dn-sheet-actions > .is-apart { margin-inline-end: auto; }
.dn-sheet.is-scrollable .dn-sheet-head { padding-bottom: var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-sheet.is-scrollable .dn-sheet-content { padding-bottom: var(--space-4); }
.dn-sheet.is-scrollable .dn-sheet-actions { border-top: var(--stroke-line) solid var(--line); }
.dn-popover {
  box-sizing: border-box;
  width: max-content;
  max-width: min(var(--sheet-width-sm), 100vw - 2 * var(--space-2));
  padding: var(--popover-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transform-origin: top left;
  transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), overlay var(--duration-base) allow-discrete, display var(--duration-base) allow-discrete;
}
.dn-popover[popover] { inset: auto; margin: 0; }
.dn-popover[popover]:not(:popover-open) { opacity: 0; transform: scale(0.96); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-popover:popover-open { opacity: 0; transform: scale(0.96); } }
.dn-popover-title { margin: 0 0 var(--space-1); font: var(--type-headline); }
.dn-popover-text { margin: 0 0 var(--space-3); color: var(--ink-secondary); font: var(--type-callout); }
.dn-popover-row { display: flex; gap: var(--gap-inline); }
.dn-popover-row > .dn-button { flex: none; }
/* 底部弹窗：触屏上（pointer: coarse，或页面强制了 data-density="touch"）由页面加上 is-bottom */
.dn-sheet.is-bottom { margin: auto auto calc(var(--sheet-margin) + env(safe-area-inset-bottom)); transition-timing-function: var(--ease-drawer); }
dialog.dn-sheet.is-bottom:not([open]) { opacity: 1; transform: translateY(calc(100% + var(--sheet-margin) + env(safe-area-inset-bottom))); transition-timing-function: var(--ease-drawer); }
@starting-style { .dn-sheet.is-bottom[open] { opacity: 1; transform: translateY(calc(100% + var(--sheet-margin) + env(safe-area-inset-bottom))); } }
.dn-sheet:not(.is-bottom) > .dn-sheet-grabber { display: none; }
.dn-sheet-grabber + .dn-sheet-head { padding-top: var(--space-3); }
.dn-sheet.is-bottom .dn-sheet-actions { flex-direction: column-reverse; align-items: stretch; gap: var(--space-1); }
.dn-sheet.is-bottom .dn-sheet-actions > .dn-button { width: 100%; height: var(--button-height-lg); margin: 0; }
@media (prefers-reduced-motion: reduce) {
  dialog.dn-sheet:not([open]), dialog.dn-sheet.is-bottom:not([open]), dialog.dn-drawer:not([open]) { opacity: 0; transform: none; }
  .dn-popover[popover]:not(:popover-open) { transform: none; }
  @starting-style {
    .dn-sheet[open], .dn-sheet.is-bottom[open], .dn-drawer[open] { opacity: 0; transform: none; }
    .dn-popover:popover-open { transform: none; }
  }
}
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-labelledby="rename-title" aria-describedby="rename-desc">
  <div class="dn-sheet-grabber" aria-hidden="true"></div>
  <div class="dn-sheet-head">
    <div class="dn-sheet-heading">
      <h3 class="dn-sheet-title" id="rename-title">重命名笔记</h3>
      <p class="dn-sheet-description" id="rename-desc">新名称会同步到你的所有设备。</p>
    </div>
  </div>
  <div class="dn-sheet-content">
    <div class="dn-field">
      <label class="dn-field-label" for="note-name">名称</label>
      <input class="dn-input" id="note-name" value="周会记录">
    </div>
  </div>
  <div class="dn-sheet-actions">
    <button class="dn-button" type="button">取消</button>
    <button class="dn-button is-primary" type="submit">保存</button>
  </div>
</div>
```

真实页面外层用 `<dialog class="dn-sheet">`，内容和按钮放进 `<form>`，输入框加 `autofocus` 并调用 `showModal()`；可滚动时加 `is-scrollable`，触屏打开加 `is-bottom`。

危险确认（`is-sm`，无内容区）：

```html
<div class="dn-sheet is-sm" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-desc">
  <div class="dn-sheet-grabber" aria-hidden="true"></div>
  <div class="dn-sheet-head">
    <div class="dn-sheet-heading">
      <h3 class="dn-sheet-title" id="delete-title">删除“周会记录”？</h3>
      <p class="dn-sheet-description" id="delete-desc">删除后无法恢复，共享链接也会失效。</p>
    </div>
  </div>
  <div class="dn-sheet-actions">
    <button class="dn-button" type="button">取消</button>
    <button class="dn-button is-primary is-danger" type="button">删除</button>
  </div>
</div>
```

popover 附着在打开它的按钮下方：

```html
<div class="dn-popover" role="dialog" aria-labelledby="share-title">
  <h3 class="dn-popover-title" id="share-title">共享链接</h3>
  <p class="dn-popover-text">拿到链接的人都可以查看这条笔记。</p>
  <div class="dn-popover-row">
    <input class="dn-input" value="deernova.app/n/8f3k" readonly aria-label="共享链接">
    <button class="dn-button" type="button">复制</button>
  </div>
</div>
```

真实页面用 `<div class="dn-popover" popover id="share">` 与 `popovertarget="share"`；抽屉用 `<dialog class="dn-drawer">`（侧面板加 `is-end`）调用 `showModal()`，拖动时切换 `is-dragging`。

## SwiftUI

iOS 26 中等高度弹窗系统渲染为悬浮玻璃，全高变不透明；Mac 对应窗口 sheet 与系统 Alert。保留系统样式，不用 `.presentationBackground` 覆盖。

```swift
// 短任务：iPhone 上是底部弹窗，iPad 和 Mac 上是居中的表单弹窗
.sheet(isPresented: $showRename) {
    RenameView()
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
        .presentationSizing(.form)
        .interactiveDismissDisabled(hasChanges)   // 有未保存的输入时，不能下拉关闭
}

// 危险确认：iPhone 上从底部弹出，iPad 和 Mac 上附着在按钮上
.confirmationDialog("删除“周会记录”？", isPresented: $confirmDelete, titleVisibility: .visible) {
    Button("删除", role: .destructive) { delete() }
} message: {
    Text("删除后无法恢复，共享链接也会失效。")
}

// 必须马上知道的错误
.alert("无法同步", isPresented: $syncFailed) {
    Button("重试") { sync() }
    Button("取消", role: .cancel) {}
} message: {
    Text("网络连接已断开。")
}

// 附着在控件上的小面板；iPhone 上系统会自动改成底部弹窗
.popover(isPresented: $showShare) {
    ShareLinkView()
        .padding(Deernova.popoverPadding)
}
```

仅在 iOS 整屏流程（新手引导、拍照）用 `.fullScreenCover`。

## 不要

- 弹窗叠弹窗（「放弃修改？」除外），或在弹窗里放多步流程。
- 把长文章放进玻璃弹窗、没有取消入口，或把关键信息藏在小字里。
- 按钮写「确定」「OK」，或危险确认默认聚焦危险按钮。
- 用弹窗提示「已保存」等无需回应的消息（用轻提示），或点遮罩关闭有输入的弹窗。
- 取消用文字按钮配实色主按钮。
- 手机端弹 popover，或 iPad 大屏弹撑满全屏的底部弹窗。

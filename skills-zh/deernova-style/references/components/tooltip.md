# Tooltip 与悬停浮层

指针或焦点停在控件上时浮出的简短标签，用来说明纯图标按钮名称、快捷键或被截断的全文；悬停卡片是用于预览链接或人物的大号浮层。

**需要提供**：简短名称、可选快捷键；悬停卡片需标题与一两行摘要。

## 什么时候用

| 情况 | 用 |
| --- | --- |
| 纯图标按钮名称与快捷键 | tooltip |
| 截断文字显示全文 | tooltip |
| 解释概念或操作说明 | 界面说明文字或 [popover](sheet.md) |
| 内含链接、按钮、输入框 | [popover](sheet.md) |
| 预览链接、文件或人物 | 悬停卡片 |
| 必须看到的信息（错误、限制、价格） | 直接写在界面上，不放 tooltip |

## 尺寸

<!-- tokens:tooltip -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `tooltip-height` | 24 | 28 | 28 | 单行 tooltip 的高度；折成两行时随内容长高。 |
| `tooltip-padding-x` | 8 | 10 | 10 | tooltip 左右内边距。 |
| `tooltip-font-size` | 12 | 13 | 13 | tooltip 字号。 |
| `tooltip-radius` | 6 | 8 | 8 | tooltip 圆角。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `tooltip-offset` | `8px` | tooltip 和触发它的控件之间的距离。 |
| `tooltip-max-width` | `240px` | tooltip 最大宽度，超过时折行，最多两行。 |
| `tooltip-delay` | `500ms` | 指针停留多久后显示 tooltip 和悬停卡片。SwiftUI 的 .help() 用系统的时间。（仅网页） |
| `tooltip-skip-window` | `300ms` | 一个 tooltip 刚关闭的这段时间里，移到相邻控件立即显示，不再等待。（仅网页） |
<!-- /tokens -->

- 反色小块：`accent` 底、`on-accent` 字、`tooltip-radius`、`shadow-float`、`z-tooltip`；不加箭头和描边。
- 单行高 `tooltip-height`，左右内边距 `tooltip-padding-x`，字号 `tooltip-font-size`、常规字重；超 `tooltip-max-width` 折行，最多两行（再长改用 popover）。
- 快捷键跟在名称后，间距 `space-2`，颜色为 `on-accent` 的 70%，用等宽数字。
- 文案用名词或动词短语，与无障碍名称一致，不加句号，不写「点击这里……」。
- 悬停卡片同 [popover](sheet.md) 外观（`surface-raised`、`line` 描边、`menu-radius`、`shadow-float`、`popover-padding`，宽不超过 `sheet-width-sm`）。

## 位置

- 默认在控件正下方居中、间距 `tooltip-offset`，下方不足时翻到上方（底部控件默认放上方）。
- 贴近视口边缘时向内留至少 `space-2`，不得遮住触发控件本身。

## 显示与关闭

- **指针**：停留 `tooltip-delay` 后显示；已有 tooltip 打开或关闭不到 `tooltip-skip-window` 时，移到相邻控件立即显示。
- **键盘**：`:focus-visible` 立即显示，失焦关闭。
- **关闭**：离开控件和 tooltip（留 100ms 移入缓冲）、Esc、点击或页面滚动时关闭；同时最多显示一个。
- **动效**：`duration-instant` 淡入淡出（`ease-enter` / `ease-exit`），不位移不缩放。
- **悬停卡片**：停留 `tooltip-delay` 显示，移入卡片保持打开，离开控件与卡片 300ms 后关闭；卡片仅作预览，点链接须能看到完整内容。

## 触屏上

- 触屏不显示 tooltip 和悬停卡片，也不把长按改成显示 tooltip；靠清晰图标、无障碍名称或直接带文字。
- iPad 接指针设备时，SwiftUI `.help()` 会显示系统 tooltip。

## 悬停才出现的操作

列表行、消息上的悬停操作按钮规则相同：

- 仅在 `@media (hover: hover) and (pointer: fine)` 下隐藏，触屏常驻或收进「更多」。
- `:focus-within` 时也显示，用 `opacity` 隐藏以保留 Tab 焦点且不引起布局跳动。

## Web

- tooltip 只复述 `aria-label` 与 `aria-keyshortcuts` 时加 `aria-hidden="true"`；补充全文或禁用原因等额外信息时，用 `role="tooltip"` 配 `aria-describedby`。
- 禁用按钮需显示 tooltip 时，用 `aria-disabled="true"` 代替 `disabled`。
- 不用原生 `title` 属性。
- 用脚本定位显示，需盖在弹窗之上时加 `popover="manual"`（支持时用 `popover="hint"`）；工具栏等简单场景可用 `.dn-tooltip-anchor`。

```css
.dn-tooltip {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: max-content;
  max-width: min(var(--tooltip-max-width), 100vw - 2 * var(--space-2));
  min-height: var(--tooltip-height);
  margin: 0;
  padding: var(--space-1) var(--tooltip-padding-x);
  border: 0;
  border-radius: var(--tooltip-radius);
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: var(--shadow-float);
  font: var(--weight-regular) var(--tooltip-font-size)/var(--type-caption-line) var(--font-sans);
  overflow-wrap: anywhere;
  transition: opacity var(--duration-instant) var(--ease-enter), overlay var(--duration-instant) allow-discrete, display var(--duration-instant) allow-discrete;
}
.dn-tooltip[popover] { position: fixed; inset: auto; }
.dn-tooltip[popover]:not(:popover-open) { display: none; opacity: 0; transition-timing-function: var(--ease-exit); }
@starting-style { .dn-tooltip:popover-open { opacity: 0; } }
.dn-tooltip-shortcut { margin-inline-start: var(--space-2); color: color-mix(in srgb, var(--on-accent) 70%, transparent); font-variant-numeric: tabular-nums; }
.dn-tooltip-anchor { position: relative; display: inline-flex; }
.dn-tooltip-anchor > .dn-tooltip { position: absolute; top: calc(100% + var(--tooltip-offset)); left: 50%; z-index: var(--z-tooltip); translate: -50% 0; }
```

```html
<div class="dn-row">
  <button class="dn-icon-button" type="button" aria-label="新建笔记" aria-keyshortcuts="Meta+N"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
  <span class="dn-tooltip-anchor">
    <button class="dn-icon-button" type="button" aria-label="搜索" aria-keyshortcuts="Meta+K"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
    <span class="dn-tooltip" aria-hidden="true">搜索<span class="dn-tooltip-shortcut">⌘K</span></span>
  </span>
  <button class="dn-icon-button" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button>
</div>
```

示例固定为展开态；实际页面由脚本按上述时机控制显隐。

## SwiftUI

macOS 与接指针的 iPadOS 用 `.help()` 显示系统 tooltip（iPhone 不显示）：

```swift
Button {
    search()
} label: {
    Image(systemName: "magnifyingglass")
}
.keyboardShortcut("k")
.accessibilityLabel("搜索")
.help("搜索")

// 被截断的文字：给出完整内容
Text(note.title)
    .lineLimit(1)
    .help(note.title)
```

工具栏按钮用 `Label("搜索", systemImage: "magnifyingglass")` 配 `.help()`；预览卡片用系统 `.contextMenu(menuItems:preview:)`。

## 不要

- 在 tooltip 里放必看信息、长段说明、链接或按钮。
- 给已有文字标签的按钮再加重复 tooltip（只补快捷键除外）。
- 用 `title` 属性、忽略键盘聚焦触发，或在触屏长按显示。
- 加箭头、彩色底或描边，或同时显示多个 tooltip。
- 零延迟立即弹出，或指针移到 tooltip 上就关闭。

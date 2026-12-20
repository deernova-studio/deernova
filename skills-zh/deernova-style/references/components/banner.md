# 横幅与轻提示

横幅为页内持续提示条；轻提示（Toast）为底部胶囊，用于操作确认、撤销或无原位可放的错误。选用见[反馈与通知](../foundations/feedback.md)。

**需要提供**：横幅语气（中性/`success`/`warning`/`danger`）、标题、正文、可选动作与关闭；轻提示类型（确认/带动作/错误）、一句话、可选单个动作。

## 尺寸

<!-- tokens:banner -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `toast-height` | 36 | 40 | 40 | 轻提示胶囊的高度。 |
| `banner-radius` | 10 | 12 | 12 | 横幅和贴在输入区上方的提示条的圆角。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `toast-max-width` | `420px` | 轻提示的最大宽度，文字超出时截断。 |
<!-- /tokens -->

## 横幅

- 中性：`surface-raised`、`line` 描边、`ink-secondary` 图标；有语气：`-soft` 底、无描边、语气图标。文字用 `ink` 与 `ink-secondary`。
- `banner-radius`、`space-2` × `space-3`、`icon-size-md`（[图标](../foundations/iconography.md)），`type-body` 半粗标题、`callout` 正文，右侧 <= 1 个小号次按钮 + 可选关闭按钮。
- 置于受影响内容上方（页顶或紧贴 [Composer](composer.md) 同宽），状态解除收起，用户关闭后不再复现。

## 轻提示

- **样式**：`toast-height` 胶囊、`radius-full`、宽限 `toast-max-width`（截断）。Web 用 `surface-raised` + 1px `line` + `shadow-float`（**不用玻璃**）；SwiftUI 用 `glassEffect`。`icon-size-md` 图标（`success`/`danger`/`ink-secondary`），`body` 中粗 `ink`（<= 20 字）。
- **三种**：**确认**（2 秒，无按钮）；**带动作**（6 秒，悬停/聚焦暂停，最多 1 个半粗 `ink` 按钮如「撤销」）；**错误**（**不自动消失**，可配「重试」+ 关闭，仅用于无原位错误）。
- **位置**：Web 内容区底居中距底 `space-5`（Composer 上方 `space-3`）；iOS 底部栏上方；官网视口底部。
- **一次一个**：新提示即刻替换旧提示（批量合并为一条），同文案重置计时。
- **撤销**：立即生效，撤销恢复并确认；显示期 ⌘Z / Ctrl+Z 触发撤销。
- **动效与读屏**：淡入上移 8px（`duration-base`）、淡出（`duration-instant`，[动效](../foundations/motion.md)）。`role="status"` / `role="alert"`，不抢焦点，动作须在别处可触发。

## Web

```css
.dn-banner {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--banner-radius);
  background: var(--surface-raised);
}
.dn-banner > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-banner-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.dn-banner-title { margin: 0; color: var(--ink); font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-banner-body { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-banner .dn-button { align-self: center; }
.dn-banner .dn-icon-button { align-self: center; width: var(--button-height-sm); height: var(--button-height-sm); margin-right: calc(var(--space-1) * -1); }
.dn-banner > dn-loader { margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-banner.is-success { border-color: transparent; background: var(--success-soft); }
.dn-banner.is-success > .dn-icon { color: var(--success); }
.dn-banner.is-warning { border-color: transparent; background: var(--warning-soft); }
.dn-banner.is-warning > .dn-icon { color: var(--warning); }
.dn-banner.is-danger { border-color: transparent; background: var(--danger-soft); }
.dn-banner.is-danger > .dn-icon { color: var(--danger); }

.dn-toast {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-width: min(var(--toast-max-width), 100vw - 2 * var(--space-4));
  height: var(--toast-height);
  padding: 0 var(--space-4) 0 var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--radius-full);
  background: var(--surface-raised);
  box-shadow: var(--shadow-float);
  color: var(--ink);
  font: var(--weight-medium) var(--type-body-size)/1 var(--font-sans);
}
.dn-toast { transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), display var(--duration-base) allow-discrete; }
.dn-toast[hidden] { display: none; opacity: 0; transform: translateY(8px); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-toast:not([hidden]) { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) {
  .dn-toast[hidden] { transform: none; }
  @starting-style { .dn-toast:not([hidden]) { transform: none; } }
}
.dn-toast > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-toast.is-success > .dn-icon { color: var(--success); }
.dn-toast.is-danger > .dn-icon { color: var(--danger); }
.dn-toast-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-toast:has(> .dn-toast-action, > .dn-icon-button) { padding-right: var(--space-1); }
.dn-toast-action { flex: none; height: calc(var(--toast-height) - 8px); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: transparent; color: var(--ink); font: var(--weight-semibold) var(--type-body-size)/1 var(--font-sans); cursor: pointer; }
@media (hover: hover) { .dn-toast-action:hover { background: var(--fill-hover); } }
.dn-toast-action:active { background: var(--fill-selected); }
.dn-toast > .dn-icon-button { width: calc(var(--toast-height) - 8px); height: calc(var(--toast-height) - 8px); border-radius: var(--radius-full); }
.dn-toast > .dn-icon-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-toast-action + .dn-icon-button { margin-left: calc(var(--space-2) * -1); }
.dn-toast-region { position: fixed; inset: auto 0 var(--space-5); z-index: var(--z-toast); display: flex; justify-content: center; padding: 0 var(--space-4); pointer-events: none; }
.dn-toast-region > .dn-toast { pointer-events: auto; }
```

```html
<div class="dn-stack">
  <div class="dn-banner">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">新版本已就绪</p><p class="dn-banner-body">重新打开应用后生效，未保存的内容会自动保留。</p></div>
    <button class="dn-button is-sm" type="button">重新打开</button>
    <button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
  </div>
  <div class="dn-banner is-warning">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">本月 AI 次数还剩 10%</p><p class="dn-banner-body">用完后可以继续写笔记，AI 功能会在 11 月 1 日恢复。</p></div>
  </div>
  <div class="dn-banner is-danger" role="alert">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">同步失败</p><p class="dn-banner-body">网络连接已断开，恢复后会自动重试。</p></div>
    <button class="dn-button is-sm" type="button">立即重试</button>
  </div>
  <div class="dn-toast is-success" role="status"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-toast-text">已复制到剪贴板</span></div>
  <div class="dn-toast" role="status"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-toast-text">已删除 3 条笔记</span><button class="dn-toast-action" type="button" aria-keyshortcuts="Meta+Z">撤销</button></div>
  <div class="dn-toast is-danger" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-toast-text">移动失败：没有目标文件夹的权限</span><button class="dn-toast-action" type="button">重试</button><button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
</div>
```

全局状态用中性横幅配 `spinner`：

```html
<div class="dn-banner" role="status">
  <dn-loader name="spinner"></dn-loader>
  <div class="dn-banner-text"><p class="dn-banner-title">正在重新连接…</p><p class="dn-banner-body">网络已断开，修改会在恢复后同步。</p></div>
</div>
```

轻提示放进 `.dn-toast-region`，脚本控制计时、悬停暂停与替换。

## SwiftUI

```swift
HStack(alignment: .top, spacing: Deernova.space2) {
    Image(systemName: "exclamationmark.triangle.fill").foregroundStyle(.warning)
    VStack(alignment: .leading, spacing: 2) {
        Text("本月 AI 次数还剩 10%").font(.headline)
        Text("用完后可以继续写笔记，AI 功能会在 11 月 1 日恢复。")
            .font(.deernovaCallout).foregroundStyle(.inkSecondary)
    }
}
.padding(.vertical, Deernova.space2).padding(.horizontal, Deernova.space3)
.frame(maxWidth: .infinity, alignment: .leading)
.background(.warningSoft, in: .rect(cornerRadius: Deernova.bannerRadius))

// 轻提示：玻璃胶囊放在 .overlay(alignment: .bottom)
HStack(spacing: Deernova.space2) {
    Label("已删除 3 条笔记", systemImage: "trash")
    Button("撤销") { undo() }.fontWeight(.semibold)
}
.padding(.horizontal, Deernova.space4).frame(height: Deernova.toastHeight)
.glassEffect(in: .capsule)
.transition(.opacity.combined(with: .offset(y: 8)))
```

接入 `UndoManager`，支持摇一摇和 ⌘Z。

## 不要

- 同时堆多条页面横幅（全局外）或多条轻提示。
- 横幅打广告，或只写「出错了」。
- 轻提示放必办事项或两个以上按钮。
- 轻提示报原位错误、错误自动消失，或可撤销删除弹确认框。
- Web 轻提示用玻璃、模糊或黑底胶囊。

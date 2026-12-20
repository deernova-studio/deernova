# 通知

用户不在看时发生的事：后台任务完成、AI 等确认、被提及、同步失败。分三层，从轻到重：**标记**（圆点、数字）、**通知中心**（顶栏铃铛列表）、**系统通知**。当前正在看的事用[横幅与轻提示](banner.md)或原位反馈，见[反馈与通知](../foundations/feedback.md)。

**需要提供**：类型（完成 / 需要你 / 失败 / 提到你）、标题（谁或哪件事）、一句正文、时间、跳转目标；可选一个快捷动作。

## 尺寸

<!-- tokens:notification -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `badge-size` | 16 | 18 | 16 | 数字角标的高度和最小宽度。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `badge-dot-size` | `8px` | 未读和状态小圆点的直径。 |
| `notification-panel-width` | `360px` | 通知中心浮层的宽度。 |
| `notification-panel-max-height` | `480px` | 通知中心浮层的最大高度，超出时列表内部滚动。 |
<!-- /tokens -->

## 什么值得通知

| 类型 | 例子 | 标记 | 通知中心 | 系统通知 |
| --- | --- | --- | --- | --- |
| 需要你 | AI 等确认、请你审批 | `ink` 圆点 | 有 | 不在当前窗口时发 |
| 失败 | 后台任务或同步失败 | `danger` 圆点 | 有 | 不在当前窗口时发 |
| 完成 | 长任务（>1 分钟）或导出完成 | `ink` 圆点（看过即消） | 有 | 打开「完成时通知」才发 |
| 提到你 | 评论 @ 你、文档分享 | 数字 | 有 | 按用户设置 |

- 用户刚做的操作、营销内容、版本更新**不发通知**。
- 同一件事只发一次（重试再失败更新原条目）；短时间同类通知合并（「3 个任务已完成」）。

## 标记

- **圆点**：直径 `badge-dot-size`、`radius-full`。默认 `ink`，失败用 `danger`，放在侧边栏项前或图标按钮右上角。
- **数字**：仅在数量有意义时用（未读提及、待审批）。高与最小宽 `badge-size`，左右 4px，`radius-full`，`accent` 底 `on-accent` 字、`caption` 半粗等宽数字；超 99 写「99+」。
- 叠在图标上加 2px 背景色描边；看过立即清除；同一位置只放一个标记，不用颜色区分类型以外的事。

## 通知中心

- **入口与浮层**：顶栏右侧铃铛按钮（有未读带圆点，有提及时换数字），点击在下方打开[弹窗、抽屉与 popover](sheet.md) 同款 popover（宽 `notification-panel-width`，最高 `notification-panel-max-height`，内部滚动）。
- **头部与分组**：左标题「通知」（`headline`），右「全部标为已读」文字按钮；按「今天」「更早」分组（`caption`、`ink-tertiary`）。
- **条目**：左 `icon-size-lg` 圆形位（`fill-selected` 底加 `icon-size-sm` 图标或头像）；右首行单行截断标题（未读 `callout` 半粗 `ink`，已读常规）+ 右对齐时间（`caption` `ink-tertiary`）+ 未读 `ink` 圆点；正文 `callout` `ink-secondary` 最多两行。整条可点（悬停 `fill-hover`）并标为已读；最多附一个小号次按钮（不含危险或审批操作）。
- **空状态与保留**：居中「没有新通知」（`callout`、`ink-tertiary`），不放插画。通知保留 30 天，已读不删除。

## 系统通知

- 仅在应用后台、失焦或用户在看其他会话时发送；首次真正需要时再请求权限并说明用途，不在启动时请求。
- 标题写会话或文档名（默认应用名），正文一句写清事件与动作（「写入 3 个文件，等待你确认」「导出完成，共 128 页」「同步失败：网络已断开」）；点击直达对应位置。
- 最多两个安全动作（「查看」「稍后提醒」），不能批准危险操作；设置里按类型开关（默认开启「需要你」「失败」）。
- Web 端标签页标题加「(2) 」且 favicon 加圆点；浏览器通知仅在页面不可见时发送。

## Web

铃铛按钮用 `aria-label="通知，2 条未读"`（动态更新），浮层用 `role="dialog"` 关联标题，列表用 `<ul>` 并为读屏标注未读状态。

```css
.dn-dot { display: inline-block; flex: none; width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-dot.is-danger { background: var(--danger); }
.dn-badge {
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  min-width: var(--badge-size);
  height: var(--badge-size);
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: var(--accent);
  color: var(--on-accent);
  font: var(--weight-semibold) var(--type-caption-size)/1 var(--font-sans);
  font-variant-numeric: proportional-nums;
}
.dn-icon-button > .dn-dot, .dn-icon-button > .dn-badge { position: absolute; box-shadow: 0 0 0 2px var(--badge-ring, var(--canvas)); }
.dn-icon-button > .dn-dot { top: 5px; right: 5px; }
.dn-icon-button > .dn-badge { top: 0; left: 55%; }

.dn-notifications { display: flex; flex-direction: column; width: min(var(--notification-panel-width), 100vw - 2 * var(--space-2)); max-height: var(--notification-panel-max-height); padding: 0; overflow: hidden; }
.dn-notifications-head { display: flex; flex: none; align-items: center; justify-content: space-between; gap: var(--space-2); padding: var(--space-2) var(--space-2) var(--space-1) var(--space-4); }
.dn-notifications-title { min-width: 0; margin: 0; font: var(--type-headline); overflow-wrap: anywhere; }
.dn-notifications-head > .dn-button { flex: none; }
.dn-notifications-list { margin: 0; padding: 0 var(--space-1) var(--space-1); overflow: auto; overscroll-behavior: contain; list-style: none; }
.dn-notifications-group { padding: var(--space-2) var(--space-3) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-notification {
  position: relative;
  display: grid;
  grid-template-columns: var(--icon-size-lg) minmax(0, 1fr);
  gap: 2px var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--menu-radius);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-notification:hover { background: var(--fill-hover); } }
.dn-notification:active { background: var(--fill-selected); }
.dn-notification-icon { display: grid; grid-row: span 3; place-items: center; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink-secondary); }
.dn-notification-icon > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-notification-icon.is-success { color: var(--success); }
.dn-notification-icon.is-danger { color: var(--danger); }
.dn-notification-icon.is-waiting { color: var(--ink); }
.dn-notification-head { display: flex; align-items: baseline; gap: var(--space-2); min-width: 0; }
.dn-notification-title { min-width: 0; margin: 0; overflow: hidden; color: var(--ink); font: var(--weight-regular) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-notification-time { flex: none; margin-left: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-notification-body { display: -webkit-box; margin: 0; overflow: hidden; color: var(--ink-secondary); font: var(--type-callout); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-notification > .dn-button { grid-column: 2; justify-self: start; margin-top: var(--space-1); }
.dn-notification.is-unread .dn-notification-title { font-weight: var(--weight-semibold); }
.dn-notification.is-unread .dn-notification-head::after { content: ""; flex: none; align-self: center; width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-notifications-empty { margin: 0; padding: var(--space-6) var(--space-4); color: var(--ink-tertiary); font: var(--type-callout); text-align: center; }
```

```html
<div class="dn-stack">
  <div class="dn-row">
    <button class="dn-icon-button" type="button" aria-label="通知，有未读"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-dot"></span></button>
    <button class="dn-icon-button" type="button" aria-label="通知，3 条未读"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge">3</span></button>
    <button class="dn-icon-button" type="button" aria-label="通知，120 条未读"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge">99+</span></button>
  </div>
  <div class="dn-popover dn-notifications" role="dialog" aria-labelledby="nt">
    <div class="dn-notifications-head"><h3 class="dn-notifications-title" id="nt">通知</h3><button class="dn-button is-plain is-sm" type="button">全部标为已读</button></div>
    <ul class="dn-notifications-list">
      <li class="dn-notifications-group">今天</li>
      <li class="dn-notification is-unread"><span class="dn-notification-icon is-waiting"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pause"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">周报草稿</p><span class="dn-notification-time">2 分钟前</span></div><p class="dn-notification-body">写入 3 个文件，等待你确认。</p></li>
      <li class="dn-notification is-unread"><span class="dn-notification-icon is-danger"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">同步失败</p><span class="dn-notification-time">18 分钟前</span></div><p class="dn-notification-body">网络已断开，3 条笔记还没有上传，恢复后会自动重试。</p><button class="dn-button is-sm" type="button">立即重试</button></li>
      <li class="dn-notifications-group">更早</li>
      <li class="dn-notification"><span class="dn-notification-icon is-success"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">导出完成</p><span class="dn-notification-time">昨天 14:20</span></div><p class="dn-notification-body">年度总结.pdf，共 128 页。</p></li>
    </ul>
  </div>
</div>
```

`--badge-ring` 默认与 `canvas` 同色；图标放在其他底色上时，在外层设 `--badge-ring`。

## SwiftUI

- **标记**：标签栏和列表用 `.badge(count)`；圆点用 `Circle().fill(.ink).frame(width: 8, height: 8)` 叠在 `.overlay(alignment: .topTrailing)`。App 角标用 `UNUserNotificationCenter.current().setBadgeCount(_:)`，只计「需要你」和「提到你」。
- **通知中心**：工具栏 `Button` 打开 `.popover`，内放 `List`，每行 `HStack` 配圆形图标、标题、`.lineLimit(2)` 正文和时间。
- **系统通知**：`UNUserNotificationCenter` 发通知，`threadIdentifier` 设为会话 ID，`UNNotificationCategory` 最多两个安全动作；首次需要时请求权限。

## 不要

- 通知用户刚做的事或推营销内容；同一件事反复通知，或短时间逐条弹出不合并。
- 用户正看着此事时发系统通知，或启动时请求权限。
- 写「你有一条新通知」，或点开只进首页；在通知里批准危险操作。
- 到处用数字角标，或用彩色区分类型以外的含义。

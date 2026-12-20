# 加载状态

等待时给用户的反馈：加载动效、骨架和进度条。让人知道正在进行与大概多久，同时避免加载完时布局跳动。

**需要提供**：内容大致形状（几行、卡片、表格）、是否可知进度、预计时长。

## 先选对样式

| 情况 | 用 | 位置 |
| --- | --- | --- |
| 按钮短操作（<2 秒） | 按钮内 `spinner`（宽度不变） | [按钮](button.md)内部 |
| 首次加载且知大致形状 | 骨架 | 原内容位置 |
| AI 思考、搜索、读写、运行 | 对应曲线动效 + 状态文字 | 对话末尾，见[步骤行](step-row.md) |
| 列表或侧边栏某项进行中 | `spinner` 动效 | 该项图标位 |
| 已知进度的长任务 | 确定进度条 + 百分比或剩余时间 | 任务位置 |
| 未知进度的等待（翻页、刷新） | 细长不确定进度条 | 区域顶部 |

## 尺寸

<!-- tokens:skeleton -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `skeleton-line-height` | 12 | 14 | 12 | 骨架里每一行文字块的高度。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `progress-height` | `4px` | 进度条的高度。 |
| `shimmer-duration` | `1600ms` | 骨架微光和文字微光扫过一次的时间。（仅网页） |
<!-- /tokens -->

- **骨架**：`fill-selected` 圆角块贴合真实形状（行高 `skeleton-line-height`、`radius-xs`、末行 60%，头像图标画圆），带 `shimmer-duration` 微光。
- **文字微光**：`ink-tertiary` 底色配 `ink-secondary` 扫光，仅用于放不下动效的位置（如侧边栏生成中的标题）；不与曲线动效同时用。
- **进度条**：高 `progress-height`、`radius-full`、`fill-selected` 轨道、`accent` 进度，旁注 `caption` 等宽百分比或剩余时间；不确定时 30% `accent` 段来回移动。

## 加载动效

七种动效定义与平台写法见 `deernova-material` 的[加载动效](../../../deernova-material/references/loaders.md)。界面规则：

- **AI 状态用曲线**：`thinking`、`deep-thinking`、`searching`、`reading`、`writing`、`working`，只放对话末尾状态行，同屏最多一个。
- **其他加载用 `spinner`**：按钮、列表/侧边栏条目、进行中的步骤和任务。
- **等用户时不动**：待确认、待回答换成静态 `waiting` 图标。
- **尺寸与颜色**：默认 `icon-size-md`（按钮 `icon-size-sm`，任务清单同状态圈），用 `--loader-size` 调整；颜色继承文字（状态行 `ink-secondary`，进行中步骤 `ink`）。

## 规则

- 300ms 内完成不显示；一旦出现至少保持 500ms 防闪烁。
- 骨架与真实内容等大防跳动，不超过一屏，不画按钮文字等细节；同区域不叠多种加载。
- 超过 10 秒加一句说明并给可选「取消」；失败原位换成原因和「重试」，不弹窗。
- 减弱动态效果：停掉微光和不确定进度动画（只留数字），`spinner` 放慢到 2.4 秒一圈，曲线静止显示（由 `deernova-material` 处理）。

## Web

用 `<dn-loader name="thinking">`（引入见 `deernova-material` [加载动效](../../../deernova-material/references/loaders.md)）。骨架加 `aria-busy="true"` 与无障碍标签，完成移除；进度条用 `<progress>` 或 `role="progressbar"` 配 `aria-valuenow`。

```css
dn-loader { display: inline-grid; flex: none; place-items: center; }
dn-loader > .dn-loader { width: var(--loader-size, var(--icon-size-md)); height: var(--loader-size, var(--icon-size-md)); }
.dn-button dn-loader { --loader-size: var(--icon-size-sm); }
.dn-skeleton { display: grid; gap: var(--space-2); }
.dn-skeleton-line, .dn-skeleton-block, .dn-skeleton-dot {
  background: var(--fill-selected) linear-gradient(90deg, transparent 0%, var(--fill-hover) 40%, var(--fill-selected) 50%, var(--fill-hover) 60%, transparent 100%) no-repeat;
  background-size: 200% 100%;
  animation: dn-shimmer var(--shimmer-duration) linear infinite;
}
.dn-skeleton-line { height: var(--skeleton-line-height); border-radius: var(--radius-xs); }
.dn-skeleton-line:last-child { width: 60%; }
.dn-skeleton-block { border-radius: var(--card-radius); }
.dn-skeleton-dot { flex: none; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); }
.dn-skeleton-row { display: flex; align-items: center; gap: var(--space-3); }
.dn-skeleton-row > .dn-skeleton { flex: 1; }
@keyframes dn-shimmer { from { background-position: 150% 0; } to { background-position: -50% 0; } }
.dn-shimmer-text {
  background: linear-gradient(90deg, var(--ink-tertiary) 0%, var(--ink-tertiary) 40%, var(--ink-secondary) 50%, var(--ink-tertiary) 60%, var(--ink-tertiary) 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: dn-shimmer var(--shimmer-duration) linear infinite;
}
.dn-progress { display: flex; align-items: center; gap: var(--space-3); }
.dn-progress-track { position: relative; flex: 1; height: var(--progress-height); overflow: hidden; border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-progress-bar { --value: 40%; width: var(--value); height: 100%; border-radius: inherit; background: var(--accent); transition: width var(--duration-base) var(--ease-standard); }
.dn-progress-track.is-indeterminate .dn-progress-bar { position: absolute; width: 30%; animation: dn-progress var(--shimmer-duration) var(--ease-standard) infinite alternate; }
@keyframes dn-progress { from { left: 0; } to { left: 70%; } }
.dn-progress-label { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) {
  .dn-skeleton-line, .dn-skeleton-block, .dn-skeleton-dot, .dn-shimmer-text, .dn-progress-track.is-indeterminate .dn-progress-bar { animation: none; }
  .dn-shimmer-text { color: var(--ink-tertiary); background: none; }
}
```

```html
<div class="dn-stack">
  <div class="dn-skeleton-row" aria-busy="true" aria-label="正在加载">
    <span class="dn-skeleton-dot"></span>
    <div class="dn-skeleton"><span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span></div>
  </div>
  <div class="dn-skeleton" aria-busy="true" aria-label="正在加载">
    <span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span>
  </div>
  <div class="dn-running" role="status"><dn-loader name="thinking"></dn-loader>正在思考<span class="dn-running-time">8 秒</span></div>
  <div class="dn-running" role="status"><dn-loader name="working"></dn-loader>正在运行 命令<span class="dn-running-time">npm test</span></div>
  <div class="dn-row"><button class="dn-button is-primary" type="button" aria-busy="true"><dn-loader name="spinner"></dn-loader>保存</button><span class="dn-running"><dn-loader name="spinner"></dn-loader>正在搜索</span></div>
  <div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="上传进度"><div class="dn-progress-bar"></div></div><span class="dn-progress-label">40%，还剩约 2 分钟</span></div>
  <div class="dn-progress"><div class="dn-progress-track is-indeterminate" role="progressbar" aria-label="正在刷新"><div class="dn-progress-bar"></div></div></div>
</div>
```

真实页面由脚本更新 `--value` 百分比。

## SwiftUI

普通加载与进度用 `ProgressView()` 和 `ProgressView(value:)`（配 `.tint(.brandAccent)`）；曲线动效见 `deernova-material` 的[加载动效](../../../deernova-material/references/loaders.md)。骨架在真实视图上加 `.redacted(reason: .placeholder)`（可叠移动渐变遮罩，减弱动态效果时关闭）。

## 不要

- 自己画边框转圈、`@keyframes` 旋转、GIF 或其他库 spinner（一律用 `<dn-loader>`）。
- 整页白屏大转圈、骨架过细，或为极短操作闪烁加载状态。
- 骨架上叠转圈、同屏多个转圈或超过一个曲线动效，或把 AI 曲线用在按钮和列表上。
- 等待用户时保持动画，或使用彩色进度条和微光。

# 动效

动效用来说明因果：从哪来、到哪去。开合都有过程，起步快、停下柔。数值见[设计变量](../tokens.md)的「动效」。

| Token | 值 | 用途 |
| --- | --- | --- |
| `duration-instant` | 120ms | 悬停、按压、选中；tooltip 进出；菜单、popover 退出 |
| `duration-base` | 200ms | 菜单、popover、轻提示进入；展开收起；弹窗与抽屉退出 |
| `duration-slow` | 320ms | 弹窗、底部弹窗、侧边抽屉进入；页面级转场 |
| `ease-standard` | cubic-bezier(0.2, 0.8, 0.2, 1) | 状态变化与展开收起（颜色、高度、箭头旋转） |
| `ease-enter` | cubic-bezier(0.16, 1, 0.3, 1) | 出现：起步快、收尾柔 |
| `ease-exit` | cubic-bezier(0.4, 0, 0.2, 1) | 消失：配低一档的时长 |
| `ease-drawer` | cubic-bezier(0.32, 0.72, 0, 1) | 从屏幕边缘滑入滑出的面板，进出通用 |

## 进入和退出

| 元素 | 进入 | 退出 | 动什么 |
| --- | --- | --- | --- |
| Tooltip | `duration-instant`、`ease-enter` | `duration-instant`、`ease-exit` | 透明度 |
| 菜单、下拉选择、popover、悬停卡片 | `duration-base`、`ease-enter` | `duration-instant`、`ease-exit` | 透明度 + 从触发侧 0.96 → 1 缩放 |
| 轻提示 | `duration-base`、`ease-enter` | `duration-instant`、`ease-exit` | 透明度 + 向上 8px 位移 |
| 居中弹窗 | `duration-slow`、`ease-enter` | `duration-base`、`ease-exit` | 面板透明度与 0.96 → 1 缩放；遮罩透明度 |
| 底部弹窗 | `duration-slow`、`ease-drawer` | `duration-base`、`ease-drawer` | 从底边滑入；遮罩透明度 |
| 侧边抽屉 | `duration-slow`、`ease-drawer` | `duration-base`、`ease-drawer` | 从左右边缘滑入；遮罩透明度 |
| 展开收起（分组、步骤、目录） | `duration-base`、`ease-standard` | 同进入 | 高度与箭头同步旋转 |
| 悬停、按下、选中 | `duration-instant`、`ease-standard` | 同进入 | 颜色，见[交互状态](states.md) |
| 按钮和可点卡片按下 | `duration-press`、`ease-standard` | `duration-release`、`ease-release` | 仅底色层缩到 `press-scale`，文字不动；松开回弹 |

## 原则

- **一开一关都有过程。** 只动出现、突然消失最显生硬。
- **退出比进入快一档。** `duration-slow` 进的用 `duration-base` 出；`duration-base` 进的用 `duration-instant` 出。
- **距离短、不回弹。** 浮层从触发器旁长出，缩放 ≥ 0.96、位移 ≤ 8px；仅抽屉和底部弹窗走屏幕边距离。不做远距飞入、回弹或晃动。
- **配对元素同步。** 遮罩与面板用同时长与曲线；应用内不做逐项错开入场。
- **可中途反向。** 刚开即关或刚关即开时，从当前位置平滑退回。
- **保持 60fps。** 浮层只动 `transform` 和 `opacity`；仅展开收起可动高度，且超过一屏时直接切换。不在动画里改宽度、位置、阴影或模糊。

## Web 写法

- 开合用 CSS transition，不用 `@keyframes`（中途反向不会跳回起点）。
- 打开状态写在默认选择器，关闭样式和退出时长写在 `[hidden]`、`dialog:not([open])`、`[popover]:not(:popover-open)`，入场起点写在 `@starting-style`，并对 `display`（`<dialog>` 和 popover 还要对 `overlay`）加 `allow-discrete`。
- 展开收起：`<details>` 用 `::details-content` + `interpolate-size: allow-keywords`；其他容器用 `grid-template-rows` 从 `0fr` 到 `1fr`。
- 监听 `transitionend` 而非 `setTimeout` 删元素；`will-change` 仅在动画期间添加，并在性能面板确认 60fps 与中途反向平滑。

完整写法见[菜单](../components/menu.md)、[弹窗、抽屉与 popover](../components/sheet.md)、[Tooltip](../components/tooltip.md)、[横幅与轻提示](../components/banner.md)。通用展开收起：

```css
.dn-collapse { interpolate-size: allow-keywords; }
.dn-collapse::details-content { block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-collapse[open]::details-content { block-size: auto; }
.dn-collapse > summary { list-style: none; }
.dn-collapse > summary::-webkit-details-marker { display: none; }
.dn-collapse-grid { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--duration-base) var(--ease-standard); }
.dn-collapse-grid.is-open { grid-template-rows: 1fr; }
.dn-collapse-grid > * { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .dn-collapse::details-content, .dn-collapse-grid { transition: none; } }
```

```html
<details class="dn-collapse">
  <summary class="dn-state dn-state-row">本周的会话（点开试试）</summary>
  <div class="dn-state dn-state-row">整理周会记录</div>
  <div class="dn-state dn-state-row">修复登录页的焦点顺序</div>
  <div class="dn-state dn-state-row">起草发布说明</div>
</details>
```

## 减弱动态效果

- 去掉位移和缩放（含按钮按下缩放），只留不超过 `duration-base` 的透明度淡入淡出（抽屉和底部弹窗同）。
- 展开收起直接切换；`spinner` 放慢，`thinking`、`working` 停在静止帧（见[加载状态](../components/skeleton.md)）。
- 关键信息不依赖动画展示。

## 其他规则

- 业务界面不做无目的循环动画；品牌展示页的叙事动效须可暂停且不挡阅读。
- **布局稳定**：为变化中的标题、状态和按钮文字预留空间；禁用按钮留原位；加载时按钮宽度不变，文字换转圈。
- **状态不丢失**：重绘、切主题、缩放时保留焦点、选中项和输入。
- **中断可恢复**：连续装饰动画用 `requestAnimationFrame` 并在 `visibilitychange` 暂停，恢复时不追赶；真实倒计时按真实时间走。

## SwiftUI

系统的 `.sheet`、`.popover`、`Menu`、`NavigationStack`、`DisclosureGroup` 保持默认。自绘浮层和面板给 `transition`，用 `.smooth`（小浮层用 `.snappy`）驱动状态：

```swift
@Environment(\.accessibilityReduceMotion) private var reduceMotion

// 小浮层：从触发器一侧长出来
ZStack(alignment: .topLeading) {
    if isOpen {
        FilterPanel()
            .transition(reduceMotion ? .opacity : .opacity.combined(with: .scale(scale: 0.96, anchor: .topLeading)))
    }
}
.animation(.snappy(duration: Deernova.durationBase), value: isOpen)

// 侧边抽屉：遮罩和面板一起动
ZStack(alignment: .leading) {
    if showDrawer {
        Color.scrim.ignoresSafeArea()
            .onTapGesture { showDrawer = false }
            .transition(.opacity)
        DrawerView()
            .frame(width: Deernova.sidebarWidth)
            .transition(reduceMotion ? .opacity : .move(edge: .leading))
    }
}
.animation(.smooth(duration: Deernova.durationSlow), value: showDrawer)

// 展开收起
withAnimation(.smooth(duration: Deernova.durationBase)) { isExpanded.toggle() }
```

## 不要

- 只做出现动画不做出退动画，或退出比进入慢。
- 用 `@keyframes` 做开合导致中途反向跳回起点。
- 动画里改宽度、位置、阴影或模糊，或对超出一屏的内容做高度动画。
- 远距飞入、缩放小于 0.96、回弹晃动，或在应用里逐项错开入场。
- 用 `setTimeout` 按时长删元素，或遮罩与面板时长不一致。

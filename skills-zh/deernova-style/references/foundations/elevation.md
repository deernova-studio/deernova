# 层级与阴影

阴影表层级，不作装饰；数值见[设计变量](../tokens.md)「阴影」「层级」。

| 层 | 内容 | 阴影 | 叠放顺序 |
| --- | --- | --- | --- |
| 0 纸面 | `canvas`、`surface`，1px 线侧边栏、顶栏、块、卡片 | 无 | 默认 |
| 1 控件厚度 | 分段选中块、开关圆钮 | `shadow-control` | 默认 |
| 2 浮层 | Composer、菜单、弹窗、浮动面板 | `shadow-float` | `z-dropdown`、`z-overlay` |
| 玻璃 | SwiftUI 工具栏、标签栏、浮动按钮；官网页眉 | 系统玻璃；官网 `shadow-glass` | `z-sticky` |
| 提示 | 轻提示 | Web：`shadow-float`（不透明）；原生：系统玻璃 | `z-toast` |
| Tooltip | tooltip、悬停卡片 | `shadow-float` | `z-tooltip` |

- 卡片无阴影，靠 `line` 与亮度差区分。
- Web 应用顶栏不透明（`z-sticky`，底加 `stroke-line`，无阴影）。
- 弹窗后用 `scrim` 压暗。
- z-index 只用上表档位（禁 `9999`）；SwiftUI 交由 `sheet`、`popover`、`overlay`。
- 深色主题已调高阴影不透明度；聚焦无阴影，按下仅变底色。

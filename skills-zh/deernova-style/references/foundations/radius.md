# 圆角

圆角刻度为固定值；各组件按密度通过 `*-radius` token 取档。数值见[设计变量](../tokens.md)的「圆角」和「组件尺寸」。

## 刻度

| Token | 值 | 典型用途 |
| --- | --- | --- |
| `radius-xs` | 4 | 标签、复选框、小按钮 |
| `radius-sm` | 6 | 桌面档按钮、输入框、工具栏图标按钮 |
| `radius-md` | 8 | 侧边栏选中块、代码块、弹出菜单 |
| `radius-lg` | 12 | 卡片、用户消息气泡、分组列表、任务清单 |
| `radius-xl` | 24 | 底部弹窗、触控档单行 Composer |
| `radius-full` | 999 | 胶囊与圆形：触控档按钮、玻璃按钮、状态圆点 |

## 按场景

- **桌面档**（Web 应用、macOS 内容区）：按钮与输入框 6，侧边栏选中块 8，提示条 10，卡片/气泡/任务清单 12，Composer 14。
- **触控档**（iOS、iPadOS、Web 触屏）：胶囊按钮，卡片与分组列表 12，底部弹窗 24。
- **官网**：胶囊按钮，卡片 12。

直接用 `button-radius`、`field-radius`、`row-radius`、`banner-radius`、`card-radius`、`composer-radius`、`sheet-radius`，不在代码里按平台判断。

## 同心

嵌套圆角保持同心：内圆角 = 外圆角 − 内边距（如分段控件底槽 6 减内边距 2 得 4）。SwiftUI 用 `ConcentricRectangle()` 自动同心。

## 不要

- 在同一界面混用无关圆角。
- 嵌套圆角内外相等。

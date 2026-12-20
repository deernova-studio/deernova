# 线条

用线条代替阴影分组。数值见[设计变量](../tokens.md)的「线宽」和「线形」。

## 线宽

| Token | 值 | 用途 |
| --- | --- | --- |
| `stroke-line` | 1px | 分隔线、卡片、输入区、侧边栏与顶栏边线 |
| `stroke-control` | 1px | 需明确边界的自绘控件（不用于普通输入框或激活态） |
| `icon-stroke` | 1.75 | 24×24 viewBox 线性图标描边（仅网页） |

- 线统一 1px，清晰不发虚。
- 需边界的控件用 `stroke-control` 配 `line-control`；分隔线、输入框、下拉框和 Composer 用 `stroke-line` 配 `line` 浅线。
- 任何控件聚焦不画焦点环，见[交互状态](states.md)。
- SwiftUI 自绘边框用 1pt；系统 `Divider()` 与 `List` 分隔线保持默认。

## 线形

| Token | 值 | 用途 |
| --- | --- | --- |
| `line-style-divider` | solid | 分隔线、卡片等必要边线 |
| `line-style-dropzone` | dashed | 拖放区、待添加占位块 |
| `line-dash` | 4 4 | SVG `stroke-dasharray`（仅网页） |
| `line-cap` / `line-join` | round | 图标与自绘线条的端点和拐角 |

- 虚线仅用于空拖放区或占位，不做装饰或分隔。
- 图标与图表线条一律圆角端点和拐角。

## 规则

- 侧边栏与内容区、顶栏与内容之间各一条线；列表分隔线从文字起点开始。
- 区块间一条线就够，不用双线或粗线。
- 卡片用 `line` 描边不加阴影；选中靠底色区分，边线保持 `line`。

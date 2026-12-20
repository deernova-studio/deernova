# 字体

全部使用系统字体，不打包字体文件。无衬线做界面，衬线只用来点题。

| 角色 | 西文 | 中文 | 用在哪里 |
| --- | --- | --- | --- |
| 无衬线 `--font-sans` | SF Pro | 苹方 | 所有界面文字：按钮、标签、列表、表单、标题栏、AI 回答、用户消息 |
| 等宽 `--font-mono` | SF Mono | 苹方 | 代码、命令、文件路径、需要对齐的数据 |
| 衬线 `--font-serif` | New York | 苹方 | 仅用于页面大标题、空状态标题、官网与文档、文章长文 |

Windows 和 Android 落到各自系统字体即可，不为此加载网络字体。

## 字号角色

字号按角色跨三种密度配置，数值见[设计变量](../tokens.md)的「字号角色」。

| 角色 | 字族 | 用途 |
| --- | --- | --- |
| `display` | 衬线 600 | 空状态、引导页、页面大标题（每屏最多一个） |
| `title` | 衬线 600 | 文章标题、弹窗标题 |
| `headline` | 无衬线 600 | 区块、卡片、横幅、列表行标题 |
| `body` | 无衬线 400 | 界面正文、AI 回答、用户消息、列表、表单（桌面档 15/24） |
| `prose` | 衬线 400 | 文章、文档长文阅读（AI 回答不用） |
| `callout` | 无衬线 400 | 说明文字、弹窗正文、Composer 右下角模型与用量 |
| `footnote` | 无衬线 400 | 侧边栏分组标题、分组列表页头页脚、卡片摘要 |
| `caption` | 无衬线 400 | 时间戳、计数、标签 |
| `code` | 等宽 400 | 代码块、命令、文件路径 |

- **Web：** 用 `font: var(--type-body)` 一次写全字重、字号、行高与字族；单取字号用 `--type-body-size`。
- **SwiftUI：** 用 `.font(.deernovaBody)`。macOS 自绘内容区用固定字号（`.system(size: 15)`），系统控件保持默认；iOS 用动态文本样式（`.body`、`.headline`），不写死 `size:`。
- 按钮、输入框、标签用各自的组件字号 token（`button-font-size-*`、`field-font-size`、`tag-font-size`）。

## 字重

只用 400、500、600（`weight-regular`、`weight-medium`、`weight-semibold`），不用 700 以上。先用字号和灰度拉层次，再调字重：

- **600：** `display`、`title`、`headline` 与 AI 回答里的加粗。
- **500：** 按钮、标签、表单标签，以及列表/信息流/表格首列的主标题和人名（侧边栏选中靠底色，不加粗）。
- **400：** 其余全部，含侧边栏分组标题（`footnote` + `ink-tertiary`）、会话名、顶栏标题、说明与时间戳。
- **深色主题减 40：** 深底上浅字显粗，深色变量自动调为 360/460/560。代码照写 `var(--weight-regular)` 或 `font: var(--type-body)`，组件字重用 `calc(var(--button-font-weight) + var(--weight-shift))`。苹方和 SwiftUI 保持固定档位。

## 规则

- 界面行高约为字号 1.4–1.6 倍（正文 15/24）。
- 仅 `display` 收紧字距（`--type-display-tracking`）。
- 上下对齐的计数、价格、时间用 `tabular-nums` / `.monospacedDigit()`；圆形或胶囊里单独居中的数字用 `proportional-nums`（等宽的「1」会右偏）。
- **官网与文档标题用宋体：** 大标题、区块与文章标题用 `--font-display`（西文 New York，中文思源宋体，字重 `weight-semibold`），应用里的中文页面和弹窗标题亦同。中文标题在语义停顿处手写 `<br>` 换行，英文加 `text-wrap: balance`。字体自行托管 200 KB 内 WOFF2 子集（`pyftsubset` + `font-display: swap`，不用 Google Fonts），未加载时退回苹方。正文、按钮、表单不用宋体。
- 最小字号为 12（`caption`）。

## 不要

- 给按钮、标签、表单、AI 回答用衬线。
- 用粗体做分组标题，或一屏堆满粗体。
- 让按钮或输入框继承页面行高（文字行高设为 1，高度交由 `height`）。
- 在 iOS 写死字号破坏动态字体。

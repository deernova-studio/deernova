# macOS

Mac 应用分两层处理：

- **系统层**（侧边栏、工具栏、菜单、设置窗口、表单、弹窗）：用系统控件与尺寸，保留系统 Liquid Glass，不盖底色也不套 Web 尺寸。
- **自绘内容区**（对话、卡片、Composer、任务清单）：用**桌面**密度（`desktop`），与 Web 应用一致：正文 15/24、卡片圆角 12、单行 Composer 44、按钮 32。

SwiftUI 共用写法见 [SwiftUI 共用](swiftui.md)。

## 窗口骨架

标准结构：左悬浮玻璃侧边栏、右上悬浮玻璃工具栏、底部悬浮纸面 Composer，按需右侧开 inspector。效果见 `assets/screens/mac-window-light.png` 与 `mac-window-dark.png`。

- 窗口底色 `.canvas`；`NavigationSplitView` 侧边栏自动呈悬浮玻璃面板，参考宽 `sidebar-width`（288）。
- `.toolbar` 声明工具栏，标题用 `headline`；右侧按钮组由系统合成玻璃胶囊，内容从下方滚过。
- 内容区限宽 `content-max` 居中，边距 `page-margin`。
- 底部 Composer 承载输入内容，用纸面而非玻璃，通过 `.safeAreaInset(edge: .bottom)` 放置。

```swift
NavigationSplitView {
    SidebarView()
        .navigationSplitViewColumnWidth(min: Deernova.sidebarWidthMin, ideal: Deernova.sidebarWidth, max: Deernova.sidebarWidthMax)
} detail: {
    ScrollView { ThreadView().frame(maxWidth: Deernova.contentMax) }
        .safeAreaInset(edge: .bottom) { Composer().padding(Deernova.pageMargin) }
        .navigationTitle(chat.title)
        .toolbar {
            ToolbarItemGroup {
                ShareLink(item: chat.url)
                Menu("更多", systemImage: "ellipsis") { … }
            }
        }
}
.background(.canvas)
```

## 系统部分比例（macOS 26）

工具栏尺寸交由系统决定，代码勿硬编码。设计稿参考 Apple HIG macOS 26 备忘录比例（以直径 12、间距 20 的红绿灯为基准）：

- 工具栏按钮约 34 × 34、图标约 16，与红绿灯同中线（距顶边约 22）。
- 同类按钮共用贴合玻璃胶囊（至多 3 组），图标不加外圈（不用 `circle` 版 SF Symbol），悬停选中交由系统。
- 至多一个 `.prominent` 主操作放最右。
- 窗口圆角约 22；悬浮玻璃侧边栏内缩 8、圆角约 14。
- 标题简短，可配一行灰副标题，不用应用名当窗口标题。

## 尺寸

- 系统控件用原生按钮配 `.controlSize(…)` 与原生 `List`。
- 自绘内容区用 `Deernova.*` 桌面值：按钮 32（`buttonHeightMd`）、卡片圆角 12（内边距 12 × 16）、单行 Composer 44、正文 `.deernovaBody`（15）。
- 图标按钮点击区 ≥ 24 × 24（`hit-min`）。

## 交互

- Return 发送、Shift-Return 换行；常用操作加 `.keyboardShortcut` 并收入菜单栏。
- 悬停才显的次要操作（复制、重新生成）在键盘聚焦时也须显示。
- 设置窗口用 `Settings` + `Form` + `.formStyle(.grouped)`；`.contextMenu` 与工具栏、菜单栏一致。

## 不要

- 把 iOS 的 36pt 按钮、44pt 行高搬到 Mac，或用自绘控件替换系统控件。
- 给侧边栏、工具栏加实色背景盖掉系统玻璃。
- 自绘窗口标题栏与红绿灯。

# iPadOS

iPad 与 iPhone 共用**触控**密度（`touch`）、系统 Liquid Glass 导航及控件/点击区规格，同时支持分栏布局与键鼠交互。SwiftUI 共用写法见 [SwiftUI 共用](swiftui.md)。

本篇为首版规范（尚无配套截图），落地后须在真机验证。

## 布局

- 大窗口用 `NavigationSplitView`：系统玻璃侧边栏（`sidebar-width` 320）+ 内容区 + 按需详情栏。
- 窄屏（台前调度、分屏）下 `horizontalSizeClass` 为 `.compact` 时切回 iPhone 栈式导航；禁止按设备型号判断。
- 阅读栏限宽 `content-max` 居中，两侧留白，不把文字拉满横屏。
- 卡片网格用 `LazyVGrid` 配 `.adaptive(minimum:)` 与 `card-gap` 自适应列数。
- 弹窗用 `.presentationSizing(.form)` 或 `.page`，不在大屏弹出通栏底部弹窗。

```swift
NavigationSplitView {
    SidebarView()
        .navigationSplitViewColumnWidth(min: Deernova.sidebarWidthMin, ideal: Deernova.sidebarWidth, max: Deernova.sidebarWidthMax)
} detail: {
    ScrollView { ThreadView().frame(maxWidth: Deernova.contentMax) }
        .safeAreaInset(edge: .bottom) { Composer().frame(maxWidth: Deernova.contentMax).padding(Deernova.pageMargin) }
}
.background(.canvas)
```

## 尺寸

- 同 iOS：按钮可见 30 / 36 / 46、点击区 44、列表与侧边栏行高 44（见 [侧边栏](../components/sidebar.md)）、正文 17pt 动态字体。

## 指针和键盘

- 自定义可点视图加 `.hoverEffect()`，使指针吸附与系统一致。
- 常用操作加 `.keyboardShortcut`；外接键盘时 Composer 同 Mac：Return 发送、Shift-Return 换行。
- 支持拖放（`.draggable`、`.dropDestination`）向 Composer 添附件，拖放区用 `line-style-dropzone` 虚线。
- 右键/双指轻点呼出 `.contextMenu`。

## 不要

- 按设备型号写死布局，应依赖 size class 与可用宽度。
- 大屏横屏把正文拉满整行。
- 在 iPad 上套用桌面密度，即使接入触控板仍须满足触控点击。

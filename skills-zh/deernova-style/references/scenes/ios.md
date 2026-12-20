# iOS

iPhone 应用用**触控**密度（`touch`）：正文 17pt、点击区域 ≥ 44pt、按钮可见高 36pt。通用 SwiftUI 写法见 [SwiftUI 共用](swiftui.md)。

## 页面骨架

列表页与对话页两种骨架，见 `assets/screens/iphone-screens-light.png` 与 `iphone-screens-dark.png`。

**列表页**

- 衬线大标题（`type-display`，即衬线 `.largeTitle`），内容为 `card-radius` 卡片，左右边距 `page-margin`、间距 `space-2`。
- 底部悬浮玻璃标签栏，搜索为右侧独立圆形玻璃按钮（`Tab(role: .search)`），向下滚动时收起。

**对话页**

- 顶部返回与更多按钮为系统导航栏玻璃圆形按钮，标题用 `headline`。
- AI 回答用无衬线 `type-body`（`.body`），用户气泡用 `surface-raised` 底与 `message-font-size`。
- 底部 Composer 收成单行胶囊（`composer-radius`），用 `.safeAreaInset(edge: .bottom)` 悬浮，多行时向上增长。

```swift
NavigationStack {
    ScrollView { ThreadView().padding(.horizontal, Deernova.pageMargin) }
        .safeAreaInset(edge: .bottom) { Composer().padding(.horizontal, Deernova.space3) }
        .navigationTitle("周报整理")
        .navigationBarTitleDisplayMode(.inline)
}
.background(.canvas)
```

## 系统部分比例（iOS 26）

系统栏尺寸交由系统，勿硬编码。设计稿参考 Apple HIG iOS 26 比例（402 屏宽，以状态栏「9:41」字高为尺）：

- 顶部玻璃按钮约 44pt 圆形（同类合为胶囊），中心距顶边约 85pt。
- 悬浮玻璃标签栏高约 62pt，距左、右、底约 25pt；选中项填满高度胶囊（`fill-selected`），图标约 24pt、文字约 10pt。
- `Tab(role: .search)` 为右侧独立 62pt 圆形玻璃按钮；页面底部须留空避免遮挡最后一项。

## 尺寸和点击区域

- 按钮可见高：小 30、默认 36、通栏 46，均补足至 44pt（`hit-min`），见[按钮](../components/button.md)与 `assets/screens/iphone-button-sizes-light.png`。
- 在 `.buttonStyle()` **之后**加透明 `.padding()` + `.contentShape(.rect)` 补点击区。
- 列表行与输入框 ≥ 44pt（`row-height`、`field-height`）；卡片与分组列表圆角 12，底部弹窗圆角 24。

## 字体

一律使用文本样式（`.body`、`.headline`、`.deernovaBody`），勿写死 `size:`。最大动态字体下允许换行或用 `ViewThatFits` 转竖排，不可截断。

## 交互

- 仅点发送按钮发送，换行键负责换行。
- 操作按钮常驻可见，不依赖悬停。
- `.swipeActions` 与 `.contextMenu` 须有对应的可见操作入口。
- 底部弹窗用 `.presentationDetents`，确认用 `.confirmationDialog`。

## 不要

- 写死字号导致动态字体失效。
- 把 Mac 的 24pt 控件搬到触屏，或为凑 44pt 而把按钮可见高度做到 44pt。
- 给导航栏或标签栏加实色背景。

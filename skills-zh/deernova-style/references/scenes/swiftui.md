# SwiftUI 共用

[macOS](macos.md)、[iOS](ios.md)、[iPadOS](ipados.md) 共用的 SwiftUI 落地方法。

## 系统版本

规范按 iOS 26 / iPadOS 26 / macOS 26 设计（Liquid Glass API：`.glassEffect()`、`GlassEffectContainer`、`.buttonStyle(.glass)`）。

- 先查部署目标，勿为套规范提高最低系统版本。
- 低于 26 时系统栏自动沿用旧系统材质；自定义浮动按钮用 `if #available(iOS 26, macOS 26, *)` 分支，旧系统退回 `.background(.regularMaterial, in: .capsule)`。
- 落地后在项目 SDK 真机或模拟器实测。

## 接入变量

将 `assets/DeernovaTokens.swift`（由 `tokens.json` 生成）加入 App target：

- **颜色**：`.canvas`、`.surface`、`.ink`、`.inkSecondary`、`.line`、`.brandAccent`（避开系统 `accentColor`）、`.success` 等，自动随浅深外观切换，无需 Asset Catalog。
- **尺寸**：`Deernova.buttonHeightMd`、`Deernova.cardRadius`、`Deernova.composerMinHeight`、`Deernova.pageMargin` 等（macOS 自绘内容区取 `desktop`，iOS/iPadOS 取 `touch`）。
- **字体**：`.deernovaBody`、`.deernovaTitle`、`.deernovaProse` 等（macOS 固定字号，iOS 走动态字体）。

若已用 Asset Catalog，按 [设计变量](../tokens.md) 建同名 Color Set（Any / Dark，勿建网页专用的 `glass-fill` 与 `glass-stroke`）。

入口统一着色以驱动系统控件；开关单独用 `.success`：

```swift
WindowGroup {
    RootView()
        .tint(.brandAccent)
}

Toggle("iCloud 同步", isOn: $sync)
    .tint(.success)
```

窗口底色用 `.background(.canvas)`；系统 `List` 须先加 `.scrollContentBackground(.hidden)`。

## 字体

| 角色 | macOS | iOS / iPadOS |
| --- | --- | --- |
| `display` | `.system(size: 26, weight: .semibold, design: .serif)` | `.system(.largeTitle, design: .serif).weight(.semibold)` |
| `title` | `.system(size: 18, weight: .semibold, design: .serif)` | `.system(.title3, design: .serif).weight(.semibold)` |
| `headline` | `.system(size: 15, weight: .semibold)` | `.headline` |
| `body`（界面正文、AI 回答） | `.system(size: 15)` 加 `.lineSpacing(6)` | `.body` |
| `prose`（文章长文） | `.system(size: 16, design: .serif)` | `.system(.body, design: .serif)` 加 `.lineSpacing(6)` |
| `callout` / `footnote` / `caption` | `.system(size: 14)` / `13` / `12` | `.callout` / `.footnote` / `.caption` |
| `code` | `.system(size: 13, design: .monospaced)` | `.system(.footnote, design: .monospaced)` |

系统 `List`、`Form`、按钮保持系统字号；对齐数字加 `.monospacedDigit()`，中文自动落到苹方。

## 点击区域

保持可见高为 `Deernova.buttonHeightMd`，在 `.buttonStyle()` **之后**加透明 `.padding()` 与 `.contentShape(.rect)` 补足至 `Deernova.hitMin`（见[按钮](../components/button.md)）。

纯图标按钮写 `Button("搜索", systemImage: "magnifyingglass").labelStyle(.iconOnly)`，文字自动作无障碍标签。

## 细线

自绘边框（卡片、Composer、任务清单）用 1pt `Deernova.strokeLine`：

```swift
RoundedRectangle(cornerRadius: Deernova.cardRadius)
    .strokeBorder(.line, lineWidth: Deernova.strokeLine)
```

系统 `Divider()` 与 `List` 分隔线保持默认。

## 玻璃

- 导航栈、分栏、标签栏、工具栏、inspector 用系统容器（`NavigationStack`、`NavigationSplitView`、`TabView`、`.toolbar`、`.inspector`），不加背景。
- 浮动按钮用 `.buttonStyle(.glass)`；单一主操作用 `.buttonStyle(.glassProminent).tint(.brandAccent)`。
- 相邻玻璃放入同一 `GlassEffectContainer` 以融合变形；自定义形状用 `.glassEffect(.regular, in: .capsule)`（触控端加 `.interactive()`）。
- iOS 滚动收起标签栏用 `.tabBarMinimizeBehavior(.onScrollDown)`，搜索用 `Tab(role: .search)`；Mac 延伸侧边栏旁大图用 `.backgroundExtensionEffect()`；嵌套圆角用 `ConcentricRectangle()`。

## 动效

- 默认 `.spring(response: 0.35, dampingFraction: 0.85)`；即时反馈 `.easeOut(duration: Deernova.durationInstant)`，展开切换 `Deernova.durationBase`。
- 监听 `@Environment(\.accessibilityReduceMotion)`，开启时位移/缩放退为 `.opacity`。

## 无障碍

- `@Environment(\.accessibilityReduceTransparency)`：开启时自绘半透明切换为实色 `.surfaceRaised`。
- `@Environment(\.dynamicTypeSize)`：达 `.accessibility1` 以上时用 `ViewThatFits` 或 `AnyLayout` 转竖排。
- 状态须同时配图标与文字。

## 验证

- `#Preview` 同看浅色与 `.preferredColorScheme(.dark)`。
- iOS 最大动态字体下无截断；VoiceOver 确认纯图标按钮有标签；系统开启「降低透明度」「减弱动态效果」实测。

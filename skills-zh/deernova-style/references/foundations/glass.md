# 玻璃

内容放不透明纸面，操作层按平台分：原生用系统 Liquid Glass，Web 应用用不透明平面加 1px 线。

## 为什么按平台分

- **SwiftUI（macOS、iOS、iPadOS）**：OS 26+ 系统导航自带 Liquid Glass、滚动边缘效果与「降低透明度」，直接用，不加实色底。
- **Web 应用**：浏览器无系统玻璃，用不透明平面（顶栏 `canvas`、侧边栏 `surface`）加 `stroke-line`，同 Claude 桌面端。
- **官网与文档**：吸顶页眉可用轻玻璃（`glass-fill`、`glass-blur`），不进应用。

## SwiftUI 端：用玻璃的地方

- 标准导航栏、工具栏、标签栏、侧边栏（系统自带）。
- 浮动操作按钮、浮动工具条（相邻成组融合）。
- 底部弹窗、菜单、popover（系统处理）。
- 主操作用实色玻璃（`accent` 底、`on-accent` 图标），次操作用普通玻璃。

## 不用玻璃的地方

卡片、列表行、消息、输入区、Composer、代码块、任务清单、长文及 Web 应用任何部分。

## 规则

- 玻璃不叠玻璃；只放图标与极短标签，不放段落或列表。
- 实色玻璃每屏最多一个（仅主操作）。
- 内容从工具栏下滚过以保留边缘效果，不给系统栏加实色底。
- 「降低透明度」时换不透明 `surface-raised`（系统自动，自写半透明须手动）。

## 写法

- **SwiftUI**：`.buttonStyle(.glass)`、`.glassProminent`、`GlassEffectContainer`、`.glassEffect()`（[SwiftUI 共用](../scenes/swiftui.md)、[玻璃操作层](../components/glass-controls.md)）。
- **Web 应用**：不用玻璃（[顶栏与侧面板](../components/toolbar.md)、[侧边栏](../components/sidebar.md)）。
- **官网页眉**：[官网与文档](../scenes/web-marketing.md)。

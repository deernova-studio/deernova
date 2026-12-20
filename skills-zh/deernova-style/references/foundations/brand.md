# 接入自家品牌

规范是骨架，对方品牌只进固定槽位；纸面、墨色、细线、尺寸和组件不变。

## 先分清两种品牌

- **Deernova**：麋鹿、网点插画、`deernova.` 小写衬线字标及朱砂句点；「Acme」「山间工作室」「example.com」为占位。做别的产品时全部替换，不再画鹿。
- **接入品牌**：logo、品牌色、吉祥物、产品名只放进下表位置，不把整套界面改回对方旧风格。

## 不能动的

除明确单处破例（[管什么，不管什么](../../SKILL.md#管什么不管什么)），以下不变：

- 页面结构与区块顺序（`deernova-page`）。
- 主按钮：墨色（仅第二种接法随 `accent`），每屏一个。
- 文字色（`ink`、`ink-secondary`、`ink-tertiary`）与无衬线正文字体。
- 纯色纸面（`canvas`、`surface`），不换品牌色、渐变、图片或底纹。
- 间距、圆角、控件高度、线、阴影及专色/状态色语义。

## 放在哪里

| 品牌元素 | 可以放 | 不放 |
| --- | --- | --- |
| logo 与字标 | 侧边栏工作区（[标记](../components/avatar.md)）；登录与首次打开；官网页眉页脚；分享只读页脚；设置「关于」 | 每页顶栏重复；列表行、按钮、加载；内容水印 |
| 品牌色 | 二选一，见[品牌色](#品牌色) | `brand`（朱砂）、`link`（靛青）、状态色；大块底色、渐变、彩色侧边栏 |
| 吉祥物与插画 | 空状态（每屏<=1，不宽于标题）；登录页背景（[登录与首次打开](../../../deernova-page/references/pages/sign-in.md#带品牌主视觉)）；首次打开；官网首屏；整页错误 | 列表、表格、对话、编辑器；加载；AI 头像；消息旁 |
| 字体 | 官网与文档大标题（覆盖 `--font-display`） | 应用正文、按钮、表格、AI 回答 |
| 产品/AI 名 | 页面标题、登录页、AI 自称 | 每个按钮与说明都带上 |

## 品牌色

先问是否让按钮带品牌色，默认第一种：

1. **仅品牌位（默认）。** 品牌色只进 logo、吉祥物与官网首屏插画；界面黑白，主按钮墨色。
2. **替换 `accent`。** 明确要求时仅覆盖 `accent` 与 `on-accent`（主按钮、开启开关、选中复选框）。深浅主题各一值：`on-accent` 在 `accent` 上 >= 4.5:1，`accent` 在 `canvas` 上 >= 3:1，不达标则按主题调明暗。

禁把品牌色填进 `brand`（朱砂 =「AI 正在做事」）。

## 怎么做

1. 清点素材（logo、色值、吉祥物、字体、名称）；缺的留空并索取，不自绘。
2. 按上表放入，选定品牌色方案。
3. 汇报放置位置、颜色方案、深浅值与对比度。

## Web

第二种接法在 `tokens.css` 后覆盖两变量：

```css
:root, [data-theme="light"] { --accent: #1f5fd6; --on-accent: #ffffff; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --accent: #7aa7ff; --on-accent: #0d1a33; }
}
[data-theme="dark"] { --accent: #7aa7ff; --on-accent: #0d1a33; }
```

工作区位（`dn-workspace` 见[工作区与页面树](../../../deernova-page/references/pages/workspace.md)，示例 logo 换自己的）：

```html
<button class="dn-workspace" type="button" aria-haspopup="menu">
  <span class="dn-mark is-sm" aria-hidden="true"><img src="assets/logos/app/github.svg" alt=""></span>Acme
</button>
```

```css
.dn-mark > img { width: 100%; height: 100%; border-radius: inherit; object-fit: contain; }
```

## SwiftUI

不改 `DeernovaTokens.swift`。第二种接法在 Asset Catalog 建深浅色（如 `ProductAccent`），主按钮与开关样式替换 `Color.brandAccent`，根视图加 `.tint(Color("ProductAccent"))`。logo 放 Asset Catalog 用于侧边栏顶部与「关于」。

```swift
WindowGroup {
    ContentView()
        .tint(Color("ProductAccent"))   // 只有选了第二种接法时才加
}
```

## 不要

- 照搬麋鹿、网点插画、`deernova.` 或占位名。
- 改回旧圆角、彩色侧边栏、满屏插画或品牌字体正文。
- 把品牌色填进 `brand`、链接、状态、大底色或渐变。
- 吉祥物进列表、对话、加载或作 AI 头像，或缺素材自绘。

# 接入自家品牌

用 Deernova 的规范做别的产品时，比如「做成 Deernova 的样子，带一点我们产品的元素」，规范是骨架，对方的品牌只进几个固定的位置。界面的纸面、墨色、细线、尺寸和组件都不变；变的只有 logo、名字，以及按下面选定的一处品牌色。

## 先分清两种品牌

- **Deernova 自己的品牌**：麋鹿、网点插画、小写衬线字标 `deernova.` 和它朱砂色的句点。示例里的「Acme」「山间工作室」和 `example.com` 的邮箱是占位。做别的产品时这些全部换成对方自己的，不要照搬，也不要再画一只鹿。
- **要接入的品牌**：对方的 logo、品牌色、吉祥物、产品名。它们只放进下面表里的位置，不把整套界面换成对方原来的风格（圆角、字体、配色、插画满屏）。

## 不能动的

品牌只进下一节表里的位置。下面这些不管接入什么品牌都照规范来，用户明确要改其中一项时，按[只在一处破例](../../SKILL.md#管什么不管什么)处理：

- 页面结构和区块顺序：登录页的表单、列表页的列、设置页的分组，都按 deernova-page。
- 主按钮：墨色（只有选了下面第二种品牌色接法时跟着 `accent`），一屏一个。
- 正文、标签、说明的颜色（`ink`、`ink-secondary`、`ink-tertiary`）和字体（无衬线）。
- 应用里的底色：`canvas`、`surface` 这些纯色，不换成品牌色、渐变、图片或底纹。
- 间距、圆角、控件高度、线和阴影，以及朱砂、靛青、状态色的意思。

## 放在哪里

| 品牌元素 | 可以放 | 不放 |
| --- | --- | --- |
| logo 和字标 | 侧边栏最上面的工作区位（放进[标记](../components/avatar.md)的那一格）；登录与首次打开；官网的页眉和页脚（替换 `deernova.`）；分享出去的只读页页脚；设置里的「关于」 | 每页的顶栏再放一次；列表行、按钮、加载动画里；做成水印铺在内容下面 |
| 品牌色 | 二选一，见下面的[品牌色](#品牌色) | 朱砂 `brand`、靛青 `link`、状态色；大块底色、渐变、侧边栏整条上色 |
| 吉祥物和插画 | 空状态（一屏最多一个，不大于空状态标题的宽度）；登录页的背景（写法见 deernova-page 的[登录与首次打开](../../../deernova-page/references/pages/sign-in.md#带品牌主视觉)）；首次打开的空状态；官网首屏；整页错误（404、离线） | 列表、表格、对话、编辑器这些干活的界面；加载动画；AI 的头像；每条消息旁边 |
| 字体 | 官网和文档的大标题可以换成品牌字体（覆盖 `--font-display`） | 应用界面的正文、按钮、表格；AI 回答 |
| 产品名和 AI 的名字 | 页面标题、登录页、AI 对自己的称呼 | 每个按钮和说明里都带上产品名 |

## 品牌色

先问用户要不要让按钮带品牌色。没说的按第一种做。

1. **只在品牌位用（默认）。** 品牌色只出现在 logo、吉祥物和官网首屏的插画里，界面照旧黑白，主按钮仍是墨色。最安全，品牌也认得出来。
2. **替换 `accent`。** 用户明确要按钮带品牌色时，只覆盖 `accent` 和 `on-accent`：主按钮、打开的开关、选中的复选框跟着变，别的都不变。浅色、深色两套主题各给一个值；`on-accent` 在 `accent` 上不低于 4.5:1，`accent` 在 `canvas` 上不低于 3:1，达不到就把品牌色调深（浅色主题）或调浅（深色主题），不要硬用原色。

`brand` 这个令牌名容易让人误会：它是朱砂，意思是「AI 正在做事」，不是产品的品牌色。不管选哪一种，都不要把品牌色填进 `brand`，否则 AI 停下来以后界面上还到处是「正在运行」的颜色。

## 怎么做

1. 列出用户给了哪些品牌素材：logo 文件、色值、吉祥物、字体、产品名。没给的不要自己画 logo 或吉祥物，位置先空着，在汇报里列出来要。
2. 按上面的表放进去，品牌色按上一节选一种。
3. 汇报里写清楚：每个品牌元素放在了哪几处，品牌色用的是哪一种、两套主题的值和对比度。

## Web

第二种接法只覆盖两个变量，写在引入 `tokens.css` 之后：

```css
:root, [data-theme="light"] { --accent: #1f5fd6; --on-accent: #ffffff; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --accent: #7aa7ff; --on-accent: #0d1a33; }
}
[data-theme="dark"] { --accent: #7aa7ff; --on-accent: #0d1a33; }
```

侧边栏的工作区位放 logo 时，图片铺满标记那一格，边长跟着标记的档位（工作区按钮 `dn-workspace` 的写法见 deernova-page 的[工作区与页面树](../../../deernova-page/references/pages/workspace.md)；示例借用了素材包里的一个 logo 文件占位，换成你自己的）：

```html
<button class="dn-workspace" type="button" aria-haspopup="menu">
  <span class="dn-mark is-sm" aria-hidden="true"><img src="assets/logos/app/github.svg" alt=""></span>Acme
</button>
```

```css
.dn-mark > img { width: 100%; height: 100%; border-radius: inherit; object-fit: contain; }
```

## SwiftUI

生成的 `DeernovaTokens.swift` 不要改。第二种接法在项目的 Asset Catalog 里加一个颜色（例如 `ProductAccent`，浅色、深色各一个值），只在主按钮和开关的样式里把 `Color.brandAccent` 换成它；系统控件的强调色用 `.tint(Color("ProductAccent"))` 设在根视图上。logo 放进 Asset Catalog，用在侧边栏顶部和「关于」里。

```swift
WindowGroup {
    ContentView()
        .tint(Color("ProductAccent"))   // 只有选了第二种接法时才加
}
```

## 不要

- 照搬 Deernova 的麋鹿、网点插画、`deernova.` 字标，或者把示例里的「Acme」「山间工作室」当成产品名。
- 把整套界面换成对方产品原来的风格：大圆角、彩色侧边栏、满屏插画、品牌字体做正文。
- 把品牌色填进 `brand`（朱砂），或者用品牌色做链接、状态、大块底色和渐变。
- 吉祥物出现在列表、对话、加载动画里，或者当 AI 的头像。
- 没有素材时自己画一个 logo 或吉祥物。

# 图标

图标是灰色的线性符号，粗细跟随旁边的文字。

## 尺寸

<!-- tokens:icon -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `icon-size-sm` | 14 | 17 | 16 | 按钮和标签里的图标。 |
| `icon-size-md` | 16 | 20 | 18 | 侧边栏、列表、横幅、工具栏里的图标。 |
| `icon-size-lg` | 20 | 24 | 24 | 玻璃按钮、标签栏里的图标。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `icon-stroke` | `1.75px` | 线性图标在 24×24 viewBox 里的描边宽度，接近 SF Symbols 的常规粗细。（仅网页） |
<!-- /tokens -->

## 从哪来

图标、加载动效和 logo 本身（全部名字、对应的 SF Symbol、npm 包和引用写法）见 deernova-material 的[图标](../../../deernova-material/references/icons.md)。Web 用 `@deernova/material` 里的图标，原生用 SF Symbols；不混用其他图标库，不手画路径，不用 emoji 当图标。这里只管图标在界面上多大、什么颜色。

## 规则

- 默认颜色 `ink-secondary`，选中态和主操作用 `ink`。图标不用彩色，只有三种例外：状态图标（`success`、`warning`、`error`、`info`）用对应的状态色，AI 正在运行的那一个用朱砂 `brand`，引用小块里的图标跟着靛青 `link`。
- 原生端 13pt 文字旁的 SF Symbol 用 `.medium`；状态图标用实心。
- 不给图标加彩色底块或圆框；图标只放在它表示的东西旁边，不用来填空。
- 只有图标的按钮必须有无障碍标签（`aria-label`，或 SwiftUI 的 `Button("搜索", systemImage:)` 加 `.labelStyle(.iconOnly)`）；旁边已经有文字的图标对读屏隐藏。

## Web 写法

```css
.dn-icon {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: var(--icon-stroke);
  stroke-linecap: var(--line-cap);
  stroke-linejoin: var(--line-join);
}
```

引用写法（sprite、`svg()` 函数）见 deernova-material 的[图标](../../../deernova-material/references/icons.md)：

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

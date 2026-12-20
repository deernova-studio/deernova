# 图标

灰色线性符号，粗细跟随旁边的文字。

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

图标、加载动效与 logo 的完整清单、SF Symbol 映射和引用写法见 `deernova-material` 的[图标](../../../deernova-material/references/icons.md)。Web 用 `@deernova/material`，原生用 SF Symbols；不混用其他库，不手画路径，不用 emoji。这里只管尺寸和颜色。

## 规则

- 默认用 `ink-secondary`，选中态与主操作用 `ink`。仅三类情况用彩色：状态图标（`success`、`warning`、`danger`、`info`）、运行中的 AI 图标（朱砂 `brand`）、引用块内图标（靛青 `link`）。
- 原生 13pt 字旁的 SF Symbol 用 `.medium`；状态图标用实心。
- 不加彩色底块或圆框；仅放在对应对象旁，不用于占位填空。
- 纯图标按钮必须提供无障碍标签（`aria-label` 或 SwiftUI `Button("搜索", systemImage:)` + `.labelStyle(.iconOnly)`）；旁边有文字时对读屏隐藏。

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

引用写法见 `deernova-material` 的[图标](../../../deernova-material/references/icons.md)：

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

# 产物与预览

AI 生成的文档、代码、网页、图表和图片。回答内放**产物卡片**，点开在右侧**预览面板**查看、切版本、下载；网页含**网页预览**；图片直接排在回答里。

**需要提供**：标题、类型、版本、更新时间、预览内容、可用操作（打开、复制、下载、新窗口打开）；图片另需宽高比和进度。

## 尺寸

<!-- tokens:artifact -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `artifact-card-height` | 56 | 64 | 60 | 回答里产物卡片的高度。 |
| `artifact-icon-size` | 36 | 40 | 40 | 产物卡片左侧类型图标块的边长。 |
<!-- /tokens -->

## 产物卡片

- 占一行：高 `artifact-card-height`，`surface-raised`、`line` 描边、`card-radius`，宽 `<= content-max`。
- 结构：`artifact-icon-size` 图标块（`link-soft`、`link` `icon-size-md`、`radius-sm`）、`callout` 中粗 `ink` 标题 + `caption` `ink-tertiary` 说明、「打开」与下载按钮（间隔 `gap-stack`，见[顶栏](toolbar.md)）。
- 整卡可点，预览中换 `fill-selected` 底。
- **生成中**：微光说明（见[加载状态](skeleton.md)），「打开」实时同步。**被修改**：新回答出新卡，旧卡保持当时版本。

## 预览面板

- 右侧[侧面板](toolbar.md)：宽屏自动打开；窄于 `breakpoint-md` 点击后以[抽屉](sheet.md)打开。
- 顶部 `toolbar-height`（底 1px `line`）：标题、「‹ 版本 3 ›」、「预览 / 代码」[分段控件](segmented.md)、复制、下载、新窗口打开、关闭。
- 内容区：`type-prose`（`content-max`）或[代码块](code-block.md)加行号，切版本保滚动位置；手动编辑后标「已编辑」。

## 网页预览

- 地址栏：前进/后退/刷新、可复制等宽 `caption` 地址（`surface-sunken`、`radius-sm`）、浏览器打开与设备宽度切换。
- 无框 `iframe`（窄设备居中露 `canvas`）、可拖 `type-code` 控制台（`danger` 错误计数）。加载中显进度条，失败显原因与「重试」。

## 图片输出

- 生成中按宽高比占位（`surface-sunken`、`radius-md`）配微光与进度（`caption`），完成后原地淡入。
- 单图同正文宽；多图两列（`space-2` 间距、`radius-md`、内侧 1px `line`）。
- 悬停右上角显圆形 `surface-raised` 按钮；触屏点开全屏[弹窗](sheet.md)切换、Esc 关闭。

## Web

```css
.dn-artifact {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  max-width: var(--content-max);
  min-height: var(--artifact-card-height);
  padding: 0 var(--space-2) 0 calc((var(--artifact-card-height) - var(--artifact-icon-size)) / 2 - var(--stroke-line));
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  background: var(--surface-raised);
  color: var(--ink);
  text-align: start;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-artifact:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-artifact[aria-current="true"] { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-artifact-icon { display: grid; place-items: center; flex: none; width: var(--artifact-icon-size); height: var(--artifact-icon-size); border-radius: var(--radius-sm); background: var(--link-soft); color: var(--link); }
.dn-artifact-icon .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-artifact-text { display: grid; gap: 2px; flex: 1; min-width: 0; }
.dn-artifact-title { overflow: hidden; font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-artifact-meta { overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-artifact-actions { display: flex; flex: none; align-items: center; gap: var(--gap-tight); }
.dn-artifact-actions > .dn-button + * { margin-inline-start: calc(var(--gap-stack) - var(--gap-tight)); } /* 有底色的「打开」和下载图标按钮隔 gap-stack */
.dn-preview { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-preview-head { display: flex; align-items: center; gap: var(--space-2); height: var(--toolbar-height); padding: 0 var(--space-2) 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-preview-title { min-width: 0; overflow: hidden; font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-preview-version { display: inline-flex; align-items: center; gap: 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-preview-head-end { display: flex; align-items: center; gap: var(--gap-tight); margin-left: auto; }
.dn-addressbar { display: flex; align-items: center; gap: var(--gap-tight); height: var(--toolbar-height); padding: 0 var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
.dn-address { flex: 1; min-width: 0; height: var(--button-height-sm); margin: 0 var(--space-1); padding: 0 var(--space-2); overflow: hidden; border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--button-height-sm) var(--font-mono); text-overflow: ellipsis; white-space: nowrap; user-select: all; }
.dn-preview-frame { flex: 1; min-height: 0; width: 100%; border: 0; background: var(--surface-raised); }
/* 在回答里跟在文字后面时，和上一段隔开一段的距离（同来源列表） */
.dn-message-assistant > * + :is(.dn-artifact, .dn-image-grid) { margin-top: var(--space-3); }
.dn-image-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-2); max-width: var(--content-max); }
.dn-image { position: relative; aspect-ratio: var(--ratio, 1); overflow: hidden; border-radius: var(--radius-md); background: var(--surface-sunken); outline: var(--stroke-line) solid var(--line); outline-offset: calc(var(--stroke-line) * -1); }
.dn-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dn-image-status { position: absolute; left: var(--space-3); bottom: var(--space-3); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-image-actions { position: absolute; top: var(--space-2); right: var(--space-2); display: flex; gap: var(--space-1); }
.dn-image-actions .dn-icon-button { border-radius: var(--radius-full); }
.dn-image-actions .dn-icon-button::after { background-color: var(--surface-raised); box-shadow: var(--shadow-control); }
@media (hover: hover) and (pointer: fine) {
  .dn-image-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-image:is(:hover, :focus-within) .dn-image-actions { opacity: 1; }
}
```

产物卡片与网页预览顶部：

```html
<div class="dn-stack">
  <div class="dn-artifact" role="button" tabindex="0" aria-current="true">
    <span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></span>
    <span class="dn-artifact-text"><span class="dn-artifact-title">第三季度经营分析</span><span class="dn-artifact-meta">第 3 版，刚刚更新</span></span>
    <span class="dn-artifact-actions"><button class="dn-button is-sm" type="button">打开</button><button class="dn-icon-button is-sm" type="button" aria-label="下载"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button></span>
  </div>
  <div class="dn-artifact" role="button" tabindex="0">
    <span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg></span>
    <span class="dn-artifact-text"><span class="dn-artifact-title">landing.html</span><span class="dn-artifact-meta"><span class="dn-shimmer-text">正在写第 42 行</span></span></span>
    <span class="dn-artifact-actions"><button class="dn-button is-sm" type="button">打开</button></span>
  </div>
  <div class="dn-preview">
    <div class="dn-preview-head">
      <span class="dn-preview-title">landing.html</span>
      <span class="dn-preview-version"><button class="dn-icon-button" type="button" aria-label="上一个版本"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>版本 2<button class="dn-icon-button" type="button" aria-label="下一个版本"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span>
      <div class="dn-preview-head-end">
        <button class="dn-icon-button" type="button" aria-label="复制"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      </div>
    </div>
    <div class="dn-addressbar">
      <button class="dn-icon-button" type="button" aria-label="刷新"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button>
      <span class="dn-address">http://localhost:5173/landing.html</span>
      <button class="dn-icon-button" type="button" aria-label="在浏览器中打开"><svg class="dn-icon" aria-hidden="true"><use href="#dn-external"/></svg></button>
    </div>
  </div>
</div>
```

图片输出：

```html
<div class="dn-image-grid">
  <div class="dn-image"><div class="dn-image-actions"><button class="dn-icon-button" type="button" aria-label="下载"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button><button class="dn-icon-button" type="button" aria-label="放大查看"><svg class="dn-icon" aria-hidden="true"><use href="#dn-expand"/></svg></button></div></div>
  <div class="dn-image dn-skeleton-block" aria-busy="true"><span class="dn-image-status">正在生成，62%</span></div>
</div>
```

## SwiftUI

`.buttonStyle(.plain)` `Button` 包 `HStack`（`surfaceRaised` + 1pt `line`），Mac/iPad 用 `.inspector`，iPhone 推入新页；网页用 `WKWebView`；图片用 `AsyncImage` 配 `.redacted(reason: .placeholder)` 保持 `.aspectRatio`。

## 不要

- 对话里直接铺整篇文档或网页代码。
- 修改后变更旧卡片版本，或切版本丢滚动位置。
- 窄屏自动弹出面板挡住对话。
- 图片完成时跳动，或加彩色边框、阴影。

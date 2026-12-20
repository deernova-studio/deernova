# 图片库与查看器

图片浏览网格与全屏查看器（相册、设计稿、AI 生成图、附件照片）。含较多文字的条目用[卡片页](cards.md)。

## 区块

### 图片库

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 相册名与数量；右边「上传」和「选择」 | 是 |
| 分组 | 左对齐小字日期分组（「11月14日」） | 图片多时 |
| 网格 | 等大正方缩略图（2–4px 间距）或原比例等高行 | 是 |
| 加载更多 | 滚到底自动接续，位置不跳动 | 图片多时 |

- **缩略图下不放字，同页只用一种排法。** 文件名、尺寸和日期放查看器信息面板；正方形裁切与原比例等高行不混用。
- 悬停显左上勾选框与右上「更多」；选择模式顶栏切为「已选 3 张」与批量操作。网格按显示尺寸加载小图（`srcset`），点开再加载原图。

### 查看器

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 图片 | 原比例放到最大，四周留 `space-6` | 是 |
| 顶部一行 | 左文件名与「3 / 24」，右信息、下载、更多、关闭 | 是 |
| 左右切换 | 两侧箭头按钮及 ← → 键盘切换 | 多张时 |
| 缩略图条 | 底部缩略图条描边标出当前项（不用圆点） | 多张时 |
| 信息面板 | 右侧滑出：拍摄时间、尺寸、大小、所在相册 | 否 |

- 跟随当前主题 `canvas` 配细线按钮（不做强制黑底「影院模式」）；从缩略图放大打开、关闭还原焦点，原图超 1 秒先用放大缩略图垫底。

## 网页

```css
.dn-photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 3px; }
.dn-photos-group { margin: var(--space-5) 0 var(--space-2); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-photos-group:first-child { margin-top: 0; }
.dn-photo { position: relative; aspect-ratio: 1; overflow: hidden; background: var(--surface-sunken); }
.dn-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dn-viewer { position: relative; display: grid; grid-template-rows: var(--toolbar-height) minmax(0, 1fr) auto; height: 100%; background: var(--canvas); }
.dn-viewer-bar { display: flex; align-items: center; gap: var(--space-3); padding: 0 var(--space-2) 0 var(--space-4); }
.dn-viewer-name { min-width: 0; overflow: hidden; color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-viewer-count { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-viewer-bar > :last-child { display: flex; gap: var(--gap-tight); margin-left: auto; }
.dn-viewer-stage { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-rows: minmax(0, 1fr); align-items: center; gap: var(--space-2); min-height: 0; overflow: hidden; padding: var(--space-6) var(--space-2); }
.dn-viewer-stage img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; }
.dn-viewer-strip { display: flex; justify-content: center; gap: var(--space-1); padding: var(--space-2) var(--space-4) var(--space-4); }
.dn-viewer-strip img { width: 44px; height: 44px; border-radius: var(--radius-xs); object-fit: cover; opacity: 0.6; }
.dn-viewer-strip img[aria-current="true"] { outline: 2px solid var(--ink); outline-offset: 1px; opacity: 1; }
@media (max-width: 760px) {
  .dn-photos { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; }
  /* The date stays at the top while its photos scroll under it. */
  .dn-photos-group { position: sticky; top: 0; z-index: 1; margin: 0; padding: var(--space-4) 0 var(--space-2); background: var(--canvas); }
  .dn-viewer-stage { grid-template-columns: minmax(0, 1fr); padding-inline: 0; }
  .dn-viewer-stage > .dn-icon-button, .dn-viewer-strip { display: none; }
}
```

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>设计稿</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="上传"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg></button><button class="dn-button is-plain" type="button">选择</button></div></header>
    <div class="dn-app-content">
      <p class="dn-photos-group">12月3日</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/deernova-studio-icon.png" alt="Deernova Studio 图标"></a><a class="dn-photo" href="#"><img src="assets/deernova-style-icon.webp" alt="Deernova Style 图标"></a><a class="dn-photo" href="#"><img src="assets/handy-pick-icon.webp" alt="Handy Pick 图标"></a><a class="dn-photo" href="#"><img src="assets/milu-walk.webp" alt="麋鹿插画"></a></div>
      <p class="dn-photos-group">11月14日</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="Mac 窗口"></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt="iPhone 列表页和对话页"></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-button-sizes-light.png" alt="iOS 按钮尺寸"></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt="网点插画"></a></div>
    </div>
  </div>
</div>
```

```html
<div class="dn-viewer ex-page is-tall" role="dialog" aria-label="图片查看器">
  <div class="dn-viewer-bar">
    <span class="dn-viewer-name">Mac 窗口</span><span class="dn-viewer-count">3 / 4</span>
    <div><button class="dn-icon-button" type="button" aria-label="信息"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg></button><button class="dn-icon-button" type="button" aria-label="下载"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button><button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
  </div>
  <div class="dn-viewer-stage">
    <button class="dn-icon-button" type="button" aria-label="上一张"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <img src="assets/screens/mac-window-light.png" alt="Mac 窗口：玻璃侧边栏、工具栏和输入框">
    <button class="dn-icon-button" type="button" aria-label="下一张"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
  </div>
  <div class="dn-viewer-strip"><img src="assets/deernova-studio-icon.png" alt=""><img src="assets/milu-walk.webp" alt=""><img src="assets/screens/mac-window-light.png" alt="" aria-current="true"><img src="assets/screens/iphone-screens-light.png" alt=""></div>
</div>
```

### 窄屏和手机浏览器

- 三列网格（2px 间距）、日期吸顶；查看器隐藏箭头与缩略图条改为滑动/缩放/下拉关闭，轻点图片显隐顶栏（仅留关闭和更多）。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- `⌘+` / `⌘−` 调缩略图大小，方向键移动、空格快速预览、`⌃⌘F` 系统全屏，支持与访达双向拖放上传/导出。

```swift
ScrollView { LazyVGrid(columns: [GridItem(.adaptive(minimum: thumbnailSize), spacing: 3)]) { ForEach(photos) { PhotoThumbnail(photo: $0) } } }
    .onKeyPress(.space) { quickLook(selection); return .handled }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="相册"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><span class="dn-sidebar-label">设计稿</span><span class="dn-sidebar-count">24</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><span class="dn-sidebar-label">截图</span><span class="dn-sidebar-count">112</span></a></nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">设计稿</span><button class="dn-glass dn-glass-button" type="button" aria-label="上传"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg></button></div>
    <div class="ex-mac-body"><p class="dn-photos-group">11月14日</p><div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="" style="object-position: 100% 0"></a></div></div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 三列 2pt 间距并支持双指捏合改列数、选择模式划选多张，查看器支持左右滑、双指缩放、下拉关闭与轻点显隐界面。

```swift
ScrollView { LazyVGrid(columns: Array(repeating: GridItem(spacing: 2), count: columns), spacing: 2) { ForEach(photos) { PhotoThumbnail(photo: $0) } } }
    .gesture(MagnifyGesture().onEnded { columns = $0.magnification > 1 ? 2 : 4 })
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-button is-plain is-sm" type="button">选择</button></div>
      <h3 class="ex-ios-large">设计稿</h3>
      <p class="dn-photos-group">11月14日</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="" style="object-position: 100% 0"></a></div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 空相册 | [空状态](../../../deernova-style/references/components/empty-state.md)：「还没有图片」、给「上传」并提示可拖入 |
| 上传中 | 占位插到最前、底部进度条；失败标出给「重试」 |
| 缩略图加载 | `surface-sunken` 方块，不放转圈 |
| 加载失败 | 网格放图片图标；查看器写「这张图片没有加载出来」加「重试」 |
| AI 生成中 | [骨架](../../../deernova-style/references/components/skeleton.md)闪动加左下角进度，完成后淡入 |

## 不要

- 缩略图下放字、加圆角阴影或悬停放大，或同页混用正方形裁切和原比例排法。
- 查看器用圆点代替缩略图条、关闭后跳回顶部、强制黑底，或在图上叠半透明大按钮。
- 缺少键盘/触屏手势，或一打开网格就加载全部原图。

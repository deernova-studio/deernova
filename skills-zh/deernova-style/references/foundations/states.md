# 交互状态

悬停用半透明 `fill-hover`，按下和选中用 `fill-selected`。颜色数值见[设计变量](../tokens.md)的「颜色」。

## 各元素的状态

| 元素 | 悬停 | 按下 | 选中（当前项） |
| --- | --- | --- | --- |
| 文字按钮、图标按钮、工具栏按钮 | `fill-hover` 底，文字与图标从 `ink-secondary` 变 `ink` | `fill-selected` 底 | `fill-selected` 底、`ink`（`aria-pressed`） |
| 次按钮（灰底） | `fill-selected` 上叠一层 `fill-hover` | 再叠一层 `fill-selected` | — |
| 主按钮、实色危险按钮 | 不透明度 `opacity-solid-hover` | 同悬停 | — |
| 浅底危险按钮 | `danger-soft` 上叠一层 `fill-hover` | 叠一层 `fill-selected` | — |
| 列表行、侧边栏项、菜单项、步骤行 | `fill-hover` 底 | `fill-selected` 底 | `fill-selected` 底，字重不变；悬停时不再叠加 |
| 可点的卡片 | 描边 `line` → `line-control`，底色不变 | 同悬停 | `fill-selected` 底，原有 `line` 边线不加深 |
| 分段控件、标签页、折叠标题 | 文字 `ink-secondary` → `ink`，不加底色 | — | 分段控件选中块；标签页 `fill-selected` 底 |
| 本身是 `ink` 的文字链接（字标、页眉产品名） | 变 `ink-secondary` | — | — |
| 正文里的链接 | 下划线从 `line-control` 变文字颜色 | — | — |
| 输入框、下拉选择 | 不变 | — | 不用选中底色；聚焦见下文 |
| 玻璃按钮 | 比命中区小一圈的 `fill-hover` | `fill-selected` | `fill-selected`，图标 `ink` |

## 规则

- **悬停底色只用 `fill-hover`。** 半透明黑（深色主题为白）适配 `canvas`、`surface`、`surface-raised` 与玻璃，不用实色灰。
- **圆角块底色。** 行的悬停/选中底色用 `row-radius` 圆角，且让开该行上下分隔线，仅保留表头与分组标题下方的线（见[表格](../components/table.md)）。
- **三档不叠加。** 悬停最轻，按下等于选中；选中项悬停不变深，按下用 `fill-selected` 替换 `fill-hover`。仅次按钮在原有灰底上叠加。
- **反馈只改颜色。** 只改底色、文字或描边颜色，不加阴影、上浮、加粗或改尺寸。
- **按下仅底色层微缩。** 按钮、图标按钮、发送按钮与可点卡片将底色绘于独立层（Web 用 `::after`），按下时仅该层缩到 `press-scale`（97.5%，`duration-press` 60ms），松开带回弹（`duration-release` 450ms + `ease-release`），文字图标不动。行/侧边栏/菜单项不缩放；悬停和减弱动态效果时不缩放。见[按钮](../components/button.md)。
- **底色贴合可见范围。** 与元素同大、同圆角（`row-radius`、`button-radius`、`menu-radius` 减内边距），列表行左右缩进，不扩到更大命中区。
- **悬停限支持设备。** `:hover` 一律包在 `@media (hover: hover)` 内；触屏 `:active` 立即给 `fill-selected`。
- **过渡对称无延迟。** 在 `duration-instant` 内进出同速切换。
- **禁用无反馈。** 整体降到 `opacity-disabled`，去掉悬停/按下反应，光标恢复默认，保持原位不隐藏。
- **光标。** 可点元素用 `pointer`，输入用 `text`，可拖动用 `grab` / `grabbing`。
- **拖放。** 拖起元素用 `shadow-float`；目标区用 `fill-selected` 或 `line-style-dropzone` 虚线框；列表插序画一条 2px 墨线。

## 聚焦：没有聚焦样式

所有控件聚焦时外观不变：不画焦点环、不换底色、不加阴影、描边或下划线。

| 控件 | 聚焦时 |
| --- | --- |
| 按钮、图标按钮、链接、卡片、开关、复选框、单选、滑块、分段控件、侧边栏项、列表行、选项行 | 外观不变 |
| 输入框、下拉选择、Composer | 外观不变，闪烁光标即提示（出错保持 `danger-soft` 底） |
| 菜单项、`@` / `/` 建议项、命令面板结果 | 方向键选中项铺 `fill-hover`（表示待选项，非聚焦样式）；当前值仍用对勾 |
| 悬停才出现的操作（复制、图片按钮） | Tab 进入该组时照常显示；按钮自身不加聚焦样式 |

全局覆盖浏览器默认焦点圈，SwiftUI 自绘控件加 `.focusEffectDisabled()`。

## Web

全局去掉默认焦点外圈。`.dn-state` 适用于透明底、悬停出底色的元素；`.is-hover` 和 `.is-active` 仅用于文档展示状态：

```css
:focus, :focus-visible { outline: none; }
.dn-state { cursor: pointer; transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) { .dn-state:hover { background-color: var(--fill-hover); color: var(--ink); } }
.dn-state:active, .dn-state.is-active { background-color: var(--fill-selected); }
.dn-state.is-hover { background-color: var(--fill-hover); color: var(--ink); }
.dn-state:is([aria-selected="true"], [aria-current="page"], [aria-current="true"], [aria-pressed="true"]) { background-color: var(--fill-selected); color: var(--ink); }
.dn-state:is(:disabled, [aria-disabled="true"]) { background-color: transparent; opacity: var(--opacity-disabled); cursor: default; }
.dn-state-row { display: flex; align-items: center; height: var(--row-height); padding: 0 var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink-secondary); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); }
```

同一组状态在 `canvas` 和卡片 `surface` 上都成立：

```html
<div class="dn-row is-top">
  <div class="dn-state-list">
    <div class="dn-state dn-state-row">默认</div>
    <div class="dn-state dn-state-row is-hover">悬停（fill-hover）</div>
    <div class="dn-state dn-state-row is-active">按下（fill-selected）</div>
    <div class="dn-state dn-state-row" aria-current="true">选中（fill-selected）</div>
    <div class="dn-state dn-state-row" aria-disabled="true">禁用（opacity-disabled）</div>
  </div>
  <div class="dn-card dn-state-list">
    <div class="dn-state dn-state-row">默认</div>
    <div class="dn-state dn-state-row is-hover">悬停（fill-hover）</div>
    <div class="dn-state dn-state-row is-active">按下（fill-selected）</div>
    <div class="dn-state dn-state-row" aria-current="true">选中（fill-selected）</div>
    <div class="dn-state dn-state-row" aria-disabled="true">禁用（opacity-disabled）</div>
  </div>
</div>
```

## SwiftUI

系统控件（`Button`、`List`、`Menu`、工具栏）保持默认。自绘可点行：

```swift
struct RowButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .frame(maxWidth: .infinity, minHeight: Deernova.rowHeight, alignment: .leading)
            .padding(.horizontal, Deernova.rowPaddingX)
            .background(configuration.isPressed ? Color.fillSelected : .clear,
                        in: .rect(cornerRadius: Deernova.rowRadius))
            .contentShape(.rect)
    }
}

Button(action: open) { Label("周会记录", systemImage: "doc") }
    .buttonStyle(RowButtonStyle())
    .hoverEffect(.highlight)   // iPadOS 接触控板时和系统一致
```

macOS 自绘行用 `.onHover` 切 `fillHover`；iPhone 无悬停。

## 不要

- 用实色灰做悬停底色，或悬停与选中同色。
- 悬停加阴影、上浮、放大、加粗或改变尺寸。
- `:hover` 写在 `@media (hover: hover)` 外面。
- 选中项悬停再叠一层，或禁用元素仍有悬停效果。
- 用外框表示按下选中，或给任何控件加聚焦样式（含浏览器默认外圈）。

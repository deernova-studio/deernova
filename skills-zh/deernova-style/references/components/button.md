# 按钮

按钮执行动作。每屏最多一个主按钮（`accent`：浅色黑底白字，深色白底黑字）。

**需要提供**：动词标签、可选图标、动作，以及加载中与禁用态。

## 变体

- **主按钮** `is-primary`：`accent` 底、`on-accent` 字，一屏最多一个。
- **次按钮**（默认）：`fill-selected` 底、无描边无阴影、`ink` 字。
- **文字按钮** `is-plain`：无底、`ink-secondary` 字、悬停显 `fill-hover`（工具栏、卡片）。
- **危险按钮** `is-danger`：`danger-soft` + `danger`；仅最终[危险确认弹窗](sheet.md)用实色 `is-primary is-danger`（SwiftUI `role: .destructive`）。
- **图标按钮** `dn-icon-button`：无底 `ink-secondary` 图标，必带标签，指针端配 [tooltip](tooltip.md)。

## 尺寸

<!-- tokens:button -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `button-height-sm` | 28 | 30 | 32 | 小按钮的可见高度：列表行、卡片角落里的行内操作。 |
| `button-height-md` | 32 | 36 | 36 | 默认按钮、图标按钮、发送按钮、步骤行的高度。 |
| `button-height-lg` | 36 | 46 | 44 | 大按钮：空状态、引导页；触屏上用作整页唯一的通栏主按钮。 |
| `button-padding-x-sm` | 8 | 12 | 14 | 小按钮左右内边距。上下内边距永远是 0。 |
| `button-padding-x-md` | 12 | 16 | 18 | 默认按钮左右内边距。 |
| `button-padding-x-lg` | 16 | 20 | 24 | 大按钮左右内边距。 |
| `button-font-size-sm` | 12 | 13 | 13 | 小按钮字号。 |
| `button-font-size-md` | 14 | 15 | 14 | 默认按钮字号。 |
| `button-font-size-lg` | 14 | 16 | 15 | 大按钮字号。 |
| `button-font-weight` | 500 | 600 | 500 | 按钮字重。 |
| `button-radius` | 6 | 胶囊 | 胶囊 | 默认和大按钮的圆角：桌面档是 radius-sm，触控档和官网是胶囊。 |
| `button-radius-sm` | 4 | 胶囊 | 胶囊 | 小按钮的圆角。 |
<!-- /tokens -->

- **高度与内边距**：上下内边距 0，行高 1，最小宽 `2 × 高度`；带图标左右各减 `space-1 / 2`（2px）；可见高度小于 `hit-min` 用 `::before` 补足到 `hit-min`（桌面 24，触屏 44）。
- **按位置选**：`is-sm` 用于列表行和卡片角（旁配 `dn-icon-button.is-sm`）；默认（`button-height-md`）用于页面/卡片/顶栏（与输入框同排取 `field-height`）；`is-lg` 用于空状态/引导页（触屏底部加 `is-block` 通栏）；系统栏用原生或[玻璃操作层](glass-controls.md)。

触控尺寸见 `assets/screens/iphone-button-sizes-light.png`。

## 状态

- **悬停/按下**：次按钮叠 `fill-hover`/加深；文字按钮用 `fill-hover`/`fill-selected`；主按钮降为 `opacity-solid-hover`；无聚焦环（[交互状态](../foundations/states.md)）。
- **禁用**：原位 `opacity-disabled`，不响应交互。
- **加载**：`aria-busy="true"` + `<dn-loader name="spinner">`，隐藏占位保宽度和读屏原名。
- **选中**：图标切换用 `aria-pressed="true"`（`fill-selected`、`ink`，悬停不变）。

## 一排按钮

用 `dn-actions` 或 `dn-icon-group`，距上方 `space-4`（见[组合与间距](../foundations/composition.md#按钮排)）：

| 写法 | 用途 |
| --- | --- |
| `dn-actions` | 间距 `gap-stack`，自动换行 |
| `dn-actions is-end` | 靠右（弹窗、表单尾） |
| `dn-actions is-center` | 居中（空状态） |
| `dn-actions is-stack` | 触屏底部通栏：主按钮在最上（HTML 先写取消） |
| `is-apart` | 推到另一端（弹窗「删除」「放弃修改」） |
| `dn-icon-group` | 图标组，间距 `gap-tight`（桌面 2，触控 8） |

同排等高、最多一主按钮，超三项收入「更多」。

## Web

```css
.dn-button {
  position: relative;
  isolation: isolate; /* 底色层 ::after 画在文字下面、页面上面 */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-inline);
  height: var(--button-height-md);
  padding: 0 var(--button-padding-x-md); /* 上下永远是 0：高度只由 height 决定 */
  border: 0;
  border-radius: var(--button-radius);
  background: none;
  color: var(--ink);
  font: calc(var(--button-font-weight) + var(--weight-shift)) var(--button-font-size-md)/1 var(--font-sans); /* 行高 1，不继承页面行高；深色主题字重减 40 */
  min-width: calc(var(--button-height-md) * 2); /* 两个字的中文标签也像一个按钮 */
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: color var(--duration-instant) var(--ease-standard), opacity var(--duration-instant) var(--ease-standard);
}
.dn-button:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-md) - var(--space-1) / 2); } /* 图标那一侧看起来更空，收一点 */
.dn-button:disabled, .dn-icon-button:disabled { opacity: var(--opacity-disabled); cursor: default; pointer-events: none; }

.dn-button.is-primary { color: var(--on-accent); }
.dn-button.is-primary::after { background-color: var(--accent); }
@media (hover: hover) { .dn-button.is-primary:hover:not(:disabled) { opacity: var(--opacity-solid-hover); } }
.dn-button.is-primary:active:not(:disabled) { opacity: var(--opacity-solid-hover); }
.dn-button.is-plain { color: var(--ink-secondary); }
.dn-button.is-plain::after { background-color: transparent; }
@media (hover: hover) { .dn-button.is-plain:hover:not(:disabled) { color: var(--ink); } }
.dn-button.is-plain:active:not(:disabled) { color: var(--ink); }
.dn-button.is-danger { color: var(--danger); }
.dn-button.is-danger::after { background-color: var(--danger-soft); }
.dn-button.is-primary.is-danger { color: var(--on-accent); }
.dn-button.is-primary.is-danger::after { background-color: var(--danger); }

.dn-button.is-sm { height: var(--button-height-sm); min-width: calc(var(--button-height-sm) * 2); padding: 0 var(--button-padding-x-sm); border-radius: var(--button-radius-sm); font-size: var(--button-font-size-sm); }
.dn-button.is-sm:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-sm) - var(--space-1) / 2); }
.dn-button.is-lg { height: var(--button-height-lg); min-width: calc(var(--button-height-lg) * 2); padding: 0 var(--button-padding-x-lg); font-size: var(--button-font-size-lg); }
.dn-button.is-lg:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-lg) - var(--space-1) / 2); }
.dn-button.is-block { width: 100%; }
.dn-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }

/* 加载：标签和图标变透明但仍占位，转圈画在正中，用这个按钮自己的文字颜色 */
.dn-button[aria-busy="true"] { pointer-events: none; }
.dn-button[aria-busy="true"]:disabled { opacity: 1; }
.dn-button[aria-busy="true"] > :not(dn-loader) { visibility: hidden; }
.dn-button[aria-busy="true"] > dn-loader { position: absolute; inset: 0; width: var(--icon-size-sm); height: var(--icon-size-sm); margin: auto; color: inherit; }
.dn-button[aria-busy="true"] { -webkit-text-fill-color: transparent; }
.dn-button[aria-busy="true"] > dn-loader { -webkit-text-fill-color: initial; }

.dn-icon-button {
  position: relative;
  isolation: isolate;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--button-height-md);
  height: var(--button-height-md);
  padding: 0;
  border: 0;
  border-radius: var(--button-radius);
  background: none;
  color: var(--ink-secondary);
  cursor: pointer;
  transition: color var(--duration-instant) var(--ease-standard);
}
/* Beside a small button in a table cell or card corner, so the pair shares one height */
.dn-icon-button.is-sm { width: var(--button-height-sm); height: var(--button-height-sm); }
@media (hover: hover) { .dn-icon-button:hover { color: var(--ink); } }
.dn-icon-button:active { color: var(--ink); }
.dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-icon-button[aria-pressed="true"]::after { background-color: var(--fill-selected); }
@media (hover: hover) { .dn-icon-button[aria-pressed="true"]:hover::after { background-color: var(--fill-selected); } }

/* 一排按钮和图标按钮组 */
.dn-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); }
.dn-actions.is-end { justify-content: flex-end; }
.dn-actions.is-center { justify-content: center; }
.dn-actions > .is-apart { margin-inline-end: auto; }
.dn-actions.is-stack { flex-direction: column-reverse; align-items: stretch; }
.dn-icon-group { display: flex; align-items: center; gap: var(--gap-tight); }

/* 底色层：按钮的底色画在 ::after 上，悬停和按下只改它。按下时只有它缩到 press-scale，
   文字和图标不动；按下 60ms 跟手，松开 450ms 带回弹。 */
.dn-button::after, .dn-icon-button::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background-color: var(--fill-selected);
  transition: background-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release);
}
.dn-icon-button::after { background-color: transparent; }
@media (hover: hover) {
  .dn-button:hover:not(:disabled)::after { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); }
  .dn-button.is-primary:hover::after, .dn-button.is-primary.is-danger:hover::after { background-image: none; }
  .dn-button.is-plain:hover:not(:disabled)::after, .dn-icon-button:hover::after { background-color: var(--fill-hover); background-image: none; }
}
.dn-button:active:not(:disabled)::after { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-button.is-primary:active::after { background-image: none; }
.dn-button.is-plain:active:not(:disabled)::after, .dn-icon-button:active::after { background-color: var(--fill-selected); background-image: none; }
@media (prefers-reduced-motion: no-preference) {
  :is(.dn-button, .dn-icon-button):active:not(:disabled)::after {
    transform: scale(var(--press-scale));
    transition: background-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard);
  }
}

/* 点击区域：可见尺寸不变，用透明的伪元素把可点范围撑到 hit-min。
   不要用 padding 补：padding 在背景里面，会把可见的按钮一起撑大。 */
.dn-button::before, .dn-icon-button::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--hit-min));
  height: max(100%, var(--hit-min));
  transform: translate(-50%, -50%);
}
```

```html
<div class="dn-stack">
<div class="dn-actions">
  <button class="dn-button is-primary" type="button">保存</button>
  <button class="dn-button" type="button">取消</button>
  <button class="dn-button is-plain" type="button">跳过</button>
  <button class="dn-button is-danger" type="button">删除</button>
  <button class="dn-button is-primary" type="button" disabled>保存</button>
  <button class="dn-icon-button" type="button" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
</div>
<div class="dn-actions">
  <button class="dn-button is-sm" type="button">获取</button>
  <button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建笔记</button>
  <button class="dn-button is-primary is-lg" type="button">创建账号</button>
</div>
</div>
```

## SwiftUI

macOS 用 `.controlSize(.regular)`（24pt）；iOS 在 `.buttonStyle` 后补点击区域：

```swift
Button("保存") { save() }
    .buttonStyle(.borderedProminent)       // 主按钮，颜色跟随 .tint(.brandAccent)
Button("取消", role: .cancel) { dismiss() }
    .buttonStyle(.bordered)
Button("删除", role: .destructive) { delete() }

// iOS 默认按钮：看起来 36pt，点击区域补足到 44pt
Button("继续") { next() }
    .font(.subheadline.weight(.semibold))
    .buttonStyle(.borderedProminent)
    .buttonBorderShape(.capsule)
    .controlSize(.regular)
    .padding(.vertical, (Deernova.hitMin - Deernova.buttonHeightMd) / 2) // 写在 buttonStyle 之后，是透明的
    .contentShape(.rect)

// iOS 底部通栏主按钮
Button { start() } label: {
    Text("创建账号").font(.callout.weight(.semibold))
        .frame(maxWidth: .infinity, minHeight: Deernova.buttonHeightLg)
}
.buttonStyle(.borderedProminent)
.buttonBorderShape(.capsule)

// 加载中：宽度不变，标签换成转圈
Button { save() } label: {
    ZStack { Text("保存").opacity(isSaving ? 0 : 1); if isSaving { ProgressView() } }
}
```

玻璃层用 `.glassProminent` / `.glass`（[玻璃操作层](glass-controls.md)）；仅自绘按钮套 `DeernovaPressStyle`：

```swift
struct DeernovaPressStyle: ButtonStyle {
    var fill: Color = .clear              // 平时的底色：次按钮 .fillSelected，图标按钮 .clear
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    func makeBody(configuration: Configuration) -> some View {
        let pressed = configuration.isPressed && !reduceMotion
        configuration.label
            .background {
                RoundedRectangle(cornerRadius: Deernova.buttonRadius)
                    .fill(configuration.isPressed ? Color.fillSelected : fill)
                    .scaleEffect(pressed ? Deernova.pressScale : 1)
                    .animation(pressed ? .easeOut(duration: Deernova.durationPress)
                                       : .spring(duration: Deernova.durationRelease, bounce: 0.3),
                               value: pressed)
            }
    }
}
```

## 不要

- 用上下内边距撑高、继承行高或为凑 44 把可见高度做成 44。
- 给次按钮加描边/阴影、放两个主按钮，或用「确定」「OK」作标签。
- 把官网胶囊搬进应用、不走 `dn-actions`/`dn-icon-group`，或加载时改宽。

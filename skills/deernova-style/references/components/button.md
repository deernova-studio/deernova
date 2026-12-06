# 按钮

按钮执行一个动作。每个视图最多一个主按钮（`accent` 填充：浅色主题黑底白字，深色主题白底黑字），用来完成这一屏存在的理由。

**需要提供**：标签（动词开头）、可选的图标、点击动作；加载中和禁用状态。

## 变体

- **主按钮** `is-primary`：`accent` 底、`on-accent` 字。保存、发送、购买这类关键动作，一屏最多一个。
- **次按钮**（默认）：`fill-selected` 灰底、无描边、无阴影、`ink` 字。半透明的灰底放在任何纸面上都成立。
- **文字按钮** `is-plain`：无底，`ink-secondary` 字，悬停时出现 `fill-hover`。工具栏和卡片里的次要操作。
- **危险按钮** `is-danger`：`danger-soft` 底、`danger` 字。只有在最终的[危险确认弹窗](sheet.md)里，才用实色的危险样式 `is-primary is-danger`：`danger` 底、`on-accent` 字（SwiftUI 的 `role: .destructive`）。
- **图标按钮** `dn-icon-button`：只有图标，无底，`ink-secondary`，必须有无障碍标签；有鼠标或触控板时用 [tooltip](tooltip.md) 显示它的名称。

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

高度只由 `button-height-*` 决定：**上下内边距为 0，文字行高为 1**。按钮里的文字不能继承页面的行高，否则按钮会跟着页面行高变高。

**最小宽度是高度的 2 倍**（桌面默认按钮 64）。中文按钮常常只有两个字，「保存」「取消」只靠左右内边距会窄得接近正方形，一排里长短不齐；最小宽度让短标签也像一个按钮，长标签不受影响。

**带图标时左右内边距各少 2**（`space-1` 的一半）。图标的笔画比文字轻、四周留白多，同样的内边距会让图标那一侧看起来更空。

可见高度小于 `hit-min` 时（触控档的 30 和 36），点击区域用透明的命中区补足到 44，可见的按钮不变大。

**怎么选尺寸**：按按钮所在的位置定，不随意挑。

- 列表行、卡片角落里的行内操作（获取、关注、打开）→ 小号 `is-sm`。
- 页面和卡片里的普通按钮，包括并排的两个按钮（以后再说 / 开启）→ 默认。
- 顶栏、工具行（搜索框、筛选、视图切换排在一起的那一行）→ 默认。顶栏标题、图标按钮、分段控件都是 `button-height-md`，文字按钮也用默认尺寸，不用 `is-sm`。
- **同一行的控件一样高。** 按钮、图标按钮、分段控件、输入框排在一行时用同一个高度：小按钮旁边的图标按钮加 `is-sm`；按钮跟输入框同排时用输入框的高度 `field-height`（桌面两者都是 32，触屏输入框更高）。
- 空状态、引导页的操作 → 大号 `is-lg`。触屏上整页唯一的底部主操作（登录、订阅、创建账号）用大号加 `is-block` 通栏，一屏最多一个。
- 导航栏、标签栏、工具栏里的按钮 → 用系统控件或[玻璃操作层](glass-controls.md)，不自己设尺寸。

触控档比桌面档大是有意的：手指比鼠标指针粗。三种尺寸放在手机里的样子见 `assets/screens/iphone-button-sizes-light.png`。

## 状态

- 悬停：次按钮在灰底上再叠一层 `fill-hover`，文字按钮出现 `fill-hover`，主按钮不透明度降到 `opacity-solid-hover`。
- 按下：次按钮灰底加深，文字按钮用 `fill-selected`，主按钮用 `opacity-solid-hover`；不添加描边或外圈。
- 焦点：没有聚焦样式。用键盘 Tab 到按钮上、用鼠标点击，外观都不变（见[交互状态](../foundations/states.md)）。
- 禁用：`opacity-disabled`，保持原位，不隐藏，悬停和按下都没有反应。图标按钮也一样。
- 加载：加 `aria-busy="true"`，在按钮里放 `<dn-loader name="spinner">`。标签和图标变透明但仍占位，转圈画在正中，颜色和这个按钮的文字一样（主按钮上是 `on-accent`），所以按钮宽度不变、读屏仍然读出原来的名字。加载中不再响应点击，也不显示成禁用的半透明。
- 选中：可以切换的图标按钮（显示或隐藏侧面板、置顶）用 `aria-pressed="true"` 表示打开，样子是 `fill-selected` 底、`ink` 图标；选中后悬停不再加深。

## 一排按钮

几个按钮放在一起时用 `dn-actions`，图标按钮成组时用 `dn-icon-group`，不要每个组件各写一套间距。靠哪边、谁在前、离上面的内容多远，按[组合与间距](../foundations/composition.md#按钮排)来：

| 写法 | 用在哪里 |
| --- | --- |
| `dn-actions` | 一排按钮，间距 `gap-stack`，放不下时换行 |
| `dn-actions is-end` | 靠右：弹窗、表单页末尾 |
| `dn-actions is-center` | 居中：空状态 |
| `dn-actions is-stack` | 触屏的底部按钮：通栏、一行一个，主按钮显示在最上面（HTML 里仍然先写取消，再写主按钮） |
| 给其中一个按钮加 `is-apart` | 这个按钮单独靠到另一头：弹窗里的「删除」「放弃修改」放在最左边，和取消、保存隔开 |
| `dn-icon-group` | 图标按钮组：工具栏、消息操作行，间距 `gap-tight`（桌面 2，触屏 8） |

- 一排里同一档高度、最多一个主按钮；超过三个，把次要的收进「更多」菜单。
- 按钮排离上面的内容 `space-4`；在弹窗、表单、Composer 里按各自组件的规定。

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

macOS 直接用系统按钮，`.controlSize(.regular)` 就是 24pt。iOS 的可见高度和点击区域分开处理。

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

放在玻璃层上时改用 `.glassProminent` / `.glass`，见 [玻璃操作层](glass-controls.md)。

系统按钮自带按下反馈，不要再加缩放。只有自己写 `ButtonStyle` 的按钮（例如内容区里自绘的图标按钮）才补上：和 Web 一样只缩底色，标签不动；按下快，松开带回弹。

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

- 用上下内边距撑出按钮高度，或让按钮继承页面的行高。
- 为了凑 44 点击区域把可见的按钮做成 44 高。
- 给次按钮加描边和阴影（它是一块灰底，不是浮起来的卡片）。
- 一个视图里放两个主按钮；为了强调把次要按钮也做成黑底。
- 用「确定」「OK」做标签；按钮里写一整句话。
- 把官网的胶囊大按钮搬进应用界面。
- 每个组件自己写一排按钮的间距（2px、4px、12px……）；用 `dn-actions` 和 `dn-icon-group`。
- 加载时把标签换成「正在保存…」让按钮变宽，或者加载时显示成禁用的样子。

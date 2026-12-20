# 头像与标记

圆形**头像** `dn-avatar` 代表人，方形带框**标记** `dn-mark` 代表智能体、工作区、连接、项目，多人叠放用 `dn-avatar-stack`。全站统一从这里取档。

**需要提供**：人名（首字或照片）、对象名（首字）或线性图标，以及所在位置。

## 尺寸

尺寸全部来自按钮与图标变量，不另写 `width` / `height`。

| 档位 | 写法 | 变量 | 桌面 | 触控 | 舒展 | 用在 |
| --- | --- | --- | --- | --- | --- | --- |
| 小 | `dn-avatar is-sm` | `icon-size-lg` | 20 | 24 | 24 | 行内、菜单、叠放、在看 |
| 默认 | `dn-avatar` | `button-height-sm` | 28 | 30 | 32 | 单行：侧栏账号、列表、选择 |
| 大 | `dn-avatar is-lg` | `button-height-md` | 32 | 36 | 36 | 双行：`is-tall` 表格、平铺列表、评论 |
| 特大 | `dn-avatar is-xl` | 2 × `button-height-md` | 64 | 72 | 72 | 个人主页顶部 |
| 大标记 | `dn-mark is-lg` | 1.5 × `button-height-md` | 48 | 54 | 54 | 详情页顶部 |
| 标记 | `dn-mark` | `button-height-md` | 32 | 36 | 36 | 双行：智能体/连接/工作区 |
| 小标记 | `dn-mark is-sm` | `button-height-sm` | 28 | 30 | 32 | 单行 |

[菜单](menu.md)项占 `icon-size-lg`（桌面 20），圆角用 `radius-xs`。

- **按行数选档**：单行配小/默认，双行配大。
- **头像**：`fill-selected` 底、`ink` 字或无框照片。**标记**：`surface` 底、1px `line`、`radius-sm`，配 display 字或 `icon-size-md` 图标。
- **叠放**：最多 3 个压 `space-1`（外圈 2px `canvas`）；溢出 `+2` 用 `surface-sunken` + `ink-secondary`。
- **无障碍**：旁有文字加 `aria-hidden="true"`；纯头像处用 `role="img"` + `aria-label`。

## Web

```css
.dn-avatar { display: grid; place-items: center; flex: none; width: var(--button-height-sm); height: var(--button-height-sm); overflow: hidden; border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-avatar > img { width: 100%; height: 100%; object-fit: cover; }
.dn-avatar.is-sm { width: var(--icon-size-lg); height: var(--icon-size-lg); font-size: var(--type-caption-size); }
.dn-avatar.is-lg { width: var(--button-height-md); height: var(--button-height-md); font-size: var(--type-footnote-size); }
.dn-avatar.is-xl { width: calc(var(--button-height-md) * 2); height: calc(var(--button-height-md) * 2); font: var(--weight-semibold) var(--type-title-size)/1 var(--font-display); }
.dn-mark { display: grid; place-items: center; flex: none; width: var(--button-height-md); height: var(--button-height-md); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-sm); background: var(--surface); color: var(--ink); font: var(--weight-semibold) var(--type-headline-size)/1 var(--font-display); }
.dn-mark > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-mark.is-sm { width: var(--button-height-sm); height: var(--button-height-sm); font-size: var(--type-footnote-size); }
.dn-mark.is-lg { width: calc(var(--button-height-md) * 1.5); height: calc(var(--button-height-md) * 1.5); font-size: var(--type-title-size); }
.dn-mark.is-lg > .dn-icon { width: var(--icon-size-lg); height: var(--icon-size-lg); }
.dn-avatar-stack { display: flex; align-items: center; }
.dn-avatar-stack > .dn-avatar { box-shadow: 0 0 0 2px var(--canvas); }
.dn-avatar-stack > .dn-avatar + .dn-avatar { margin-left: calc(-1 * var(--space-1)); }
.dn-avatar-stack > .dn-avatar.is-more { background: var(--surface-sunken); color: var(--ink-secondary); }
```

档位、标记与叠放：

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar is-sm" aria-hidden="true">林</span><span class="dn-avatar" aria-hidden="true">林</span><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-avatar is-xl" aria-hidden="true">林</span></div>
  <div class="dn-row"><span class="dn-mark is-sm" aria-hidden="true">票</span><span class="dn-mark" aria-hidden="true">票</span><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-avatar-stack" role="img" aria-label="沈遥、周舟和另外 2 人正在看"><span class="dn-avatar is-sm">沈</span><span class="dn-avatar is-sm">周</span><span class="dn-avatar is-sm is-more">+2</span></span></div>
</div>
```

按行数选档：

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar" aria-hidden="true">周</span><span>周舟</span></div>
  <div class="dn-row"><span class="dn-avatar is-lg" aria-hidden="true">沈</span><span class="dn-item-text"><span class="dn-item-title">沈遥</span><span class="dn-item-detail">shen@example.com</span></span></div>
</div>
```

## SwiftUI

复用同套变量：

```swift
struct Avatar: View {
    enum Size { case small, regular, large, extraLarge }
    let name: String
    var size: Size = .regular

    private var side: CGFloat {
        switch size {
        case .small: Deernova.iconSizeLg
        case .regular: Deernova.buttonHeightSm
        case .large: Deernova.buttonHeightMd
        case .extraLarge: Deernova.buttonHeightMd * 2
        }
    }

    var body: some View {
        Text(name.prefix(1))
            .font(.caption.weight(.medium))
            .frame(width: side, height: side)
            .background(Color.fillSelected, in: .circle)
            .accessibilityHidden(true)   // 名字写在旁边的文字里
    }
}
```

单行用 `Label { Text(name) } icon: { Avatar(name: name) }`，双行用 `.large`。

## 不要

- 另写固定尺寸（32、40、48）或同位置混用档位。
- 单行配大头像，或双行旁配小头像。
- 对象用圆头像、人用方标记，或按人加彩色底。

# 头像与标记

代表一个人或一个东西的小方块：人用圆形的**头像** `dn-avatar`，智能体、工作区、连接、项目这类东西用方形带框的**标记** `dn-mark`，几个人叠在一起用 `dn-avatar-stack`。全站只有这一套，侧边栏、表格、列表、评论、信息流里的头像都按这里取尺寸。

**需要提供**：人的名字（取一个字，或者头像图片）；东西的名字（取一个字）或一个线性图标；放在哪里，由此决定用哪一档。

## 尺寸

尺寸只有下面几档，都来自按钮和图标的设计变量，跟着密度变；页面里不要另写 `width` 和 `height`。

| 档位 | 写法 | 设计变量 | 桌面 | 触控 | 舒展 | 用在 |
| --- | --- | --- | --- | --- | --- | --- |
| 小 | `dn-avatar is-sm` | `icon-size-lg` | 20 | 24 | 24 | 挤在一行文字里（「沈遥 评论了」）、菜单项、叠放的头像、顶栏里谁在看 |
| 默认 | `dn-avatar` | `button-height-sm` | 28 | 30 | 32 | 旁边只有一行字：侧边栏底部的账号、单行的表格行和列表行、成员选择器 |
| 大 | `dn-avatar is-lg` | `button-height-md` | 32 | 36 | 36 | 旁边是两行字（名字加邮箱、作者加时间）：两行的表格行（`is-tall`）、平铺列表的行、评论和信息流的作者 |
| 特大 | `dn-avatar is-xl` | 2 × `button-height-md` | 64 | 72 | 72 | 只用在个人主页顶上 |
| 大标记 | `dn-mark is-lg` | 1.5 × `button-height-md` | 48 | 54 | 54 | 详情页顶上，旁边是标题加一行说明（连接详情、智能体详情） |
| 标记 | `dn-mark` | `button-height-md` | 32 | 36 | 36 | 旁边是两行字：智能体、连接、工作区的列表和表格 |
| 小标记 | `dn-mark is-sm` | `button-height-sm` | 28 | 30 | 32 | 旁边只有一行字 |

菜单项里的头像和标记都占图标那一格，边长 `icon-size-lg`（桌面 20），圆角换成 `radius-xs`，写法见[菜单](menu.md)；只有这里的标记可以小于小标记。

- **按旁边的文字有几行选档，不按「看起来统一」选。** 一行字配默认档或小档；两行字配大档。单行的表格行里全用大档，头像比文字高出一截，行显得又大又空。
- 头像：`fill-selected` 底、`ink` 字，取名字的一个字（中文取姓或名的第一个字，英文取首字母）；有照片时用照片铺满圆形，不加描边。
- 标记：`surface` 底、1px `line` 描边、`radius-sm`；里面是一个 display 字族的字，或者一个 `icon-size-md` 的线性图标，和人的圆形头像一眼分得开。
- 叠放：最多三个，每个压住前一个 `space-1`，外圈一道 2px 的底色把它们分开；多出来的放在最后，写「+2」，`surface-sunken` 底、`ink-secondary` 字。
- 头像只是装饰时加 `aria-hidden="true"`，名字写在旁边的文字里；只有头像、没有名字的地方（叠放、顶栏里谁在看）用 `role="img"` 和 `aria-label` 写出名字。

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

四档头像和两档标记，以及叠放：

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar is-sm" aria-hidden="true">林</span><span class="dn-avatar" aria-hidden="true">林</span><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-avatar is-xl" aria-hidden="true">林</span></div>
  <div class="dn-row"><span class="dn-mark is-sm" aria-hidden="true">票</span><span class="dn-mark" aria-hidden="true">票</span><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-avatar-stack" role="img" aria-label="沈遥、周舟和另外 2 人正在看"><span class="dn-avatar is-sm">沈</span><span class="dn-avatar is-sm">周</span><span class="dn-avatar is-sm is-more">+2</span></span></div>
</div>
```

按旁边的文字选档：一行字用默认档，两行字用大档。

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar" aria-hidden="true">周</span><span>周舟</span></div>
  <div class="dn-row"><span class="dn-avatar is-lg" aria-hidden="true">沈</span><span class="dn-item-text"><span class="dn-item-title">沈遥</span><span class="dn-item-detail">shen@example.com</span></span></div>
</div>
```

## SwiftUI

头像是一个圆，标记是一个圆角方块；边长用同样几档设计变量，不在页面里另写数字。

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

列表行里的人用 `Label { Text(name) } icon: { Avatar(name: name) }`；两行字（名字加邮箱）时用 `.large`。

## 不要

- 页面里另写头像的宽高（32、40、48），或者同一页里同一种位置用了不同的档。
- 单行的表格行、列表行用大档头像；两行字旁边用小档头像。
- 给智能体、工作区这类东西用圆形头像，或者给人用方形标记。
- 头像加彩色底、每个人一个颜色。

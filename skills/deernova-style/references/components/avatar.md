# Avatars & Marks

Circular **avatars** (`dn-avatar`) for people, rounded-square **marks** (`dn-mark`) for agents/workspaces/connections/projects, and overlapping **stacks** (`dn-avatar-stack`). Every surface pulls sizes from this table.

**Inputs**: person name (initial or photo), object name (initial) or stroke icon, and placement tier.

## Sizes

Sizes come strictly from button/icon tokens; never hardcode custom `width` or `height`.

| Tier | Class | Token | Desktop | Touch | Comfortable | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| Small | `dn-avatar is-sm` | `icon-size-lg` | 20 | 24 | 24 | Inline mentions, menus, stacks, presence |
| Default | `dn-avatar` | `button-height-sm` | 28 | 30 | 32 | 1-line rows: sidebar account, tables, pickers |
| Large | `dn-avatar is-lg` | `button-height-md` | 32 | 36 | 36 | 2-line rows: `is-tall` tables, flat lists, comments |
| XL | `dn-avatar is-xl` | 2 × `button-height-md` | 64 | 72 | 72 | Profile headers only |
| Large mark | `dn-mark is-lg` | 1.5 × `button-height-md` | 48 | 54 | 54 | Detail headers with subtitle |
| Mark | `dn-mark` | `button-height-md` | 32 | 36 | 36 | 2-line rows: agents, connections, workspaces |
| Small mark | `dn-mark is-sm` | `button-height-sm` | 28 | 30 | 32 | 1-line rows |

In [menus](menu.md), both use the `icon-size-lg` slot (20px desktop) with `radius-xs`.

- **Pick by line count**: 1 line → small/default; 2 lines → large.
- **Avatar**: `fill-selected` + `ink` initial, or borderless `cover` photo. **Mark**: `surface` + 1px `line` + `radius-sm`, `font-display` initial or `icon-size-md` icon.
- **Stack**: max 3 overlapping by `space-1` (2px `canvas` ring); overflow (`+2`) uses `surface-sunken` + `ink-secondary`.
- **A11y**: `aria-hidden="true"` beside text; `role="img"` + `aria-label` when standalone.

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

Sizes, marks, and stack:

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar is-sm" aria-hidden="true">M</span><span class="dn-avatar" aria-hidden="true">M</span><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-avatar is-xl" aria-hidden="true">M</span></div>
  <div class="dn-row"><span class="dn-mark is-sm" aria-hidden="true">N</span><span class="dn-mark" aria-hidden="true">N</span><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-avatar-stack" role="img" aria-label="Maya, Leo, and 2 others viewing"><span class="dn-avatar is-sm">M</span><span class="dn-avatar is-sm">L</span><span class="dn-avatar is-sm is-more">+2</span></span></div>
</div>
```

Match tier to line count:

```html
<div class="dn-stack">
  <div class="dn-row"><span class="dn-avatar" aria-hidden="true">L</span><span>Leo Park</span></div>
  <div class="dn-row"><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-item-text"><span class="dn-item-title">Maya Lin</span><span class="dn-item-detail">maya@example.com</span></span></div>
</div>
```

## SwiftUI

Share the same token sizes across avatars and marks:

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
            .accessibilityHidden(true)   // Name appears in adjacent text
    }
}
```

Use `Label { Text(name) } icon: { Avatar(name: name) }` for 1-line rows, `.large` for 2-line rows.

## Don'ts

- Hardcode custom sizes (`32`, `40`, `48`) or mix tiers in identical slots.
- Pair large avatars with 1-line rows or small avatars with 2-line rows.
- Use circles for agents/workspaces, squares for people, or per-user colors.

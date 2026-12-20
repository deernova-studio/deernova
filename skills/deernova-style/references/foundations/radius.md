# Corner Radius

Fixed radius scale; each component selects a step via its `*-radius` token per density. Values live under "Radius" and "Component Sizing" in [Tokens](../tokens.md).

## Scale

| Token | Value | Typical Use |
| --- | --- | --- |
| `radius-xs` | 4 | Tags, checkboxes, small buttons |
| `radius-sm` | 6 | Desktop buttons, inputs, toolbar icon buttons |
| `radius-md` | 8 | Sidebar selection, code blocks, menus |
| `radius-lg` | 12 | Cards, user message bubbles, grouped lists, task lists |
| `radius-xl` | 24 | Bottom sheets, single-line Touch Composer |
| `radius-full` | 999 | Pills and circles: Touch buttons, glass buttons, status dots |

## By Density

- **Desktop** (Web app, macOS content): 6 for buttons/inputs, 8 for sidebar selection, 10 for banners, 12 for cards/bubbles/task lists, 14 for Composer.
- **Touch** (iOS, iPadOS, Web touch): pill buttons, 12 for cards/grouped lists, 24 for bottom sheets.
- **Comfortable** (Website & Docs): pill buttons, 12 for cards.

Use component tokens (`button-radius`, `field-radius`, `row-radius`, `banner-radius`, `card-radius`, `composer-radius`, `sheet-radius`) directly instead of platform branches.

## Concentricity

Nested corners stay concentric: `inner = outer - padding` (e.g., segmented track `6` minus `2` padding = `4`). In SwiftUI, use `ConcentricRectangle()` so inner layers adjust automatically.

## Don'ts

- Mix unrelated radii on one screen.
- Give nested containers the same radius as their outer container.

# Elevation & Shadows

Shadows show hierarchy, never decoration. Values: [Tokens](../tokens.md) (Shadows & Z-Index).

| Layer | Elements | Shadow | Z-Index |
| --- | --- | --- | --- |
| 0 Surface | `canvas`, `surface`, 1px-bordered sidebar, header, blocks, cards | None | Default |
| 1 Control depth | Segmented thumb, switch knob | `shadow-control` | Default |
| 2 Floating | Composer, menus, sheets, floating panels | `shadow-float` | `z-dropdown`, `z-overlay` |
| Glass | SwiftUI toolbars, tab bars, FABs; site header | System glass; site `shadow-glass` | `z-sticky` |
| Toast | Toasts | Web: `shadow-float` (opaque); Native: system glass | `z-toast` |
| Tooltip | Tooltips, hover cards | `shadow-float` | `z-tooltip` |

- Cards cast no shadow; `line` and luminance separate them.
- Web app headers are opaque (`z-sticky`, bottom `stroke-line`, no shadow).
- Dim behind sheets with `scrim`.
- Use only these z-index tokens (never `9999`); SwiftUI delegates stacking to `sheet`, `popover`, `overlay`.
- Dark tokens raise shadow opacity for visibility.
- Focused inputs cast no shadow; pressed buttons shift fill only.

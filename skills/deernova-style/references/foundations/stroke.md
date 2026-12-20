# Stroke & Lines

Lines replace shadows for grouping. Values live under "Stroke Width" and "Line Style" in [Tokens](../tokens.md).

## Stroke Width

| Token | Value | Usage |
| --- | --- | --- |
| `stroke-line` | 1px | Dividers, cards, inputs, sidebar and top-bar edges |
| `stroke-control` | 1px | Custom controls needing explicit bounds (not fields or active states) |
| `icon-stroke` | 1.75 | Web line-icon stroke on a 24×24 viewBox |

- Keep lines at crisp 1px (2 physical pixels on Retina).
- Pair `stroke-control` with `line-control` for bounded controls; pair `stroke-line` with `line` for dividers, inputs, dropdowns, and Composer.
- Never draw focus rings (see [Interaction States](states.md)).
- In SwiftUI, draw custom borders (cards, Composer, task lists) at 1pt; leave `Divider()` and `List` separators at system defaults.

## Line Style

| Token | Value | Usage |
| --- | --- | --- |
| `line-style-divider` | solid | Dividers, cards, structural borders |
| `line-style-dropzone` | dashed | Drop zones and add-item placeholders |
| `line-dash` | 4 4 | SVG `stroke-dasharray` (Web only) |
| `line-cap` / `line-join` | round | Line caps and joins on icons and custom paths |

- Reserve dashed borders strictly for empty drop zones and placeholders, never for dividers or decoration.
- Use round caps and joins on all icons and drawn paths.

## Rules

- Place one line between sidebar and content, and one below the top bar. Inset list dividers to align with row text start.
- Never stack double lines or thicken strokes for emphasis.
- Cards use a 1px `line` border with no shadow, keeping `line` even when selected (selection uses background fill).

# Spacing

Built on a compact 4pt grid. Hierarchy comes from spacing rather than extra borders or boxes. Values live under "Spacing" in [Tokens](../tokens.md).

## Scale & Semantic Gaps

Fixed steps run from `space-1` (4) to `space-16` (64); everyday layout mostly uses `space-1`–`space-4`.

Prefer density-aware semantic tokens in code. Separate content blocks, tool rows, and cards by `space-4` (16), and chat turns by `space-6` (24) per [Messages](../components/message.md).

| Token | Usage |
| --- | --- |
| `gap-inline` | Between icon and text in a row or button |
| `gap-tight` | Between grouped icon buttons (toolbars, message actions) |
| `gap-stack` | Between adjacent items in a group (card paragraphs, button rows) |
| `gap-field` | Between form fields; double between form sections |
| `gap-group` | Between sections or setting groups (at least 2× `gap-stack`) |
| `page-margin` | Horizontal page and content-area margin |

Internal padding lives in each component doc; component relationships and button spacing live in [Composition & Spacing](composition.md).

## Rules

- Keep inter-group gaps at least 2× intra-group gaps.
- Size single-line controls via height tokens (`button-height-*`, `field-height`, `row-height`), not vertical padding. Reserve vertical padding for multi-line containers (cards, banners, Composer).
- Keep controls on the same row at one height tier.
- Group with 1px dividers and measured whitespace — avoid oversized gaps or wrapping every group in a card.

## Layout

Columns, content widths, alignment, scrolling, and breakpoints live in [Layout & Alignment](layout.md).

## Touch Sizing

Touch targets and row heights are intentionally larger (36px vs. 32px default button). Preview iOS sizes on a real device, as Mac screens render them 20–40% larger.

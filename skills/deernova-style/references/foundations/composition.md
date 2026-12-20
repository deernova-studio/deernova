# Composition & Spacing

Component sizes live in component docs; scale in [Spacing](spacing.md); QA in [Craft](craft.md).

## Spacing by Relationship

Match the relationship first; use one value per relationship page-wide.

| Relationship | Token | Desktop | Touch |
| --- | --- | --- | --- |
| Icon + text; button icon + label | `gap-inline` | 6 | 6 |
| Icon button group (toolbar, message actions) | `gap-tight` | 2 | 8 |
| Action button row | `gap-stack` | 8 | 8 |
| Form field to field | `gap-field` | 16 | 20 |
| Form section to section | `gap-field` × 2 | 32 | 40 |
| Action row to content above (card, section) | `space-4` | 16 | 16 |
| Section heading to content | `space-2` | 8 | 8 |
| Section heading to one-line description | `space-1` | 4 | 4 |
| Section to section; title to first section; last field to actions | `gap-group` | 24 | 20 |
| Page top padding (below top bar to page title) | `space-8` | 32 | 32 |

Internal spacing: [Form](../components/form.md), [Sheet](../components/sheet.md), [Composer](../components/composer.md).

## Controls in Rows

- **Row grows with control:** Backgrounded/bordered controls need `space-2` top/bottom clearance (`button-height-sm` row >= 44, default >= 48; never squeeze 32px into 36px). Borderless icon buttons ("More") and switches sit tighter without raising row height.
- **Symmetric inset:** Trailing control inset equals leading text inset (`row-padding-x`).
- **One button per row max**, secondary or text—never primary.
- **Text before inputs:** Show editable values right-aligned in `ink-secondary` (inline edit or sheet on click). Persistent inputs belong in [Forms](../components/form.md) (top label, full width), not list rows.
- **One alignment per group:** All rows end-align values/controls, or all use form layout—never mixed.
- **Full-row actions need no button:** "Sign out" / "Delete account" are clickable full rows (left-aligned, `danger` if destructive, grouped last).

## Action Rows

| Context | Alignment | Order |
| --- | --- | --- |
| Sheet / form end (desktop) | Right | Primary rightmost, Cancel left |
| Card / section bottom | Left with card text | Primary first |
| Section / page header right | Right, centered on title | Primary rightmost |
| Empty state | Centered | Max 2, primary first |
| Toolbar, message actions | Grouped (`gap-tight`) | Frequent first |
| Touch sheet bottom | Full-width stacked | Primary on top |

- Match height across a row; max one primary; overflow >3 buttons into "More".
- Mixed text + solid buttons keep `gap-stack`; hit areas never overlap.
- Omit context already in the heading ("Invite" under "Members").

## Section and Page Rhythm

- Headings bind downward: space above (`gap-group`) >> below (`space-2`).
- Header actions (small/text button) center vertically with the title.
- Max two container styles per page; never card-wrap every section or nest cards.
- Match layout only for parallel items; lead or enlarge primary ones.

## Extra Space on Wide Screens

- Cap content: forms/settings <= `form-max`, reading <= `content-max`; tables, boards, grids may fill.
- Center narrow content in the remaining main pane ([Layout](layout.md)).
- If sparse, check missing descriptions/statuses or undersized rows first; otherwise add a useful side pane (preview, help, properties) rather than stretching forms past `form-max`.

## Don'ts

- Controls touching row, card, or input edges.
- Mixing right-aligned values and mid-row inputs in one group; inconsistent action-row gaps.
- Wrapping every section in cards, nesting cards, giant spacing instead of grouping, or wide-stretched forms.

# Table

Tabular data for file lists, usage logs, run history, and member directories. Use a [grouped list](list.md) for a few simple rows; use a table for cross-field comparison, sorting, filtering, or bulk actions.

**Provide**: columns (title, data type, alignment, sortable), row data and keys; optional selection, bulk actions, row actions, pagination, empty state, and loading state.

## Sizes

<!-- tokens:table -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `table-row-height` | 40 | 44 | 40 | Height for table rows, including header. |
| `table-cell-padding-x` | 12 | 16 | 12 | Horizontal table cell padding. |
<!-- /tokens -->

- Place directly on the content canvas with no outer border or background, up to `wide-max` wide; separate the header and every row (including the last) with 1px `line` dividers.
- Row height `table-row-height`, cell padding `table-cell-padding-x`, text `callout` in `ink`. Wrap variable-length values (names, notes, emails) in `dn-table-cell` (max 320px, single-line ellipsis, full value in `title`).
- Sticky header: `caption`, `weight-medium`, `ink-secondary`, opaque background matching its surface (`canvas` by default), same 1px `line` divider below.
- No zebra striping; rely on dividers and alignment.
- **One header per table.** Use group header rows rather than repeating column headers per group, above the table, or after pagination.

## Alignment

- Left-align text; right-align numbers, currency, durations, and dates with `tabular-nums`; center or left-align status and icon columns. Match header alignment to cell alignment.
- One data type per column; put units in the column header ("Cost ($)"), not in every cell.
- Primary first column uses `ink` (icons optional); secondary columns use `ink-secondary`.
- Vertically center cells. When names carry a second detail line, switch the whole table to `is-tall` (56px on desktop) so every row matches height, with single-line ellipsis on the detail.
- Match primary-column avatar or mark sizes to line count: default `dn-avatar` (28px desktop) or `dn-mark is-sm` for single-line tables; `dn-avatar is-lg` or `dn-mark` for `is-tall` tables (see [Avatar & Mark](avatar.md)).

## Interaction

- **Hover**: full-row `fill-hover` pill with `row-radius` corners, hiding adjacent top/bottom row dividers.
- **Clickable rows**: primary name uses `dn-table-link` (no underline) with a pseudo-element covering the row (`pointer` cursor, `fill-selected` on active). Checkboxes and trailing actions sit above it.
- **Selection**: leading checkbox column (see [Choice Controls](choice.md)); header checkbox handles select-all/indeterminate. Selected rows take `fill-selected`. Selecting rows swaps the top toolbar to bulk actions ("3 selected", batch actions, "Clear selection").
- **Sorting**: sortable headers are plain buttons (`fill-hover` on hover); the active column turns `ink` with an `icon-size-sm` `arrow-down` icon (rotated 180° for ascending; placed before the label on numeric columns). Sort one column at a time, defaulting to the most common order.
- **Row actions**: trailing column (`width: 1%`) with a "More" [menu](menu.md) button plus at most two `is-reveal` icon buttons (hidden until hover/focus on pointer devices, always visible on touch). Never reveal text buttons on hover, and never overlay actions onto the last data column.
- **Filter & search**: top bar holds search and filter chips on the left, primary action ("New") and view controls on the right. Zero-match filters show "No matching records" with "Clear filters".
- **Pagination / load more**: footer shows total count ("1,280 items") on the left and prev/page/next controls on the right, or a "Loading" indicator for infinite scroll.
- Wide tables scroll horizontally inside their wrapper with `is-sticky` on the primary column; never scroll the page.

## Empty, Loading & Error

- Empty table: keep the header and render an [Empty State](empty-state.md) inside a single `dn-table-message` row.
- Empty filter result: centered "No matching records" + "Clear filters".
- Loading: 5 [skeleton](skeleton.md) rows (`dn-table-skeleton`) matching column alignment on initial load; on page turns, keep existing rows under a thin progress bar without flashing blank.
- Error: single centered row stating the reason + "Retry".

## Touch

- Below `breakpoint-sm`, switch to a list: primary column as title, 2–3 key fields in the detail line, and remaining fields in the detail view.

## Web

Use semantic `<table>`, `<thead>`, and `<th scope="col">`; place `<button>` inside sortable headers with `aria-sort="ascending"` or `"descending"` on the active `<th>`. Label every row checkbox ("Select Weekly-draft.md").

```css
.dn-table-demo { display: grid; gap: var(--space-1); max-width: var(--wide-max); }
.dn-table-wrap { max-width: var(--wide-max); overflow-x: auto; overscroll-behavior-x: contain; }
/* separate over collapse: keeps sticky header/column borders and allows rounded row fills */
.dn-table { width: 100%; border-collapse: separate; border-spacing: 0; color: var(--ink); font: var(--weight-regular) var(--type-callout-size)/1.3 var(--font-sans); }
.dn-table th, .dn-table td { height: var(--table-row-height); padding: 0 var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); text-align: start; vertical-align: middle; white-space: nowrap; }
.dn-table.is-tall td { height: calc(var(--table-row-height) + var(--space-4)); }
/* Sticky headers and columns must stay opaque; override --table-surface inside cards or sheets */
.dn-table thead th { position: sticky; top: 0; z-index: 3; background-color: var(--table-surface, var(--canvas)); color: var(--ink-secondary); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-table :is(th, td).is-sticky { position: sticky; left: 0; z-index: 2; background-color: var(--table-surface, var(--canvas)); }
.dn-table thead th.is-sticky { z-index: 4; }
/* Stacking: row controls 1, sticky column 2, sticky header 3, sticky corner 4 */
.dn-table td { color: var(--ink-secondary); }
.dn-table td.is-primary { color: var(--ink); }
.dn-table :is(th, td).is-number { text-align: end; font-variant-numeric: tabular-nums; }
.dn-table :is(th, td).is-check { width: var(--check-size); padding-inline-end: 0; }
.dn-table :is(th, td).is-actions { width: 1%; text-align: end; }
/* Clickable rows: link covers the row; checkboxes and action buttons sit above it */
.dn-table tbody tr:has(.dn-table-link) { position: relative; cursor: pointer; }
.dn-table-link { color: inherit; text-decoration: none; }
.dn-table-link::before { content: ""; position: absolute; inset: 0; }
.dn-table td :is(.dn-choice-box, .dn-button, .dn-icon-button, .dn-select, .dn-tag) { position: relative; z-index: 1; }
/* Paint row states with background-image so sticky columns keep their opaque background */
.dn-table tbody td { transition: background-color var(--duration-instant) var(--ease-standard); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td:first-child { border-start-start-radius: var(--row-radius); border-end-start-radius: var(--row-radius); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td:last-child { border-start-end-radius: var(--row-radius); border-end-end-radius: var(--row-radius); }
.dn-table tbody tr:is([aria-selected="true"], :has(.dn-table-link:active)) > td,
.dn-table tr:has(+ tr:is([aria-selected="true"], :has(.dn-table-link:active))) > :is(td, th) { border-bottom-color: transparent; }
@media (hover: hover) {
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton, [aria-selected="true"]):hover > td { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td:first-child { border-start-start-radius: var(--row-radius); border-end-start-radius: var(--row-radius); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td:last-child { border-start-end-radius: var(--row-radius); border-end-end-radius: var(--row-radius); }
  .dn-table tbody tr:not(.dn-table-message, .dn-table-skeleton):hover > td,
  .dn-table tr:has(+ tr:not(.dn-table-message, .dn-table-skeleton):hover) > :is(td, th) { border-bottom-color: transparent; }
}
/* Cell contents: icon/avatar + truncated text; expose full text via title */
.dn-table-cell { display: flex; align-items: center; gap: var(--space-2); min-width: 0; max-width: 320px; }
.dn-table-cell > :is(span, a):not(.dn-avatar, .dn-mark, .dn-tag, .dn-item-text), .dn-table-cell > .dn-item-text > * { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-table-cell > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-table-cell > :is(.dn-avatar, .dn-mark, .dn-button, .dn-icon-button) { flex: none; }
.dn-table .is-actions > .dn-table-cell { justify-content: flex-end; max-width: none; }
/* Hover-reveal trailing actions: reserve space on pointer devices, always show on touch */
.dn-table td.is-reveal > * { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-table tr:is(:hover, :focus-within) > td.is-reveal > *, .dn-table td.is-reveal:has([aria-expanded="true"]) > * { opacity: 1; }
@media (hover: none) { .dn-table td.is-reveal > * { opacity: 1; } }
.dn-sort { display: inline-flex; align-items: center; gap: 2px; height: var(--button-height-sm); margin-inline: calc(var(--space-1) * -1); padding: 0 var(--space-1); border: 0; border-radius: var(--radius-xs); background: transparent; color: inherit; font: inherit; cursor: pointer; }
@media (hover: hover) { .dn-sort:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-sort .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
th[aria-sort] .dn-sort { color: var(--ink); }
/* Single arrow-down icon rotated for ascending; reversed order on numeric columns */
th[aria-sort="ascending"] .dn-sort .dn-icon { transform: rotate(180deg); }
th.is-number .dn-sort { flex-direction: row-reverse; }
/* Full-row message for empty filter results, errors, or full empty states */
.dn-table-message > td { height: auto; padding: var(--space-5) var(--table-cell-padding-x); color: var(--ink-secondary); text-align: center; white-space: normal; }
.dn-table-message > td:has(> .dn-empty) { padding: 0; }
.dn-table-message-text { margin-inline-end: var(--space-3); }
.dn-table-message .dn-button { vertical-align: middle; }
.dn-table-skeleton .dn-skeleton-line { display: block; width: 60%; }
.dn-table-skeleton .is-number .dn-skeleton-line { width: 40%; margin-inline-start: auto; }
.dn-table-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); min-height: var(--toolbar-height); }
.dn-table-bar-end { display: flex; align-items: center; gap: var(--gap-stack); margin-left: auto; }
.dn-table-count { color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-table-foot { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); min-height: var(--toolbar-height); color: var(--ink-tertiary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-pager { display: flex; align-items: center; gap: var(--space-1); }
.dn-pager-text { padding-inline: var(--space-1); color: var(--ink-secondary); }
```

```html
<div class="dn-table-demo">
  <div class="dn-table-bar">
    <span class="dn-table-count">1 selected</span>
    <button class="dn-button is-sm" type="button">Download</button>
    <button class="dn-button is-sm is-danger" type="button">Delete</button>
    <div class="dn-table-bar-end"><button class="dn-button is-plain is-sm" type="button">Clear selection</button></div>
  </div>
  <div class="dn-table-wrap">
    <table class="dn-table">
      <thead><tr>
        <th class="is-check" scope="col"><span class="dn-choice-box"><input type="checkbox" aria-label="Select all"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></th>
        <th scope="col">Name</th>
        <th scope="col" aria-sort="descending"><button class="dn-sort" type="button">Updated<svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button></th>
        <th class="is-number" scope="col">Size (KB)</th>
        <th class="is-actions" scope="col"><span class="sr-only">Actions</span></th>
      </tr></thead>
      <tbody>
        <tr aria-selected="true">
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" checked aria-label="Select Weekly-draft.md"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">Weekly-draft.md</a></span></td>
          <td>Today 14:20</td><td class="is-number">12</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
        <tr>
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" aria-label="Select Q3-analysis.pdf"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">Q3-analysis.pdf</a></span></td>
          <td>Yesterday 09:05</td><td class="is-number">2,410</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
        <tr>
          <td class="is-check"><span class="dn-choice-box"><input type="checkbox" aria-label="Select Meeting-notes.m4a"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span></td>
          <td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-table-link" href="#">Meeting-notes.m4a</a></span></td>
          <td>Nov 3</td><td class="is-number">18,920</td>
          <td class="is-actions"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></td>
        </tr>
      </tbody>
    </table>
  </div>
  <nav class="dn-table-foot" aria-label="Pagination"><span>128 items</span><span class="dn-pager"><button class="dn-icon-button is-sm" type="button" aria-label="Previous page" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="dn-pager-text">Page 1 / 7</span><button class="dn-icon-button is-sm" type="button" aria-label="Next page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span></nav>
</div>
```

## SwiftUI

Use `Table(rows, selection: $selection, sortOrder: $sortOrder)` on macOS and iPadOS with `TableColumn("Name", value: \.name)` and `.monospacedDigit()` right-aligned on numbers. On iPhone, `Table` collapses to one column, so use `List` with secondary fields in detail lines.

## Don'ts

- Add outer borders, backgrounds, zebra stripes, or heavy header fills.
- Repeat column headers per group or duplicate titles above the table.
- Left-align numbers, repeat units in cells, or mix data types in one column.
- Scroll the whole page horizontally or force wide tables onto phones.
- Flash blank during pagination or leave an empty table unlabelled.
- Restrict row clicks to the name link only, underline row links, or let long text overflow into neighbors.
- Reveal text buttons on hover, show more than three action icons, or overlay actions over the last column.

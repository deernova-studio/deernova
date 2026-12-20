# Cards

Clickable summary tiles for grids. Kanban cards are denser (body weight, smaller radius; see `deernova-page`).

**Inputs**: title, metadata (date, category, status [tag](tag.md); <= 3 items), click target; add summary only if title needs context.

## Sizes

<!-- tokens:card -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `card-padding-x` | 16 | 16 | 24 | Horizontal card padding. |
| `card-padding-y` | 12 | 14 | 24 | Vertical card padding. |
| `card-radius` | 12 | 12 | 12 | Corner radius for cards, grouped lists, and task lists. |
| `card-gap` | 12 | 12 | 16 | Gap between cards in a grid. |
<!-- /tokens -->

- `surface` fill, 1px (`stroke-line`) `line` border, `card-radius`, no shadow; `card-gap` grid spacing.
- `type-headline` title (<= 2 lines), `footnote` `ink-secondary` summary (<= 2 lines), `caption` `ink-tertiary` meta (`space-1` gap); break unspaced strings, keep meta chips `nowrap`. No decorative icons or "Learn more" links.
- Clickable states: hover -> `line-control` border; active -> `::after` scales to `press-scale`; selected -> `fill-selected` + `line`. Pin meta/actions to bottom for aligned row dates.
- **More menu**: move link to title (`::before` fills card) + top-right button (hover/focus/open, persistent on touch), reserving title padding.
- **Action cards** (integrations/plans): non-clickable, bottom `dn-card-actions` (<= 1 primary), no hover change. **Loading**: keep frame with 3 [skeleton](skeleton.md) lines.

## Preview Tiles

Visual items use `dn-tile` (fixed-aspect preview above 1-line title + `caption` `ink-tertiary` meta).

- Uniform aspect ratio per grid (4:3 docs, 1:1 photos). `surface` + `line` + `card-radius` (`surface-sunken` when pending, no placeholder art); text previews use semibold title + `caption` serif excerpt.
- Hover -> `line-control`; active -> `press-scale`; selected -> 2px `ink` outline. Top-right More button uses `surface-raised`.

## Web

Use `<a>` or `<button>` for whole-card links; switch to `<article class="dn-card">` with a title link when adding a More button.

```css
.dn-card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr)); gap: var(--card-gap); }
.dn-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
  position: relative;
  isolation: isolate;
  padding: var(--card-padding-y) var(--card-padding-x);
  border-radius: var(--card-radius);
  color: var(--ink);
  text-decoration: none;
}
/* Background and border live on ::after so press scale keeps text steady */
.dn-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border: var(--stroke-line) solid var(--line);
  border-radius: inherit;
  background-color: var(--surface);
  transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release);
}
/* Interactive cards: full a/button or title link */
@media (hover: hover) {
  :is(a, button).dn-card:hover::after, .dn-card:has(> .dn-card-title > a):hover::after { border-color: var(--line-control); }
}
@media (prefers-reduced-motion: no-preference) {
  :is(a, button).dn-card:active::after, .dn-card:has(> .dn-card-title > a:active)::after { transform: scale(var(--press-scale)); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard); }
}
.dn-card:is([aria-current="true"], .is-selected, :has(> .dn-card-title > a[aria-current="true"]))::after { border-color: var(--line); background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-card-title {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font: var(--type-headline);
  overflow-wrap: anywhere;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.dn-card-title > a { color: inherit; text-decoration: none; }
/* Title link covers the entire card */
.dn-card-title > a::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.dn-card-summary {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--ink-secondary);
  font: var(--type-footnote);
  overflow-wrap: anywhere;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
/* margin-top: auto aligns bottom metadata across row siblings */
.dn-card-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px var(--space-2); margin-top: auto; padding-top: 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-card-meta > * { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-card-actions { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: auto; padding-top: var(--space-2); }
.dn-card-meta + .dn-card-actions { margin-top: 0; }
/* Top-right More button aligned to first title line */
.dn-card > .dn-card-more {
  position: absolute;
  top: calc(var(--card-padding-y) + (var(--type-headline-line) - var(--button-height-md)) / 2);
  right: calc(var(--card-padding-x) - (var(--button-height-md) - var(--icon-size-md)) / 2);
  z-index: 1;
  opacity: 0;
  transition: opacity var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-card:is(:hover, :focus-within) > .dn-card-more, .dn-card > .dn-card-more[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-card > .dn-card-more { opacity: 1; } }
.dn-card:has(> .dn-card-more) > .dn-card-title { padding-right: calc(var(--button-height-md) - var(--space-1)); }
```

```html
<div class="dn-card-grid">
  <a class="dn-card" href="#"><h3 class="dn-card-title">Weekly Review</h3><p class="dn-card-summary">Completed 12 notes and organized tasks for two projects.</p><div class="dn-card-meta">Today 09:41</div></a>
  <a class="dn-card is-selected" href="#" aria-current="true"><h3 class="dn-card-title">Reading Notes</h3><p class="dn-card-summary">Good tools recede into the background so only the work remains.</p><div class="dn-card-meta">Yesterday</div></a>
  <a class="dn-card" href="#"><h3 class="dn-card-title">Packing List</h3><div class="dn-card-meta">Oct 28</div></a>
</div>
```

Card with "More" menu and static action card:

```html
<div class="dn-card-grid">
  <article class="dn-card"><h3 class="dn-card-title"><a href="#">Payment Timeout Postmortem</a></h3><p class="dn-card-summary">Changed retry backoff from 2s fixed to exponential up to 30s.</p><div class="dn-card-meta"><span class="dn-tag is-success">Live</span><span>Maya Lin</span><span>Nov 10</span></div><button class="dn-icon-button dn-card-more" type="button" aria-label="More actions" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></article>
  <div class="dn-card"><h3 class="dn-card-title">Calendar</h3><p class="dn-card-summary">Read events and send meeting invites.</p><div class="dn-card-meta"><span class="dn-tag is-success">Connected</span><span>3 days ago</span></div><div class="dn-card-actions"><button class="dn-button is-sm" type="button">Settings</button><button class="dn-button is-sm is-plain" type="button">Disconnect</button></div></div>
</div>
```

### Preview Tiles

```css
.dn-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr)); gap: var(--card-gap); align-items: start; }
/* A phone always gets two columns, even where the page margins leave less than 2 × 160. */
@media (max-width: 480px) { .dn-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.dn-tile { position: relative; display: grid; gap: var(--space-2); min-width: 0; color: var(--ink); text-decoration: none; }
.dn-tile-preview { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); background: var(--surface); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release); }
.dn-tile-preview.is-photo { aspect-ratio: 1; }
.dn-tile-preview.is-pending { background: var(--surface-sunken); }
.dn-tile-preview > img { display: block; width: 100%; height: 100%; object-fit: cover; }
/* Text that runs past the preview fades out instead of being cut through a line. */
.dn-tile-excerpt { box-sizing: border-box; height: 100%; margin: 0; padding: var(--space-3); -webkit-mask-image: linear-gradient(#000 calc(100% - var(--space-6)), transparent); mask-image: linear-gradient(#000 calc(100% - var(--space-6)), transparent); color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-serif); overflow-wrap: anywhere; }
.dn-tile-excerpt strong { display: block; margin-bottom: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); }
.dn-tile-text { display: grid; gap: 2px; padding: 0 2px; }
.dn-tile-title { overflow: hidden; color: inherit; font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-decoration: none; text-overflow: ellipsis; white-space: nowrap; }
/* Title link covers the entire tile */
a.dn-tile-title::before { content: ""; position: absolute; inset: 0; }
.dn-tile-meta { color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; }
@media (hover: hover) { :is(a.dn-tile, .dn-tile:has(a.dn-tile-title)):hover .dn-tile-preview { border-color: var(--line-control); } }
@media (prefers-reduced-motion: no-preference) {
  :is(a.dn-tile:active, .dn-tile:has(a.dn-tile-title:active)) .dn-tile-preview { transform: scale(var(--press-scale)); transition: border-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard); }
}
.dn-tile:is([aria-current="true"], :has(a.dn-tile-title[aria-current="true"])) .dn-tile-preview { border-color: var(--ink); outline: var(--stroke-line) solid var(--ink); }
.dn-tile-preview > .dn-tile-more { position: absolute; top: var(--space-1); right: var(--space-1); z-index: 1; background: var(--surface-raised); opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard); }
.dn-tile:is(:hover, :focus-within) .dn-tile-more, .dn-tile-more[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-tile-preview > .dn-tile-more { opacity: 1; } }
.dn-tile-preview:has(> .dn-tile-more) > .dn-tile-excerpt strong { padding-right: var(--button-height-md); }
```

```html
<div class="dn-gallery">
  <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Payment Timeout Postmortem</strong>Changed retry backoff from 2s fixed to exponential up to 30s.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Payment Timeout Postmortem</span><span class="dn-tile-meta">Nov 10</span></div></a>
  <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Q1 2027 Plan</strong>Three priorities: settings launch, folder search, iPad beta.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Q1 2027 Plan</span><span class="dn-tile-meta">Yesterday</span></div></a>
  <article class="dn-tile"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Book Notes</strong>Good design makes the familiar feel new again.</p><button class="dn-icon-button dn-tile-more" type="button" aria-label="More actions" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div><div class="dn-tile-text"><a class="dn-tile-title" href="#">Book Notes</a><span class="dn-tile-meta">Oct 30</span></div></article>
  <a class="dn-tile" href="#"><div class="dn-tile-preview is-pending"></div><div class="dn-tile-text"><span class="dn-tile-title">Weekend Trip Ideas</span><span class="dn-tile-meta">Nov 2</span></div></a>
</div>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: Deernova.space1) {
    Text(note.title).font(.deernovaHeadline).lineLimit(2)
    Text(note.summary).font(.deernovaFootnote).foregroundStyle(.inkSecondary).lineLimit(2)
    Spacer(minLength: 0) // Pin date to bottom across equal-height rows
    Text(note.date, format: .relative(presentation: .named))
        .font(.caption).foregroundStyle(.inkTertiary)
}
.padding(.horizontal, Deernova.cardPaddingX)
.padding(.vertical, Deernova.cardPaddingY)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
.background(isSelected ? Color.fillSelected : Color.surface, in: .rect(cornerRadius: Deernova.cardRadius))
.overlay(
    RoundedRectangle(cornerRadius: Deernova.cardRadius)
        .strokeBorder(.line, lineWidth: Deernova.strokeLine)
)
.contextMenu { /* More actions: right-click on Mac, long-press on iPhone */ }
```

Grid: `LazyVGrid(columns: [GridItem(.adaptive(minimum: 200), spacing: Deernova.cardGap)], spacing: Deernova.cardGap)` (use `Grid` or minHeight for equal rows).

## Don'ts

- Add shadows, glass, or colored left stripes to cards.
- Nest cards, add multiple primary buttons, or put `<button>` inside `<a>`.
- Truncate copy to match row heights, or mix preview ratios in one grid.

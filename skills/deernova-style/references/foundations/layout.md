# Layout & Alignment

How pages split into columns, constrain width, align elements, and scroll. See [Spacing](spacing.md) for spacing scale and "Layout" in [Tokens](../tokens.md) for values.

## Page Structure

| Page | Structure | Content Width |
| --- | --- | --- |
| Chat, editor | Sidebar, top bar, centered content column, bottom Composer, optional right side panel | Max `content-max` |
| Master-detail (notes, mail, tasks) | Sidebar, list pane (`pane-width`), detail | Detail body max `content-max` |
| Settings, forms | Single centered column with grouped lists or form | Max `form-max` |
| Tables, boards, data | Filter/action bar above table or card grid | Max `wide-max`; scroll wide tables horizontally inside table |
| Docs, long-form | Left TOC (`sidebar-width`), centered body column | Body max `content-max` |
| Website | 12-column grid with `grid-gutter` | Max `wide-max` |

- Chat column: 44px horizontal padding on messages, 32px on Composer, max `content-max`.
- One primary content area per screen; sidebars, list panes, and side panels are fixed or resizable secondary panes.
- Resize sidebars between `sidebar-width-min` and `sidebar-width-max`; double-clicking the divider resets to `sidebar-width`.
- Center narrow content horizontally inside the main area with at least `page-margin` side padding — never stretch body text full-width. Exception: a workspace adjacent to another pane (e.g., task detail next to a progress pane) starts flush at that pane's edge with trailing space (`margin-inline: 0 auto`). Settings/wizard pages with a left category or step rail still center the content column within the remaining area.
- Platform skeletons live in [Web App](../scenes/web.md), [Website & Docs](../scenes/web-marketing.md), [macOS](../scenes/macos.md), and [iPadOS](../scenes/ipados.md).

## Grid

- Website & Docs use a 12-column grid (`grid-gutter`, `page-margin`), dropping to 6 columns below `breakpoint-md` and 1 column below `breakpoint-sm`.
- App UI uses flex and CSS Grid with spacing tokens rather than column grids; card grids auto-fit available width per [Card](../components/card.md).

## Horizontal Alignment

- Left-align text and headings (including marketing hero). Center only empty, loading, and full-page states (system alerts follow OS defaults).
- Align headings, body, forms, and lists to one shared left edge (container padding); align section titles with their rows.
- Push trailing elements (counts, shortcuts, switches, chevrons, buttons) right with `margin-left: auto`, never fixed widths or spaces.
- Right-align table numbers, currency, and timestamps using `tabular-nums`; left-align text; headers match column alignment.
- Align dialog/form buttons right with the primary action rightmost; place page actions on the right of the top bar or content header.

## Vertical Alignment

Pick one rule per context and avoid mixing:

1. **Single-line controls & rows:** Center inside fixed `height` (or `min-height`) with `display: flex; align-items: center` and `line-height: 1` — never pad vertically or nudge with `top: 1px`.
2. **Icons & text:** Center via `align-items: center`, never baseline or `vertical-align: middle`. Match icon size to text: `icon-size-sm` (12–13px), `icon-size-md` (14–15px), `icon-size-lg` (larger).
3. **Mixed font sizes:** Align with `align-items: baseline` (e.g., 13px count next to an 18px heading) so small text doesn't float high.
4. **Two-line items (title + detail):** Align unboxed small icons (`icon-size-md`) to line 1 (same formula as #5). Avatars and boxed marks use `button-height-md` (never `button-height-sm` or smaller) centered on the full row; trailing switches, chevrons, and buttons also center on the row. Keep leading treatment uniform across a list.
   **One pattern for title + detail:** Always use `dn-item-text` across lists, settings, and table cells (`body` in lists, `callout` in tables; `footnote` + `ink-secondary` for detail; `ink-tertiary` for times/counts; `is-success`/`is-warning`/`is-danger` only for status).
5. **Long content (3+ lines or variable height):** Use `align-items: flex-start` and align leading icon/avatar/checkbox to the center of line 1 (`margin-top: (line-height - icon-height) / 2`). A single short trailing button may center vertically (banners); for long blocks, align trailing actions to line 1 or place below.
6. **Side-by-side label & control:** Center-align vertically; align to line 1 next to multi-line textareas.
7. **Tables:** Center single-line cells; top-align the entire row if any cell wraps.
8. **Card grids:** Top-align cards in each row; let content determine height.
9. **Empty, loading & full-page states:** Center horizontally and optically vertically with a `2:3` top-to-bottom whitespace ratio (geometric center looks too low).
10. **Optical correction:** Asymmetric icons (play, send) may shift 1px inside circular buttons — the only manual offset allowed.

Keep controls on one row at the same height tier; if mixed, center-align. Where supported, use `text-box: trim-both cap alphabetic` beside large headings to trim font vertical spacing.

## Scrolling & Sticky

- In apps, the viewport itself doesn't scroll — sidebar, list pane, content area, and side panel each scroll independently. Docs and websites scroll the whole page with a sticky header.
- Keep top bars, panel tabs, and table headers fixed; pin the Composer at the bottom with matching content clearance.
- Never nest same-axis scroll containers; keep horizontal table scrolling inside the table only.
- Set `overscroll-behavior: contain` on overlays/panels and `scroll-padding-top` for anchor links under sticky headers.

## Scrollbars

- **One thin Web scrollbar everywhere:** `scrollbar-size` (10px) track, `scrollbar-thumb-size` (6px) pill thumb in `line-control` (`ink-tertiary` on hover/active), transparent track, no arrow buttons. Theme colors update via tokens.
- **Define once globally:** Use `::-webkit-scrollbar` for WebKit/Blink and `scrollbar-width: thin; scrollbar-color` under `@supports not`. Setting `scrollbar-width` or `scrollbar-color` on an element disables `::-webkit-scrollbar` in Chrome — never set them on components (except hiding horizontal rails) or emulate scrollbars in JS.
- **SwiftUI:** Keep system scroll indicators untouched.
- **Reserve gutters against layout shift:** Put `scrollbar-gutter: stable` on `html` for full-page docs/marketing, and `scrollbar-gutter: stable both-edges` on centered chat scroll containers so messages stay aligned with the Composer outside. Never set gutters on `html` in apps.
- **Inner clearance:** Apply scroll padding inside the scroll container (`>= space-2` on the right) so overlay scrollbars never overlap text.
- **Hide only horizontal rails:** Horizontal tag/filter/card strips may hide scrollbars (`scrollbar-width: none`) if paired with a cue (trailing fade removed at end, peeking card, or arrow buttons). Never hide vertical scrollbars.
- **Keyboard access:** Add `tabindex="0"`, `role="region"`, and `aria-label` when a scroll region contains no focusable elements.
- **Budget scrollbar width:** Thin scrollbars stay visible (`scrollbar-size`) in Chrome/Edge/Safari on macOS too — verify panes and centering so nothing squeezes or overflows horizontally.
- **No scroll hijacking:** Never intercept wheel/trackpad physics; limit `scroll-behavior: smooth` to anchor jumps (disabled under reduced motion) and `scroll-snap` to horizontal card strips.
- **Use lines for overflow cues:** Top bars and table headers keep their 1px line; overlays/sheets add a 1px divider only while scrollable ([Sheet](../components/sheet.md)). Never add edge shadows or gradients (except horizontal rail fades).

## Responsive

- Below `breakpoint-sm` (760): sidebar becomes a drawer, columns stack. Below `breakpoint-md` (960): side panel becomes a drawer, TOC collapses. Above `breakpoint-lg` (1280): content stops widening. Use breakpoints in media queries only (no CSS vars).
- Drive page structure with media queries and component layouts with `@container` queries.
- Never allow horizontal page scroll at any viewport width or 200% zoom.
- Honor `env(safe-area-inset-bottom)` with `viewport-fit=cover` on fixed mobile bottom bars and toasts.

## Web

```css
.dn-column { box-sizing: border-box; width: min(100%, var(--content-max) + 2 * var(--page-margin)); margin-inline: auto; padding-inline: var(--page-margin); }
.dn-column.is-form { width: min(100%, var(--form-max) + 2 * var(--page-margin)); }
.dn-column.is-wide { width: min(100%, var(--wide-max) + 2 * var(--page-margin)); }
.dn-scroll { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.dn-scroll.is-stable { scrollbar-gutter: stable; }
.dn-scroll-x { display: flex; gap: var(--gap-inline); overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; scroll-snap-type: x proximity; }
.dn-scroll-x::-webkit-scrollbar { display: none; }
.dn-scroll-x > * { flex: none; scroll-snap-align: start; }
.dn-scroll-x:not(.is-end) { mask-image: linear-gradient(to left, transparent, var(--ink) var(--space-8)); }
.dn-baseline { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2); }
.dn-baseline-title { margin: 0; font: var(--type-title); }
.dn-baseline-meta { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-item { display: flex; align-items: center; gap: var(--space-3); min-width: 0; font: var(--type-body); }
.dn-item > .dn-icon { align-self: flex-start; margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-item-text { display: grid; gap: 2px; flex: 1; min-width: 0; }
.dn-item-title { margin: 0; color: var(--ink); font: inherit; text-decoration: none; overflow-wrap: anywhere; }
a.dn-item-title:hover { text-decoration: underline; text-underline-offset: 3px; }
.dn-item-detail { margin: 0; color: var(--ink-secondary); font: var(--type-footnote); }
.dn-item-detail.is-success { color: var(--success); }
.dn-item-detail.is-warning { color: var(--warning); }
.dn-item-detail.is-danger { color: var(--danger); }
.dn-item-end { flex: none; margin-left: auto; }
.dn-item.is-top { align-items: flex-start; }
.dn-item.is-top > .dn-item-end { margin-top: calc((var(--type-body-line) - var(--button-height-sm)) / 2); }
.dn-centered { display: grid; grid-template-rows: 2fr auto 3fr; justify-items: center; min-height: 100%; text-align: center; }
.dn-centered > * { grid-row: 2; }
@supports selector(::-webkit-scrollbar) {
  ::-webkit-scrollbar { width: var(--scrollbar-size); height: var(--scrollbar-size); }
  ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-thumb { border: calc((var(--scrollbar-size) - var(--scrollbar-thumb-size)) / 2) solid transparent; border-radius: var(--radius-full); background: var(--line-control) padding-box; }
  ::-webkit-scrollbar-thumb:hover, ::-webkit-scrollbar-thumb:active { background-color: var(--ink-tertiary); }
  ::-webkit-scrollbar-button { display: none; }
}
@supports not selector(::-webkit-scrollbar) {
  * { scrollbar-width: thin; scrollbar-color: var(--line-control) transparent; }
}
```

Mixed font sizes aligned to baseline:

```html
<div class="dn-baseline">
  <h3 class="dn-baseline-title">Notes</h3>
  <span class="dn-baseline-meta">128 items</span>
</div>
```

Two-line items — small icon aligns to title line while trailing button centers; `button-height-md` avatar centers on the row:

```html
<div class="dn-item">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-cloud"/></svg>
  <div class="dn-item-text">
    <p class="dn-item-title">iCloud Sync</p>
    <p class="dn-item-detail">Keep notes in sync across devices signed in to your account.</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">Manage</button>
</div>
<div class="dn-item">
  <span class="dn-avatar is-lg" aria-hidden="true">M</span>
  <div class="dn-item-text">
    <p class="dn-item-title">Maya Lin</p>
    <p class="dn-item-detail">maya@example.com, Owner</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">Remove</button>
</div>
```

Long content — icon and trailing button align to line 1:

```html
<div class="dn-item is-top">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>
  <div class="dn-item-text">
    <p class="dn-item-title">Meeting notes organized</p>
    <p class="dn-item-detail">Grouped into three agenda sections with action items, owners, and due dates listed at the end. The original transcript stays attached for quick verification.</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">Open</button>
</div>
```

Empty state optically centered (`2:3` vertical whitespace):

```html
<div class="dn-centered">
  <div class="dn-empty">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>
    <p class="dn-empty-title">No notes yet</p>
    <p class="dn-empty-body">Click the plus button in the top right to create one.</p>
  </div>
</div>
```

Thin vertical scrollbar and hidden-scrollbar horizontal strip with trailing fade:

```html
<div class="dn-scroll" tabindex="0" role="region" aria-label="Recent threads">
  <p class="dn-item-title">Organize weekly meeting notes</p>
  <p class="dn-item-title">Fix sign-in focus order</p>
  <p class="dn-item-title">Draft release notes</p>
  <p class="dn-item-title">Compare three layout options</p>
  <p class="dn-item-title">Check dark-theme contrast</p>
  <p class="dn-item-title">Add keyboard navigation to sheets</p>
  <p class="dn-item-title">Write tooltip tests</p>
  <p class="dn-item-title">Update install guide</p>
  <p class="dn-item-title">Export icons</p>
</div>
<div class="dn-scroll-x" tabindex="0" role="region" aria-label="Filters">
  <span class="dn-tag">All</span><span class="dn-tag">Today</span><span class="dn-tag">This week</span><span class="dn-tag">Completed</span><span class="dn-tag">In progress</span><span class="dn-tag">Has attachments</span><span class="dn-tag">Created by me</span><span class="dn-tag">Shared with me</span><span class="dn-tag">Archived</span><span class="dn-tag">Drafts</span>
</div>
```

## SwiftUI

Leave `Form`, `List`, `NavigationSplitView`, and system scroll indicators as-is. Only horizontal card strips use `.scrollIndicators(.hidden)` with a peeking next card:

```swift
// Icon and text: Label aligns the icon to line 1
Label("Sync", systemImage: "arrow.triangle.2.circlepath")

// Mixed font sizes: baseline alignment
HStack(alignment: .firstTextBaseline, spacing: Deernova.space2) {
    Text("Notes").font(.deernovaTitle)
    Text("128 items").font(.footnote).monospacedDigit().foregroundStyle(.inkTertiary)
}

// Two-line row: Label aligns small icon to line 1; toggle centers on row
HStack(spacing: Deernova.space3) {
    Label {
        VStack(alignment: .leading, spacing: 2) {
            Text("iCloud Sync")
            Text("Keep notes in sync across devices signed in to your account.").font(.footnote).foregroundStyle(.inkSecondary)
        }
    } icon: {
        Image(systemName: "icloud")
    }
    Spacer()
    Toggle("iCloud Sync", isOn: $sync).labelsHidden()
}

// Max-width centered content column
ScrollView {
    content
        .frame(maxWidth: Deernova.contentMax, alignment: .leading)
        .padding(.horizontal, Deernova.pageMargin)
        .frame(maxWidth: .infinity)
}

// Horizontal card rail: hidden indicator, snapped cards, peeking next card
ScrollView(.horizontal) {
    LazyHStack(spacing: Deernova.cardGap) {
        ForEach(notes) { NoteCard(note: $0).frame(width: 240) }
    }
    .scrollTargetLayout()
}
.scrollIndicators(.hidden)
.scrollTargetBehavior(.viewAligned)
.contentMargins(.horizontal, Deernova.pageMargin)

// Empty state: system view handles optical centering
ContentUnavailableView("No notes yet", systemImage: "doc", description: Text("Click the plus button in the top right to create one."))
```

## Don'ts

- Fudge vertical centering with `padding-top`, `margin-top`, or `top: 1px` (except first-line alignment and 1px optical icon offsets).
- Center single-line text with `line-height: height` (breaks when text wraps); use flex centering.
- Align icons and text with `vertical-align: middle` or center icons/avatars across multi-line blocks.
- Center mixed font sizes instead of baseline-aligning them, or place empty states flush top or at dead geometric center.
- Stretch body text full-width or center body/regular headings.
- Nest same-axis scroll containers, allow page horizontal scroll, hide vertical scrollbars, hijack wheel physics, or reserve `scrollbar-gutter` on `html` in apps.
- Hardcode layouts by device model instead of available width and size classes.

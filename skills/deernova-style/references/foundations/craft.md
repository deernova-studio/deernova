# Craft Standard

Measurable checklist for finished modules and pages; one fail means incomplete. Rules live in [Composition](composition.md).

## Verification

1. **Screenshots:** 390×844 (mobile), 1280×800 (desktop), 2000×1200 (wide) in light & dark; check extra-width usage on wide screens. Components via `/lab.html` (`npm run dev`), pages in live app.
2. **Script:** `node <skill-dir>/scripts/check-ui.mjs <file-or-url>` (Node 22+ & Chrome) generates screenshots and checks `(auto)` items. Passing geometry != done; verify page structure against `deernova-page` ([Review Checklist](../review.md)).
3. **Benchmark:** Compare side-by-side against macOS Settings, Claude Desktop, Linear.
4. **Visual pass:** Check remaining items manually.

## Edges

- Align leading text/icons/dividers and trailing values/controls/arrows to container insets. `(auto: trailing edges align per group)`
- One alignment per group: right-aligned setting values or left-aligned form inputs—never mixed. `(auto)`
- Control clearance: horizontal equals text inset; backgrounded/bordered controls need >= `space-2` top/bottom. `(auto: < 6px flags)`
- No box-in-box: no full-width gray inputs inside list rows or cards ([Controls in Rows](composition.md#controls-in-rows)). `(auto)`

## Whitespace and Rhythm

- Tight inside groups, loose between groups (>= 2× intra-group gap).
- More space above headings than below. `(auto)`
- One spacing value per relationship page-wide (button rows, icon groups). `(auto: reports counts)`
- Backgrounded buttons (primary, secondary, `fill-selected` chips) >= `gap-stack` from neighbors; same in icon groups ([Toolbar](../components/toolbar.md)). `(auto: errors < gap-stack)`
- Button icon-to-text gap uses `gap-inline` via `gap` (no extra `margin`); trailing arrows may be tighter, never wider. `(auto)`
- Never strand narrow content on wide screens ([Extra Space on Wide Screens](composition.md#extra-space-on-wide-screens)). `(auto: warns < 60% main width)`

## Size and Proportion

- Controls on one row share one height tier.
- Avatars/marks match [Avatar & Mark](../components/avatar.md) tiers by line count (default/sm for 1 line, lg for 2). `(auto: errors off-tier; warns lg + 1 line)`
- Rows/cards exceed inner controls by >= `space-2` top/bottom; concentric radii scale with size.
- Zero overflow/overlap; truncated text has ellipsis + tooltip/details access. `(auto: overflow, overlap)`

## States

- Default, hover, pressed, disabled—plus loading, error, empty as needed; zero focus ring or style shift ([States](states.md)).
- State changes preserve width and height; check both themes and every applicable density.

## Real and Extreme Content

No "Title", "Content", or "Lorem ipsum". Test: 1-char, 30-char Chinese, 80-char English, long URL/email; `0`, `1`, `999`, `12,345,678.90`, negatives, `%`; `0`, `1`, scrollable list; mixed CJK/Latin & English-only; just now, today, yesterday, last year.

## Copy

- Say it once (no "Sign out" label + "Sign out" button); verb labels; destructive actions state consequences.
- Tabular figures for aligned digits; consistent unit/currency placement.

## Browser Defaults

Style text selection, caret, scrollbars, focus outline (none), link underline offset, and table numerals so defaults never leak.

## Usability

- Keyboard order matches visual order; zero focus ring/fill shift.
- Hit targets >= 24×24 desktop / 44×44 touch `(auto: clickable < 24px)`; zero mobile horizontal scroll `(auto)`.
- Narrow containers wrap, truncate with ellipsis, or scroll horizontally—never squeeze to 1–2 chars/line or clip mid-glyph. `(auto)`

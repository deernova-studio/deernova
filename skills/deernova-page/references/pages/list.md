# List

Browse homogeneous items and act on one: tasks, orders, contacts, files, notes, emails. Default is a **single-column list** (act in place or open [detail](detail.md)); use **list + detail** (list left, active item right) for sequential reading like mail or notes. Use a [table](../../../deernova-style/references/components/table.md) to compare many attributes, or [cards](cards.md) for visual items.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Scope title ("All Notes"), create action, at most one view switcher | Yes |
| Filter bar | Search, 1–3 filters, sort; omit when items fit on one screen | No |
| Active filters | Removable filter chips ending with "Clear" | When filtered |
| List | Title + one secondary value (time/status), uniform height; group by time, or put overdue items first in `danger` | Yes |
| Row actions | 1–2 hover actions (always visible on touch); rest in context menu | No |
| Detail | Right pane in list + detail, capped at `content-max` | List + detail |

- **Single-column (default)**: Centered up to `wide-max` with hairline dividers (no cards). Click opens detail or acts in place; checkboxes and trailing actions don't trigger open. Follows [flat list](../../../deernova-style/references/components/list.md): checkboxes, status icons, and trailing meta align to line 1; avatars/marks center on text; subtitle max 2 lines.
- **List + detail**: `pane-width` resizable list; independent scroll; opens with first item selected and advances on delete.
- **Shared**: Filter left, sort far right. Back navigation preserves filters, sort, scroll, and selection. Load more on scroll and always provide search.

## Web

```css
.dn-rows-page { max-width: var(--wide-max); margin-inline: auto; }
.dn-rows-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-bottom: var(--space-4); }
.dn-rows-bar > .dn-input-group { width: min(100%, 320px); }
.dn-rows-bar > .dn-filter-sort { margin-left: auto; }
.dn-split { display: grid; grid-template-columns: var(--pane-width) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-split-list { display: flex; flex-direction: column; min-height: 0; border-right: var(--stroke-line) solid var(--line); }
.dn-split-scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 var(--space-2) var(--space-2); }
.dn-split-group { margin: 0; padding: var(--space-3) var(--row-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-split-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 2px var(--space-3); padding: var(--space-2) var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink); text-decoration: none; }
.dn-split-row-title { overflow: hidden; font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-split-row-meta { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-split-row-detail { grid-column: 1 / -1; overflow: hidden; color: var(--ink-secondary); font: var(--type-callout); text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .dn-split-row:hover { background: var(--fill-hover); } }
.dn-split-row[aria-current="true"] { background: var(--fill-selected); }
.dn-split-detail { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-6) var(--page-margin); }
.dn-split-detail > * { max-width: var(--content-max); margin-inline: auto; }
.dn-split-detail :is(h1, h2, h3) { margin: 0 0 var(--space-4); font: var(--type-title); }
.dn-split-detail p { margin: 0 0 var(--space-3); color: var(--ink); font: var(--type-body); }
.dn-split-detail :is(ul, ol) { margin: 0 0 var(--space-3); padding-left: 1.5em; color: var(--ink); font: var(--type-body); }
.dn-split-detail li + li { margin-top: var(--space-1); }
.dn-split-detail .dn-split-head { margin-bottom: var(--space-5); }
.dn-split-head > :is(h1, h2, h3) { margin-bottom: var(--space-1); }
.dn-split-head > p { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-split-detail.is-empty { display: grid; place-items: center; }
.dn-split-detail.is-empty > p { margin: 0; color: var(--ink-tertiary); font: var(--type-callout); }
.dn-split-empty { flex: 1; display: grid; align-content: start; padding-top: var(--space-8); }
.dn-split-empty :is(.dn-empty-title, .dn-empty-body) { text-wrap: balance; }
.dn-rows-meta.is-overdue { color: var(--danger); }
.dn-filter-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); padding: var(--space-2); }
.dn-filter-bar > .dn-input-group { flex: 1 1 100%; }
.dn-filter-end { margin-left: auto; }
.dn-filter-toggle { display: none; }
.dn-filter-toggle > .dn-badge { margin-left: var(--space-1); }
@media (max-width: 960px) {
  .dn-split { grid-template-columns: minmax(0, 1fr); }
  .dn-split:not(.is-detail-open) .dn-split-detail { display: none; }
  .dn-split.is-detail-open .dn-split-list { display: none; }
}
/* Narrow screens: collapse filters/sort into a Filter button with active count on the search row */
@media (max-width: 760px) {
  :is(.dn-rows-bar, .dn-filter-bar) { flex-wrap: nowrap; }
  :is(.dn-rows-bar, .dn-filter-bar) > .dn-input-group { flex: 1 1 0; width: auto; min-width: 0; }
  :is(.dn-rows-bar, .dn-filter-bar) > :is(.dn-filter-chip, .dn-filter-sort) { display: none; }
  .dn-filter-toggle { display: inline-flex; }
}
```

Single-column list:

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>My Tasks</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="New task"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-rows-page">
        <div class="dn-rows-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search tasks" aria-label="Search tasks"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="Remove filter: Incomplete">Incomplete<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-sort" type="button">Due date<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="Filters and sort, 1 active">Filter<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <ul class="dn-rows">
          <li class="dn-rows-group">Overdue</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Ship exponential backoff for payment retries"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Ship exponential backoff for payment retries</span><span class="dn-rows-detail">Payments: switch retry interval to exponential backoff and verify risk thresholds before rollout.</span></a><span class="dn-rows-meta is-overdue">Nov 28</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
          <li class="dn-rows-group">Today</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Draft settings interaction spec"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Draft settings interaction spec</span><span class="dn-rows-detail">Settings Redesign</span></a><span class="dn-rows-meta">18:00</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
          <li class="dn-rows-group">This Week</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Review new pricing page"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Review new pricing page</span><span class="dn-rows-detail">Website Redesign</span></a><span class="dn-rows-meta">Fri</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

List + detail:

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>All Notes</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="New note"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-split">
      <div class="dn-split-list">
        <div class="dn-filter-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search" aria-label="Search notes"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="Remove filter: Work">Work<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-end dn-filter-sort" type="button">Last edited<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="Filters and sort, 1 active">Filter<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <div class="dn-split-scroll">
          <p class="dn-split-group">Today</p>
          <a class="dn-split-row" href="#" aria-current="true"><span class="dn-split-row-title">Home Redesign: Round 2 Feedback</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">Navigation hierarchy drew the most comments</span></a>
          <a class="dn-split-row" href="#"><span class="dn-split-row-title">Design Weekly Notes</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">Draft settings flow first, review Friday</span></a>
          <p class="dn-split-group">Earlier</p>
          <a class="dn-split-row" href="#"><span class="dn-split-row-title">Three Edits for the Website</span><span class="dn-split-row-meta">Tue</span><span class="dn-split-row-detail">Hero title is too long; CTA copy is vague</span></a>
        </div>
      </div>
      <article class="dn-split-detail">
        <div>
          <div class="dn-split-head"><h3>Home Redesign: Round 2 Feedback</h3><p>Work · Edited today 14:03</p></div>
          <p>Navigation hierarchy drew the most comments: five of seven participants missed Archive. Next pass moves it to the bottom of the sidebar beside Trash.</p>
          <ul><li>Search feedback was positive; folder filtering logged for later.</li><li>Dark-mode dividers need stronger contrast between groups.</li></ul>
        </div>
      </article>
    </div>
  </div>
</div>
```

Filtered empty state (distinct from "no items yet"):

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>All Notes</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="New note"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-split">
      <div class="dn-split-list">
        <div class="dn-filter-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="Q1 budget" aria-label="Search notes"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="Remove filter: Work">Work<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-end dn-filter-sort" type="button">Last edited<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="Filters and sort, 1 active">Filter<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <div class="dn-split-empty">
          <div class="dn-empty">
            <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
            <p class="dn-empty-title">No matching notes</p>
            <p class="dn-empty-body">Nothing in "Work" matches "Q1 budget".</p>
            <div class="dn-empty-actions"><button class="dn-button" type="button">Clear filters</button></div>
          </div>
        </div>
      </div>
      <div class="dn-split-detail is-empty"><p>No note selected</p></div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Below `breakpoint-md`: toggle `.dn-split.is-detail-open` to swap list/detail while preserving scroll; collapse chips/sort into "Filter" on `breakpoint-sm`.
- Secondary meta never wraps; truncate title first.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Two-column `NavigationSplitView` for single-column (double-click/Return pushes; ⌘-double-click opens window); three-column with `List(selection:)` for list + detail.
- Toolbar `.searchable` (`⌘F`), sort/filter menu, create (`⌘N`), delete (`⌫` / context menu with `⌘Z` undo).

```swift
NavigationSplitView {
    List(folders, selection: $folder) { Label($0.name, systemImage: "folder") }
} content: {
    List(notes, selection: $note) { NoteRow(note: $0) }
        .searchable(text: $query)
        .toolbar { Menu("Sort", systemImage: "arrow.up.arrow.down") { SortPicker() } }
} detail: { NoteDetail(note: note) }
```

```html
<div class="ex-mac has-list">
  <nav class="ex-mac-sidebar" aria-label="Folders">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span><span class="dn-sidebar-count">128</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">Work</span><span class="dn-sidebar-count">64</span></a>
  </nav>
  <div class="ex-mac-col">
    <a class="dn-split-row" href="#" aria-current="true"><span class="dn-split-row-title">Home Redesign: Round 2 Feedback</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">Navigation hierarchy drew the most comments</span></a>
    <a class="dn-split-row" href="#"><span class="dn-split-row-title">Design Weekly Notes</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">Draft settings flow first, review Friday</span></a>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="dn-glass dn-glass-group"><button class="dn-glass-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button class="dn-glass-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button></div></div>
    <div class="ex-mac-body dn-split-detail"><div>
      <div class="dn-split-head"><h3>Home Redesign: Round 2 Feedback</h3><p>Work · Edited today 14:03</p></div>
      <p>Navigation hierarchy drew the most comments: five of seven participants missed Archive.</p>
    </div></div>
  </div>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- `NavigationStack` preserves scroll on back; pull-to-reveal `.searchable`; top-right filter/sort menu; swipe actions; top-right or bottom glass create button.

```swift
NavigationStack {
    List(notes) { note in
        NavigationLink(value: note) { NoteRow(note: note) }
            .swipeActions { Button("Delete", role: .destructive) { delete(note) } }
    }
    .navigationTitle("All Notes").searchable(text: $query)
    .navigationDestination(for: Note.self) { NoteDetail(note: $0) }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="Sort and filter"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button></div>
      <h3 class="ex-ios-large">All Notes</h3>
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search" aria-label="Search notes"></label>
      <div>
        <a class="dn-split-row" href="#"><span class="dn-split-row-title">Home Redesign: Round 2 Feedback</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">Navigation hierarchy drew the most comments</span></a>
        <a class="dn-split-row" href="#"><span class="dn-split-row-title">Design Weekly Notes</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">Draft settings flow first, review Friday</span></a>
      </div>
    </div>
    <div class="ex-ios-dock"><span></span><button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="New note"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  </div>
</div>
```

## States

| State | Presentation |
| --- | --- |
| Empty | [Empty state](../../../deernova-style/references/components/empty-state.md): "No notes yet" + "New note" |
| No filter results | "No matching notes" + "Clear filters"; keep search/filters visible, detail empty |
| Loading | Row-height [skeleton](../../../deernova-style/references/components/skeleton.md) matching layout |
| Load failed | Inline "Couldn't load items" + "Retry"; toolbar/filters stay active |
| Deleted remotely | Detail shows "This note was deleted"; remove row and select next |
| Long title | Single-line ellipsis in list; full title in detail |

## Don'ts

- Stat cards above the list (put counts in sidebar badges).
- Crowding rows with avatars, tags, multiple icon buttons, or persistent Edit/Delete actions.
- Full search/filter/sort bars for tiny lists, or clearing filters/scroll on back navigation.
- Sharing copy between empty-list and empty-filter states, or infinite scroll without search.

# Database

Structured table inside documents: each row is a record and a page; each column is a property. One dataset drives multiple views (table, board, calendar, gallery); see [Board](board.md) and [Calendar](calendar.md) for view-specific layouts.

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Header | Title and one-line subtitle; tree path sits in topbar | Yes |
| View tabs | One tab per view + `+`; `is-plain` [Tabs](../../../deernova-style/references/components/toolbar.md) | Yes |
| View tools | Right of tabs: filter, sort, search, New | Yes |
| Filter strip | Readable chips ("Status is In progress") to edit or remove | When filtered |
| Table | Title column first; headers show name only (type sits in menu) | Table view |
| New row | Trailing `+ New` row for inline title entry | Yes |
| Peek pane | Right-hand drawer on row click (properties above, body below); expandable | Yes |
| Summary | Column footer: count, sum, average, percent filled | No |

- **Views alter presentation, not data; keep local changes clear.** Deleting a view keeps rows intact. Personal filter/sort edits show "For you only", "Save for everyone", and "Reset".
- **Peek instead of navigating away.** Takes the right third while arrow keys step rows; expand to full page when writing long prose.
- **Typed inputs, blank empty cells, plain tags.** Use date/member/option pickers and tabular numbers. Leave empty cells blank ("Add" on hover). [Tags](../../../deernova-style/references/components/tag.md) stay monochrome unless semantic ("Blocked" = danger). Single click selects (`1px` ink); Enter/double-click edits.

## Web

```css
.dn-db { display: grid; align-content: start; gap: var(--space-3); width: 100%; min-width: 0; }
.dn-db-title { margin: 0; font: var(--type-display); letter-spacing: var(--type-display-tracking); }
.dn-db-lede { margin: calc(-1 * var(--space-2)) 0 var(--space-2); color: var(--ink-secondary); font: var(--type-callout); }
.dn-db-unsaved { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.dn-filter { display: inline-flex; align-items: center; gap: var(--space-1); height: var(--button-height-sm); padding: 0 var(--space-1) 0 var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-full); background: var(--surface); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-filter > b { color: var(--ink); font-weight: var(--weight-medium); }
.dn-filter > .dn-icon-button { width: calc(var(--button-height-sm) - var(--space-2)); height: calc(var(--button-height-sm) - var(--space-2)); }
.dn-db .dn-table-cell { gap: var(--space-2); }
.dn-db .dn-table-wrap { max-width: none; }
.dn-db-view-more { display: none; }
.dn-db td.is-empty { color: transparent; }
.dn-db tr:hover td.is-empty, .dn-db td.is-empty:focus-within { color: var(--ink-tertiary); }
.dn-db td.is-active { box-shadow: inset 0 0 0 var(--stroke-line) var(--ink); }
.dn-db-add > td { color: var(--ink-tertiary); }
.dn-db-add button { display: inline-flex; align-items: center; gap: var(--gap-inline); min-height: var(--hit-min); padding: 0; border: 0; background: none; color: inherit; font: var(--type-callout); cursor: pointer; }
.dn-db-sum > td { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-db-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 36%); flex: 1; min-height: 0; }
.dn-db-split > .dn-app-content { min-width: 0; }
.dn-peek { display: flex; flex-direction: column; gap: var(--space-4); min-height: 0; overflow-y: auto; padding: var(--space-3) var(--space-6) var(--space-8); border-left: var(--stroke-line) solid var(--line); background: var(--surface); }
.dn-peek-bar { display: flex; gap: var(--space-1); margin-inline: calc(-1 * var(--space-3)); }
.dn-peek-bar > :last-child { margin-left: auto; }
.dn-peek h2 { margin: var(--space-3) 0 0; font: var(--type-title); }
.dn-peek .dn-props { padding-bottom: var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-peek p { margin: 0; font: var(--type-body); }
@media (max-width: 760px) {
  /* Views fold into the current tab with a chevron; unsaved-filter actions wait for a wider window. */
  .dn-db .dn-panel-tabs [role="tab"]:not([aria-selected="true"]), .dn-db .dn-panel-tabs > .dn-icon-button, .dn-db-unsaved, .dn-db .dn-panel-actions > .dn-button.is-plain { display: none; }
  .dn-db-view-more { display: block; }
  /* The table becomes a list: the title on its own line, the key properties under it. */
  .dn-db .dn-table-wrap :is(table, tbody) { display: block; }
  .dn-db .dn-table thead { display: none; }
  .dn-db .dn-table tbody tr { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-db .dn-table tbody td { display: block; width: auto; height: auto; padding: 0; border: 0; box-shadow: none; }
  .dn-db .dn-table tbody :is(td.is-empty, td.is-est), .dn-db .dn-table .dn-db-sum > td:not(:first-child) { display: none; }
  .dn-db td.is-primary { flex: 1 0 100%; color: var(--ink); }
  .dn-db :is(td.is-owner, td.is-due) { font: var(--type-footnote); }
  .dn-db td.is-owner .dn-avatar { display: none; }
}
@media (max-width: 960px) {
  .dn-db-split { grid-template-columns: minmax(0, 1fr); }
  .dn-peek { position: fixed; inset: 0; z-index: var(--z-overlay); border-left: 0; box-shadow: var(--shadow-float); }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><span class="dn-toolbar-title"><span class="dn-ws-path">Product /</span>Backlog</span><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
  <div class="dn-app-content"><div class="dn-db">
    <h2 class="dn-db-title">Backlog</h2><p class="dn-db-lede">Submitted requests; schedule is set at weekly review.</p>
    <div class="dn-panel-tabs is-plain" role="tablist" aria-label="Views">
      <button type="button" role="tab" aria-selected="true" id="ex-db-view-tab" aria-controls="ex-db-view-tab-panel"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg>All<svg class="dn-icon dn-db-view-more" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <button type="button" role="tab" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg>By status</button>
      <button type="button" role="tab" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg>Schedule</button>
      <button class="dn-icon-button" type="button" aria-label="New view"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <div class="dn-panel-actions"><span class="dn-db-unsaved">For you only</span><button class="dn-button is-plain" type="button">Save for everyone</button><button class="dn-icon-button" type="button" aria-label="Sort"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button><button class="dn-icon-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New</button></div>
    </div>
    <div class="dn-filters"><span class="dn-filter">Status is not <b>Shipped</b><button class="dn-icon-button" type="button" aria-label="Remove filter"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span><span class="dn-filter">Release is <b>2.0</b><button class="dn-icon-button" type="button" aria-label="Remove filter"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>Filter</button></div>
    <div role="tabpanel" id="ex-db-view-tab-panel" aria-labelledby="ex-db-view-tab" class="dn-table-wrap"><table class="dn-table">
      <thead><tr><th scope="col">Name</th><th scope="col">Status</th><th scope="col">Owner</th><th class="is-number" scope="col">Due</th><th class="is-number" scope="col">Est. (d)</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">Preserve attachments on import</a></td><td class="is-status"><span class="dn-tag">In progress</span></td><td class="is-owner"><span class="dn-table-cell"><span class="dn-avatar is-sm" aria-hidden="true">S</span>Sam</span></td><td class="is-due is-number">Dec 11</td><td class="is-est is-number">5</td></tr>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">Expiring share links</a></td><td class="is-status"><span class="dn-tag">In progress</span></td><td class="is-owner"><span class="dn-table-cell"><span class="dn-avatar is-sm" aria-hidden="true">M</span>Maya</span></td><td class="is-due is-number is-active">Dec 9</td><td class="is-est is-number">3</td></tr>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">Keep both copies on sync conflict</a></td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>Blocked</span></td><td class="is-owner is-empty">Add</td><td class="is-due is-empty">Add</td><td class="is-est is-number">8</td></tr>
        <tr class="dn-db-add"><td colspan="5"><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New</button></td></tr>
        <tr class="dn-db-sum"><td>3 items</td><td></td><td></td><td></td><td class="is-number">Sum 16</td></tr>
      </tbody>
    </table></div>
  </div></div>
</div></div>
```

Split peek pane on row click:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><span class="dn-toolbar-title"><span class="dn-ws-path">Product /</span>Backlog</span></header>
  <div class="dn-db-split">
    <div class="dn-app-content"><div class="dn-db"><div class="dn-table-wrap"><table class="dn-table">
      <thead><tr><th scope="col">Name</th><th scope="col">Status</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">Preserve attachments on import</a></td><td><span class="dn-tag">In progress</span></td></tr>
        <tr aria-selected="true"><td class="is-primary"><a class="dn-table-link" href="#">Expiring share links</a></td><td><span class="dn-tag">In progress</span></td></tr>
      </tbody>
    </table></div></div></div>
    <aside class="dn-peek" aria-label="Expiring share links">
      <div class="dn-peek-bar"><button class="dn-icon-button" type="button" aria-label="Expand to full page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-expand"/></svg></button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
      <h2>Expiring share links</h2>
      <dl class="dn-props"><dt>Status</dt><dd><span class="dn-tag">In progress</span></dd><dt>Owner</dt><dd>Maya</dd><dt>Due</dt><dd>Dec 9</dd><dt>Est.</dt><dd>3 days</dd></dl>
      <p>Authors can choose 7 days, 30 days, or never. Expired links show "Link expired" with a request option.</p>
    </aside>
  </div>
</div></div>
```

### Narrow Screens

- Table converts to list (title + 2–3 properties); view tabs fold into `All ▾`; peek opens full-screen with Back.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Uses `Table` with resizable/reorderable columns, header sort, multi-select batch edits, inline Return/Tab editing, and `.inspector` (⌥⌘I); views/filters sit in `.toolbar`.

```swift
Table(rows, selection: $selection, sortOrder: $sortOrder, columnCustomization: $columns) {
    TableColumn("Name", value: \.title); TableColumn("Status") { OptionTag(option: $0.status) }; TableColumn("Due", value: \.due) { Text($0.due, format: .dateTime.month().day()) }
}.inspector(isPresented: $showsPeek) { RowInspector(row: selectedRow) }
.toolbar { Picker("View", selection: $view) { ForEach(views) { Label($0.name, systemImage: $0.symbol).tag($0.id) } }; Menu("Filter", systemImage: "line.3.horizontal.decrease") { FilterMenu(view: $view) } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Backlog</span><div class="dn-segmented" role="group" aria-label="Views"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">By status</button><button type="button" aria-pressed="false">Schedule</button></div></div>
    <div class="ex-mac-body"><div class="dn-db"><table class="dn-table">
      <thead><tr><th scope="col">Name</th><th scope="col">Status</th><th class="is-number" scope="col">Due</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">Preserve attachments on import</a></td><td><span class="dn-tag">In progress</span></td><td class="is-number">Dec 11</td></tr>
        <tr aria-selected="true"><td class="is-primary"><a class="dn-table-link" href="#">Expiring share links</a></td><td><span class="dn-tag">In progress</span></td><td class="is-number">Dec 9</td></tr>
      </tbody>
    </table></div></div>
  </div>
  <aside class="ex-mac-inspector" aria-label="Expiring share links"><dl class="dn-props"><dt>Status</dt><dd>In progress</dd><dt>Owner</dt><dd>Maya</dd><dt>Due</dt><dd>Dec 9</dd><dt>Est.</dt><dd>3 days</dd></dl></aside>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Adapts per view (list, one-column board, day calendar, two-column gallery); `toolbarTitleMenu` switches views, horizontal strip shows filters, row tap pushes detail.

```swift
List(rows) { row in NavigationLink(value: row) { VStack(alignment: .leading) { Text(row.title); Text("\(row.status.name)  \(row.owner?.name ?? "")").font(.footnote).foregroundStyle(.secondary) } } }
    .navigationTitle(view.name).toolbarTitleMenu { ForEach(views) { v in Button(v.name, systemImage: v.symbol) { view = v } } }.safeAreaInset(edge: .top) { FilterStrip(filters: $view.filters) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">All<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  <div class="dn-filters"><span class="dn-filter">Release is <b>2.0</b><button class="dn-icon-button" type="button" aria-label="Remove filter"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span></div>
  <ul class="dn-rows"><li class="dn-rows-item"><a class="dn-rows-text" href="#"><span class="dn-rows-title">Preserve attachments on import</span><span class="dn-rows-detail">In progress  Sam</span></a></li><li class="dn-rows-item"><a class="dn-rows-text" href="#"><span class="dn-rows-title">Expiring share links</span><span class="dn-rows-detail">In progress  Maya</span></a></li></ul>
</div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| New database | Three columns (Name, Status, Date), three blank rows, cursor in row 1 Name |
| No matches | Headers stay; "No matching records" + "Clear filters" |
| Unsaved view | "For you only" + Save for everyone / Reset persist across tab switches |
| Type change | Warns before clearing incompatible values ("3 values cannot convert to Date" + Change / Cancel) |
| Large / View-only | Virtualizes visible rows (summary aggregates all); view-only hides New/Save, keeps personal filters |

## Don'ts

- Coloring every select option so the table becomes a rainbow.
- Navigating away on row click or hiding filters inside a modal expression builder.
- Overwriting everyone's shared view when one user sorts or filters.
- Writing "Empty"/"—" in blank cells, or reducing every property to a plain text box.

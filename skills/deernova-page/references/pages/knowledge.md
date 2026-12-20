# Knowledge

Files, synced folders, and external sources (help center, cloud drives, databases) that agents can read—showing what is indexed, freshness, which agents use it, and a live retrieval test.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Title "Knowledge", "Add" menu (Upload file, Connect folder, Sync source); whole page accepts file drops | Yes |
| Filter Bar | Search, type (All, Files, Folders, Sources), "Issues only" toggle with count | When >1 screen |
| List | [Table](../../../deernova-style/references/components/table.md): name, count (docs/pages/rows), used by, status | Yes |
| Status | Synced time ("Synced 10m ago"), progress bar ("Processing 32 / 120"), or exact issue ("3 scanned pages unreadable") | Yes |
| Detail | Right pane for selected source: origin, cadence, last delta, visibility, agents using it, "Sync now", "Remove" | Yes |
| Retrieval Test | Search input in detail returning matched excerpts and source paths | Yes |

- **Show last sync time and progress.** "Synced 3d ago" beats a green dot; show numeric progress while processing.
- **Pinpoint failing files.** Report exact counts/reasons ("3 scanned pages unreadable", "12 files >50 MB skipped") with click-to-inspect.
- **Support live retrieval testing.** Show matched snippets and source paths with query hits highlighted in `fill-selected`.
- **List dependent agents and access scope.** Mark unused sources in muted text ("No agents using"), label team-shared visibility, and warn affected agents before removal.

## Web

Layout CSS and HTML for desktop and mobile browsers; responsive rules follow below.

```css
.dn-library { display: grid; grid-template-columns: minmax(0, 1fr) var(--pane-width); flex: 1; min-height: 0; }
.dn-library-main { min-width: 0; min-height: 0; overflow: auto; padding: var(--space-3) var(--page-margin) var(--space-8); }
.dn-library-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); padding-block: var(--space-2) var(--space-3); }
.dn-library-filters > .dn-input-group { flex: 0 1 240px; }
.dn-library-filters > .dn-library-problems { margin-left: auto; }
.dn-library td.is-unused { color: var(--ink-tertiary); }
/* Processing state: compact bar plus numeric progress */
.dn-library-progress { display: inline-flex; align-items: center; gap: var(--space-2); font-variant-numeric: tabular-nums; }
.dn-library-progress > .dn-progress-track { flex: none; width: 64px; }
.dn-library-progress .dn-progress-bar { display: block; }
.dn-library-aside { display: flex; flex-direction: column; gap: var(--space-5); min-height: 0; overflow-y: auto; padding: var(--space-4); border-left: var(--stroke-line) solid var(--line); }
.dn-library-aside h3 { margin: 0; font: var(--type-headline); }
.dn-library-aside h4 { margin: 0 0 var(--space-2); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-library-actions { display: flex; gap: var(--gap-stack); }
.dn-hits { display: grid; gap: var(--space-2); margin: var(--space-2) 0 0; padding: 0; list-style: none; }
.dn-hit { padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink); font: var(--type-callout); }
.dn-hit mark { background: var(--fill-selected); color: inherit; }
.dn-hit-source { display: block; margin-top: var(--space-1); color: var(--ink-tertiary); font: var(--type-caption); }
@media (max-width: 960px) {
  .dn-library { grid-template-columns: minmax(0, 1fr); }
  .dn-library-aside { display: none; }
}
@media (max-width: 760px) {
  .dn-library-filters { flex-wrap: nowrap; }
  .dn-library-filters > .dn-input-group { flex: 1 1 0; min-width: 0; }
  .dn-library-filters > .dn-segmented { display: none; }
  /* Compact row: icon + name on row 1, status on row 2 */
  .dn-library :is(table, tbody) { display: block; }
  .dn-library :is(thead, td.is-number, td.is-used, .dn-item-detail) { display: none; }
  .dn-library tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-library tbody td, .dn-library td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-library .dn-table-cell > .dn-icon { grid-column: 1; grid-row: 1 / span 2; }
  .dn-library .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-library td.is-status > * { grid-column: 2; grid-row: 2; justify-self: start; max-width: 100%; }
  .dn-library td.is-status > :not(.dn-tag) { color: var(--ink-tertiary); font: var(--type-footnote); }
}
```

Source table with processing bar, issues, and right-hand detail + retrieval test:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Knowledge</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button" aria-haspopup="menu" aria-expanded="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>Add<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button></div></header>
  <div class="dn-library">
    <div class="dn-library-main">
      <div class="dn-library-filters">
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search knowledge" aria-label="Search knowledge"></label>
        <div class="dn-segmented" role="group" aria-label="Type"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Files</button><button type="button" aria-pressed="false">Folders</button><button type="button" aria-pressed="false">Sources</button></div>
        <button class="dn-button is-plain dn-library-problems" type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg>Issues only 2</button>
      </div>
      <div class="dn-table-wrap"><table class="dn-table is-tall">
        <thead><tr><th scope="col">Name</th><th class="is-number" scope="col">Items</th><th scope="col">Used by</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span class="dn-item-text"><span class="dn-item-title">Help Center</span><span class="dn-item-detail">Syncs hourly</span></span></span></td><td class="is-number">1,284 docs</td><td class="is-used">Support Drafts</td><td class="is-status"><span>Synced 10m ago</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-item-text"><span class="dn-item-title">2026 Invoices</span><span class="dn-item-detail">Uploaded folder</span></span></span></td><td class="is-number">120 files</td><td class="is-used">Invoice Triage</td><td class="is-status"><span class="dn-library-progress"><span class="dn-progress-track" role="progressbar" aria-valuenow="27" aria-valuemin="0" aria-valuemax="100" aria-label="Progress"><span class="dn-progress-bar" style="width: 27%"></span></span>Processing 32 / 120</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-item-text"><span class="dn-item-title">Product Spec.pdf</span><span class="dn-item-detail">Uploaded file</span></span></span></td><td class="is-number">48 pages</td><td class="is-used">Code Review, Support Drafts</td><td class="is-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>3 scanned pages unreadable</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-item-text"><span class="dn-item-title">Competitor Notes</span><span class="dn-item-detail">Uploaded folder</span></span></span></td><td class="is-number">18 files</td><td class="is-used is-unused">No agents using</td><td class="is-status"><span>Uploaded Oct 3</span></td></tr>
        </tbody>
      </table></div>
    </div>
    <aside class="dn-library-aside" aria-label="Help Center">
      <div><h3>Help Center</h3><dl class="dn-props"><dt>Origin</dt><dd>help.example.com</dd><dt>Sync</dt><dd>Hourly, 10m ago</dd><dt>Last run</dt><dd>6 added, 14 updated</dd><dt>Access</dt><dd>All team agents can read this</dd><dt>Used by</dt><dd>Support Drafts</dd></dl></div>
      <div class="dn-library-actions"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg>Sync now</button><button class="dn-button is-plain is-sm" type="button">Remove</button></div>
      <section>
        <h4>Retrieval test</h4>
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="refund timeline" aria-label="Test query"></label>
        <ol class="dn-hits"><li class="dn-hit">Approved <mark>refunds</mark> settle to your original payment method in 1–3 business days.<span class="dn-hit-source">Billing / Refund timeline</span></li></ol>
      </section>
    </aside>
  </div>
</div></div>
```

### Narrow & Mobile Web

- Filter bar keeps only search and "Issues only"; collapse rows to icon + title + status; tapping pushes detail + retrieval test; "Add" hides local folder linking on mobile web.

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Sidebar item using `Table` + `.inspector` for detail and retrieval test; accepts Finder drops (dropped folders auto-sync); context menu has Reveal in Finder, Sync now, Remove.

```swift
Table(sources, selection: $selected) {
    TableColumn("Name") { SourceNameCell(source: $0) }; TableColumn("Items") { Text($0.countText) }
    TableColumn("Used by") { Text($0.agentNames.formatted(.list(type: .and))) }; TableColumn("Status") { SourceStatus(source: $0) }
}
.dropDestination(for: URL.self) { urls, _ in add(urls) }
.inspector(isPresented: $showsDetail) { SourceDetail(source: selectedSource); RetrievalTest(source: selectedSource) }
.toolbar { Menu("Add", systemImage: "plus") { AddSourceMenu() } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Knowledge</span><button class="dn-glass dn-glass-button" type="button" aria-label="Add"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body dn-library-main"><table class="dn-table">
      <thead><tr><th scope="col">Name</th><th class="is-number" scope="col">Items</th><th scope="col">Status</th></tr></thead>
      <tbody>
        <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span>Help Center</span></span></td><td class="is-meta is-number">1,284 docs</td><td>Synced 10m ago</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span>2026 Invoices</span></span></td><td class="is-meta is-number">120 files</td><td>Processing 32 / 120</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span>Product Spec.pdf</span></span></td><td class="is-meta is-number">48 pages</td><td><span class="dn-tag is-warning"><span class="dn-dot"></span>3 unreadable</span></td></tr>
      </tbody>
    </table></div>
  </div>
  <aside class="ex-mac-inspector dn-library-aside" aria-label="Help Center">
    <dl class="dn-props"><dt>Sync</dt><dd>Hourly</dd><dt>Access</dt><dd>Team</dd><dt>Used by</dt><dd>Support Drafts</dd></dl>
    <section><h4>Retrieval test</h4><label class="dn-input-group"><input type="search" value="refund timeline" aria-label="Test query"></label><ol class="dn-hits"><li class="dn-hit">Approved <mark>refunds</mark> settle in 1–3 business days.<span class="dn-hit-source">Refund timeline</span></li></ol></section>
  </aside>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- List pins errors at top; tapping pushes detail + retrieval test; Add uses `.fileImporter` or URL sync; swipe left for Sync now / Remove.

```swift
NavigationStack {
    List(sources) { source in
        NavigationLink(value: source) { VStack(alignment: .leading) { Label(source.name, systemImage: source.symbol); SourceStatus(source: source).font(.footnote).foregroundStyle(.secondary) } }
            .swipeActions { Button("Sync now", systemImage: "arrow.clockwise") { sync(source) } }
    }.navigationTitle("Knowledge").navigationDestination(for: Source.self) { SourceDetail(source: $0) }
        .fileImporter(isPresented: $importing, allowedContentTypes: [.item], allowsMultipleSelection: true) { add($0) }
        .toolbar { Menu("Add", systemImage: "plus") { AddSourceMenu(importing: $importing) } }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="Add"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <h3 class="ex-ios-large">Knowledge</h3>
    <ul class="dn-rows">
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-hidden="true"><use href="#dn-warning"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Product Spec.pdf</span><span class="dn-rows-detail">3 scanned pages unreadable</span></a></li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state" aria-hidden="true"><use href="#dn-web"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Help Center</span><span class="dn-rows-detail">1,284 docs, synced 10m ago</span></a></li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state" aria-hidden="true"><use href="#dn-folder"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">2026 Invoices</span><span class="dn-rows-detail">Processing 32 / 120</span></a></li>
    </ul>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| Empty | [Empty state](../../../deernova-style/references/components/empty-state.md): "Drop files here for agents to read", primary "Upload files", secondary "Sync source" |
| Processing | Inline progress bar + "32 / 120"; finished chunks become searchable immediately |
| Partially unreadable | Show issue + count; clicking lists failing files/pages with "Re-upload" |
| Sync failed | Show cause + "Reconnect"; keep prior snapshot active and labeled |
| No test hits | "No matches for 'refund timeline'" with rephrase/source suggestion |
| Removal | Warn affected agents, remove with 30-day restore |

## Don'ts

- Show status dots without sync timestamps or specific failure reasons.
- Hide processing behind a spinner without counts or unreadable page numbers.
- Omit retrieval testing or remove sources without warning dependent agents.
- Expose raw chunks, embeddings, or vector indices in the UI.

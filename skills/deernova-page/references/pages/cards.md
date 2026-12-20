# Card Grid

Visual browsing for document thumbnails, design mocks, albums, and templates where users pick by sight. For uniform text rows compared field-by-field, use [List](list.md) or [Table](../../../deernova-style/references/components/table.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Scope title, New action, optional list/card switch | Yes |
| Filter bar | [Segmented control](../../../deernova-style/references/components/segmented.md) for scope (All, Mine, Shared), trailing sort | No |
| Card grid | Equal-width tiles filling columns by width, spaced by `card-gap` | Yes |
| Load more | Trailing "Load more" or seamless scroll append | Many items |

Each tile stacks: **Preview** (fixed aspect—4:3 docs, 1:1 or 3:2 photos; text docs render a live excerpt instead of placeholder art), **Title** (1-line ellipsis), and **one metadata line** (modified time or author).

- Use [preview card](../../../deernova-style/references/components/card.md#cards-with-preview): whole card is a link with no inner primary button; "More" sits top-right on hover or context menu.
- Keep one aspect ratio per grid so row titles align without clipping text; show selection/drag via `fill-selected` and a 1px stroke (no shadows).

## Web

```css
.dn-gallery-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-bottom: var(--space-4); }
.dn-gallery-bar > :last-child:not(:first-child) { margin-left: auto; }
.dn-gallery-more { display: flex; justify-content: center; margin-top: var(--gap-group); }
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>Documents</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="List view"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button><button class="dn-icon-button" type="button" aria-label="New document"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-gallery-bar">
        <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Mine</button><button type="button" aria-pressed="false">Shared</button></div>
        <button class="dn-button is-plain" type="button">Last modified<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      </div>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Home Redesign: Round 2</strong>Navigation depth was the top issue: five of seven testers missed Archive.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Home Redesign: Round 2</span><span class="dn-tile-meta">Today 14:03</span></div></a>
        <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Q1 2027 Plan</strong>Three priorities: ship settings, folder search, and iPad beta.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Q1 2027 Plan</span><span class="dn-tile-meta">Yesterday</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Design Weekly Notes</strong>Keep 8px between buttons, collapse narrow tables to lists, skip empty-state art.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Design Weekly Notes</span><span class="dn-tile-meta">Dec 3</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview is-pending"></div><div class="dn-tile-text"><span class="dn-tile-title">Hangzhou Weekend</span><span class="dn-tile-meta">Nov 2</span></div></a>
      </div>
      <div class="dn-gallery-more"><button class="dn-button" type="button">Load more</button></div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile Web

- Columns reflow to 160px min (2 columns on phones), preserving preview aspect; collapse overflowing segmented/sort controls into selects and expose "More" via long-press or a persistent top-right button.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- `LazyVGrid` adaptive columns (`min: 160`); click selects (1px `ink` stroke), double-click opens, Space previews, right-click opens context menu.

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(.adaptive(minimum: 160), spacing: Deernova.cardGap)]) { ForEach(documents) { DocumentTile(document: $0) } }
}.contextMenu(forSelectionType: Document.ID.self) { DocumentActions(ids: $0) } primaryAction: { open($0) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Folders"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Docs</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Mine</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg><span class="dn-sidebar-label">Shared</span></a></nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">All Docs</span><button class="dn-glass dn-glass-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Home Redesign: Round 2</strong>Navigation depth was the top issue.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Home Redesign: Round 2</span><span class="dn-tile-meta">Today 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Q1 2027 Plan</strong>Ship settings, folder search, iPad beta.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Q1 2027 Plan</span><span class="dn-tile-meta">Yesterday</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Payment Timeout Review</strong>Exponential backoff capped at 30s.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Payment Timeout Review</span><span class="dn-tile-meta">Nov 10</span></div></a></div></div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Fixed 2-column grid with segmented scope below the nav bar and long-press `.contextMenu` preview (or persistent top-right "More").

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(), GridItem()], spacing: Deernova.cardGap) {
        ForEach(documents) { doc in NavigationLink(value: doc) { DocumentTile(document: doc) }.contextMenu { DocumentActions(document: doc) } preview: { DocumentPreview(document: doc) } }
    }
}.navigationTitle("Documents")
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">Documents</h3>
      <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Mine</button><button type="button" aria-pressed="false">Shared</button></div>
      <div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Home Redesign</strong>Navigation depth was the top issue.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Home Redesign</span><span class="dn-tile-meta">Today 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>Q1 2027 Plan</strong>Ship settings and folder search.</p></div><div class="dn-tile-text"><span class="dn-tile-title">Q1 2027 Plan</span><span class="dn-tile-meta">Yesterday</span></div></a></div>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Empty | [Empty state](../../../deernova-style/references/components/empty-state.md): "No documents yet" + "New document" (optional "Start from template") |
| Generating preview | `surface-sunken` preview placeholder with visible title; fade in without shift |
| Preview failed | File-type icon in preview without inline error; explain on open |
| Loading | [Skeleton](../../../deernova-style/references/components/skeleton.md) tiles sized like real cards filling one screen |
| Long title | Single-line ellipsis; full text on hover |

## Don'ts

- Add colored icon blocks, gradient covers, drop shadows, or hover lift/scale to tiles.
- Embed "View", "Edit", or "Delete" buttons inside a clickable card, or clip titles to force equal row height.
- Put uniform text records (orders, tasks, contacts) in card grids, or load hundreds of cards without pagination.

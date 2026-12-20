# Workspace & Page Tree

Shell for document apps: nested page tree on the left, active page on the right, opening on Workspace Home (recent edits and mentions). See [Editor](editor.md) and [Blocks](blocks.md).

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Switcher | Sidebar top: workspace name and menu | Multi-workspace |
| Quick links | Search (⌘K), Home, Inbox (mentions & assignments) | Yes |
| Favorites | Pinned pages, flat list | When pinned |
| Page tree | `Team` and `Private` groups; disclosure arrow if nested, indented children | Yes |
| Row actions | On hover/selection: More (rename, move, copy link, delete) and New subpage | Yes |
| Footer | Templates, Trash, Settings | Yes |
| Home | Recently edited pages and comment mentions; no greetings or tips | Yes |

- **Four-level sidebar cap.** Pages nest arbitrarily deep, but sidebar indentation stops at level 4; deeper paths use the topbar breadcrumb.
- **Default icons, active highlight.** Document icon for pages, table icon for databases—no emoji or colored covers. Opening a page expands ancestors, highlights with `fill-selected`, and scrolls into view.
- **Drag and privacy.** Drop onto a row to nest, between rows to reorder (1px ink line/border). Moving `Private` → `Team` confirms: "Everyone in the team will see this page and its 3 subpages."
- **Trash before delete.** Moves page and subpages to Trash with toast ("Deleted 'Launch 2.0' and 2 subpages" + Undo); purged after 30 days.

## Web

```css
.dn-workspace { display: flex; align-items: center; gap: var(--space-2); min-height: var(--row-height); padding: 0 var(--row-padding-x); border: 0; border-radius: var(--row-radius); background: none; color: var(--ink); font: var(--weight-semibold) var(--type-callout-size)/1.2 var(--font-sans); text-align: left; cursor: pointer; }
.dn-workspace > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); margin-inline-start: calc(var(--gap-inline) - var(--space-2)); color: var(--ink-tertiary); } /* the chevron after the name sits only gap-inline away */
.dn-tree, .dn-tree ul { margin: 0; padding: 0; list-style: none; }
.dn-tree ul { padding-left: var(--space-4); }
.dn-tree-row { display: flex; align-items: center; gap: 2px; min-height: var(--row-height); padding: 0 var(--space-1); border-radius: var(--row-radius); }
@media (hover: hover) { .dn-tree-row:hover { background: var(--fill-hover); } }
.dn-tree-row[aria-current="page"] { background: var(--fill-selected); }
.dn-tree-toggle { display: grid; place-items: center; flex: none; width: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); height: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); padding: 0; border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); cursor: pointer; }
.dn-tree-toggle > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: rotate var(--duration-base) var(--ease-standard); }
.dn-tree-toggle[aria-expanded="false"] > .dn-icon { rotate: -90deg; }
.dn-tree-row > a { display: flex; align-items: center; align-self: stretch; gap: var(--space-2); flex: 1; min-width: 0; color: var(--ink); font: var(--type-callout); text-decoration: none; }
.dn-tree-row > a > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-tree-row > a > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-tree-actions { display: none; flex: none; }
.dn-tree-actions > .dn-icon-button { width: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); height: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); }
.dn-tree-row:is(:hover, :focus-within, [aria-current="page"]) > .dn-tree-actions { display: flex; }
.dn-ws-home { display: grid; align-content: start; gap: var(--space-8); width: 100%; max-width: var(--content-max); margin-inline: auto; }
.dn-ws-home h2 { margin: 0 0 var(--space-2); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-footnote-size)/var(--type-footnote-line) var(--font-sans); }
.dn-ws-path { color: var(--ink-tertiary); }
.dn-ws-menu { display: none; }
@media (max-width: 760px) { .dn-ws-menu { display: grid; } }
```

```html
<div class="dn-app ex-page is-tall">
  <nav class="dn-sidebar" aria-label="Sidebar">
    <button class="dn-workspace" type="button" aria-haspopup="menu"><span class="dn-mark is-sm" aria-hidden="true">H</span>Hillside Studio<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span><span class="dn-sidebar-count">⌘K</span></a>
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Inbox</span><span class="dn-sidebar-count">2</span></a>
    </div>
    <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading">Favorites<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">Product Spec</span></a></details>
    <details class="dn-sidebar-group" open>
      <summary class="dn-sidebar-heading">Team<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
      <ul class="dn-tree" aria-label="Team"><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="Collapse Product"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Product</span></a></div><ul><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="Collapse Launch 2.0"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Launch 2.0</span></a></div><ul><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Product Spec</span></a></div></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Launch Checklist</span></a></div></li></ul></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span>Backlog</span></a></div></li></ul></li><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="false" aria-label="Expand Engineering"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Engineering</span></a></div></li></ul>
    </details>
    <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading">Private<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><ul class="dn-tree" aria-label="Private"><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Reading Notes</span></a></div></li></ul></details>
    <div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-template"/></svg><span class="dn-sidebar-label">Templates</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-sidebar-label">Trash</span></a></div>
  </nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-ws-menu" type="button" aria-label="Open sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>Home</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="New page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div></header>
    <div class="dn-app-content"><div class="dn-ws-home">
      <section aria-label="Recent edits"><h2>Recent edits</h2><ul class="dn-rows">
        <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Product Spec</span><span class="dn-rows-detail"><span class="dn-ws-path">Product / Launch 2.0</span> — Edited 10m ago</span></a></li>
        <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Backlog</span><span class="dn-rows-detail"><span class="dn-ws-path">Product</span> — Sam added 3 items 1h ago</span></a></li>
      </ul></section>
      <section aria-label="Mentions"><h2>Mentions</h2><ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">Y</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Yao mentioned you in Launch Checklist</span><span class="dn-rows-detail">Should rollout start at 5%? @Maya please confirm.</span></a><span class="dn-rows-meta">10:24</span></li>
        <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">S</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Sam replied to your comment</span><span class="dn-rows-detail">Added screenshots for attachment import.</span></a><span class="dn-rows-meta">Yesterday</span></li>
      </ul></section>
    </div></div>
  </div>
</div>
```

### Narrow Screens

- Sidebar collapses into a slide-out drawer that closes on navigation; disclosure arrows expand to `hit-min` separately from the title; drag-to-move moves into More › Move to….

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Sidebar uses `List` + `OutlineGroup` for native arrows, drag reorder, and keyboard navigation; ⌘-double-click opens a new window or `.tabbingMode` tab; Finder drag exports Markdown.

```swift
NavigationSplitView {
    List(selection: $selection) {
        Section("Favorites") { ForEach(favorites) { PageRow(page: $0) } }
        Section("Team") { OutlineGroup(teamPages, children: \.childrenIfAny) { PageRow(page: $0) } }
        Section("Private") { OutlineGroup(privatePages, children: \.childrenIfAny) { PageRow(page: $0) } }
    }.contextMenu(forSelectionType: Page.ID.self) { PageActions(ids: $0) }.dropDestination(for: Page.TransferID.self) { ids, _ in move(ids) }
} detail: { PageView(page: selectedPage) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Pages">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">Team</p>
    <ul class="dn-tree" aria-label="Team"><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="Collapse Product"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Product</span></a></div><ul><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="Collapse Launch 2.0"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Launch 2.0</span></a></div><ul><li><div class="dn-tree-row" aria-current="page"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Product Spec</span></a></div></li></ul></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span>Backlog</span></a></div></li></ul></li></ul>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title"><span class="dn-ws-path">Product / Launch 2.0 /</span> Product Spec</span><button class="dn-glass dn-glass-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>Product Spec</h1><p>2.0 aims for zero-friction migration: notes, attachments, and share links stay intact.</p><h2>Scope</h2><ul><li>Preserve attachments on import</li><li>Expiring share links</li></ul></article></div>
  </div>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Drill-down lists replace the tree: Home lists top-level pages; each page shows body first, subpages below ("3 subpages"); New sits top-right; long-press exposes Favorite, Move to, Copy Link, Delete.

```swift
NavigationStack(path: $path) {
    List {
        Section("Recent") { ForEach(recent) { PageLink(page: $0) } }
        Section("Team") { ForEach(teamPages) { PageLink(page: $0) } }
    }.navigationTitle("Hillside Studio").navigationDestination(for: Page.self) { PageView(page: $0) }.toolbar { Button("New", systemImage: "square.and.pencil", action: newPage) }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-edit"/></svg></button></div>
  <h3 class="ex-ios-large">Hillside Studio</h3>
  <section class="dn-list-section"><p class="dn-list-header">Recent edits</p><ul class="dn-list"><li class="dn-list-row">Product Spec<span class="dn-list-value">10m ago</span></li><li class="dn-list-row">Backlog<span class="dn-list-value">1h ago</span></li></ul></section>
  <section class="dn-list-section"><p class="dn-list-header">Team</p><ul class="dn-list"><li class="dn-list-row">Product<span class="dn-list-value">3 subpages</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">Weekly Sync<span class="dn-list-value">Database</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
</div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| New workspace | One "Get Started" page in tree; Home shows "Create a page or start from a template" + 2 buttons |
| No access | Hidden from tree; link opens [Error](error.md) ("No access" + "Request access") |
| Deleted page | Hidden from tree; link opens with top banner ("This page is in Trash" + "Restore") |
| Invalid drop | No drop indicator line; releasing snaps row back (never nest inside own descendant) |
| Offline | Muted line at sidebar top ("Offline — changes sync when connected"); tree remains usable |

## Don'ts

- Adding emoji icons or colorful covers to every page, turning the sidebar into a sticker wall.
- Putting "Good afternoon", quotes, or tip cards on Workspace Home.
- Indenting ten-plus levels until titles clip to two characters.
- Deleting a parent page without warning that subpages are also trashed, or styling Recent/Favorites inconsistently with the tree.

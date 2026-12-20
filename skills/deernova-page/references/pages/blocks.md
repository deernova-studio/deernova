# Block Editor

Documents are composed of blocks (paragraph, heading, to-do, callout, toggle, quote, code, image, subpage, embed, database). Covers inserting, moving, converting, and rendering blocks; see [Editor](editor.md) for the outer shell.

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Block handle | Left-margin `+` (insert below) and grip (drag / block menu) on hover | Yes |
| Slash menu | `/` on empty line opens grouped menu (Recent, Basic, Media, Advanced) with live filter | Yes |
| Block menu | Grip click: Turn into, Duplicate, Move to, Copy block link, Comment, Delete | Yes |
| Empty prompt | Muted "Type / to insert" shown only on the focused empty line | Yes |
| Selection | Esc or marquee drag highlights whole blocks with `fill-selected` for batch actions | Yes |

- **Margin handles, full keyboard.** Handles align to line 1 without shifting text. Markdown prefixes convert inline (`#`, `[]`, `>`, `"`, `` ``` ``); ⌘⇧↑↓ moves; Tab nests; spacing comes from block type; extra Enters only create empty blocks.
- **Semantic color only.** Selection uses `fill-selected`. Callouts have three tones only—default (`surface-sunken`), warning (`warning-soft`), danger (`danger-soft`)—with stroke icons (`info`, `warning`, `error`), never emoji.
- **Lossless converts & quiet embeds.** Conversions keep text and children (omitting invalid targets); pasted URLs show a domain card until Expand Preview is clicked.

## Web

```css
.dn-doc > :has(> .dn-block-handle, > .dn-slash) { position: relative; }
.dn-block-handle { position: absolute; top: 0; right: calc(100% + var(--space-1)); display: flex; align-items: center; height: 1lh; opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-block-handle > button { display: grid; place-items: center; width: var(--hit-min); height: var(--hit-min); padding: 0; border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); cursor: pointer; }
.dn-block-handle > button:last-child { cursor: grab; }
.dn-block-handle > button:hover { background: var(--fill-hover); color: var(--ink-secondary); }
.dn-block-handle .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-doc > :hover > .dn-block-handle, .dn-doc > .is-hover > .dn-block-handle, .dn-block-handle:focus-within { opacity: 1; }
.dn-doc > .is-selected { border-radius: var(--radius-xs); background: var(--fill-selected); box-shadow: 0 0 0 var(--space-1) var(--fill-selected); }
.dn-doc .is-empty::before { content: attr(data-placeholder); color: var(--ink-tertiary); pointer-events: none; }
.dn-slash { position: absolute; top: calc(100% + var(--space-1)); left: 0; z-index: var(--z-dropdown); width: 280px; max-height: 320px; overflow-y: auto; }
.dn-slash-typed { color: var(--ink); }
.dn-todo { display: flex; align-items: flex-start; gap: var(--space-2); margin: 0 0 var(--space-1); }
.dn-todo.is-done > span:last-child { color: var(--ink-tertiary); }
.dn-callout { display: flex; align-items: flex-start; gap: var(--space-3); margin: 0 0 var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--surface-sunken); }
.dn-callout > .dn-icon { flex: none; width: var(--icon-size-md); height: 1lh; color: var(--ink-secondary); }
.dn-callout > div > :last-child { margin-bottom: 0; }
.dn-callout.is-warning { background: var(--warning-soft); }
.dn-callout.is-warning > .dn-icon { color: var(--warning); }
.dn-callout.is-danger { background: var(--danger-soft); }
.dn-callout.is-danger > .dn-icon { color: var(--danger); }
.dn-toggle { margin: 0 0 var(--space-3); }
.dn-toggle > summary { display: flex; align-items: center; gap: var(--space-1); margin-left: calc(-1 * var(--space-6)); list-style: none; cursor: pointer; }
.dn-toggle > summary::-webkit-details-marker { display: none; }
.dn-toggle > summary > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); margin-right: var(--space-1); color: var(--ink-tertiary); transition: rotate var(--duration-base) var(--ease-standard); }
.dn-toggle:not([open]) > summary > .dn-icon { rotate: -90deg; }
.dn-toggle > :not(summary) { margin-top: var(--space-2); }
.dn-doc blockquote { margin: 0 0 var(--space-3); padding-left: var(--space-4); border-left: var(--stroke-control) solid var(--ink); }
.dn-subpage { display: flex; align-items: center; gap: var(--space-2); margin: 0 0 var(--space-1); color: var(--ink); text-decoration: underline; text-decoration-color: var(--line-control); text-underline-offset: 3px; }
.dn-subpage > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-embed { margin: 0 0 var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); color: var(--ink); text-decoration: none; }
.dn-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-6); margin: 0 0 var(--space-3); }
/* Without a pointer there is no hover, so no handle: a long press selects the block instead. */
@media (hover: none), (max-width: 760px) { .dn-block-handle { display: none; } }
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Launch 2.0</button><div class="dn-toolbar-actions"><span class="dn-save-state">Saved</span><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div></header>
  <div class="dn-editor"><div class="dn-editor-scroll"><article class="dn-doc">
    <h2>Scope</h2>
    <p class="is-hover"><span class="dn-block-handle"><button type="button" aria-label="Insert below"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button type="button" aria-label="Drag or open block menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-grip"/></svg></button></span>This release covers migration and sharing only; the editor stays unchanged.</p>
    <label class="dn-todo is-done"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span>Document legacy export format</span></label>
    <label class="dn-todo"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span>Preserve attachments on import</span></label>
    <p><span class="dn-slash-typed">/to</span><span class="dn-menu dn-slash" role="listbox" aria-label="Insert">
      <span class="dn-menu-heading">Basic</span><span class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-menu-label">To-do</span><span class="dn-menu-shortcut">[]</span></span>
      <span class="dn-menu-heading">Advanced</span><span class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-menu-label">Task database</span></span>
    </span></p>
  </article></div></div>
</div></div>
```

Block variants (callout, selected warning, toggle, quote, subpage, embed, columns):

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Launch 2.0</button><div class="dn-toolbar-actions"><span class="dn-save-state">Saved</span><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div></header>
  <div class="dn-editor"><div class="dn-editor-scroll"><article class="dn-doc">
    <div class="dn-callout"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg><div><p>Legacy share links stay valid until Dec 31, then redirect to the new page.</p></div></div>
    <div class="dn-callout is-warning is-selected"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg><div><p>Attachments over 2 GB are skipped and listed in the import summary.</p></div></div>
    <details class="dn-toggle" open><summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><strong>Why defer editor changes</strong></summary><p>Shipping two changes together blurs regressions; editor updates move to 2.1.</p></details>
    <blockquote><p>Users only notice migration when something breaks.</p></blockquote>
    <a class="dn-subpage" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg>Migration Test Log</a>
    <a class="dn-embed dn-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span class="dn-item-text"><span class="dn-item-title">Legacy Export Spec</span><span class="dn-item-detail">help.example.com</span></span><svg class="dn-icon dn-item-end" aria-hidden="true"><use href="#dn-external"/></svg></a>
    <div class="dn-columns"><div><h2>Migration</h2><p>Notes, attachments, tags.</p></div><div><h2>Sharing</h2><p>Links, access, expiry.</p></div></div>
  </article></div></div>
</div></div>
```

### Narrow Screens

- No hover handle: long-press selects a block with floating menu and drag reorder; keyboard `+` opens a searchable two-column insert sheet; columns stack vertically.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Handles and `/` menu mirror Web (`Insert` also sits in the menu bar with shortcuts); block menu uses `.contextMenu` with a `Turn into` submenu; Finder drops become blocks.

```swift
BlockList(blocks: $document.blocks) { block in
    BlockView(block: block).overlay(alignment: .topLeading) { BlockHandle(block: block).offset(x: -48) }.draggable(block.transferID)
        .contextMenu {
            Menu("Turn into") { ForEach(block.convertibleKinds) { k in Button(k.title) { convert(block, to: k) } } }
            Button("Copy block link") { copyLink(block) }; Button("Delete", role: .destructive) { delete(block) }
        }
}.commands { CommandMenu("Insert") { Button("To-do") { insert(.todo) }.keyboardShortcut("4", modifiers: [.command, .option]) } }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Product Spec</span></div>
  <div class="ex-mac-pad"><article class="dn-doc"><h1>Product Spec</h1><p class="is-selected">This release covers migration and sharing only.</p>
    <div class="dn-menu ex-block-menu" role="menu" aria-label="Block">
      <button class="dn-menu-item" type="button" role="menuitem" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg><span class="dn-menu-label">Turn into</span><svg class="dn-icon dn-menu-more" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
      <button class="dn-menu-item" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg><span class="dn-menu-label">Comment</span><span class="dn-menu-shortcut">⌘⌥M</span></button>
      <div class="dn-menu-separator" role="separator"></div>
      <button class="dn-menu-item" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-menu-label">Delete</span><span class="dn-menu-shortcut">⌫</span></button>
    </div>
  </article></div>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Keyboard `+` opens a two-column searchable insert sheet; long-press selects for Convert/Duplicate/Delete and drag reorder; to-do checkboxes use a `hit-min` tap target.

```swift
EditorView(document: $document)
    .toolbar { ToolbarItemGroup(placement: .keyboard) { Button("Insert", systemImage: "plus") { showsInsert = true }; FormatButtons() } }
    .sheet(isPresented: $showsInsert) { InsertPanel(onPick: insert).presentationDetents([.medium]) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Launch 2.0</button></div><article class="dn-doc"><h1>Product Spec</h1><p>Migration and sharing only.</p><p class="is-empty" data-placeholder="Type / to insert"></p></article></div>
  <div class="ex-sheet-panel">
    <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search blocks" aria-label="Search blocks"></label>
    <p class="dn-menu-heading">Basic</p>
    <div class="dn-insert-grid"><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg>To-do</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg>List</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg>Subpage</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg>Callout</button></div>
  </div>
</div></div>
```

```css
.dn-insert-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-2); }
.dn-insert-grid > button { display: flex; align-items: center; gap: var(--space-2); min-height: var(--hit-min); padding: 0 var(--space-3); border: 0; border-radius: var(--radius-md); background: var(--surface-raised); color: var(--ink); font: var(--type-body); text-align: left; }
.dn-insert-grid .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
```

## States

| State | Behavior |
| --- | --- |
| No `/` match | Shows "No block named 'gantt'"; Enter leaves "/gantt" as text |
| Dragging | Dragged block dims; 2px ink line marks drop slot, right-edge line creates columns |
| Pasting Markdown | Parses into blocks with toast ("Pasted 12 blocks" + Undo) |
| Embed failed | Keeps domain and title with muted "Preview unavailable"; link stays clickable |
| Uploading image | Reserves final aspect slot with preview and progress; failure shows reason + Retry |
| Multi-delete | Deletes immediately with toast ("Deleted 8 blocks" + Undo), no confirmation |

## Don'ts

- Offering rainbow text/block palettes or emoji callout icons.
- Keeping handles permanently visible or shifting text right on hover.
- Dumping dozens of ungrouped items in `/` without search.
- Using blank Enter lines for spacing or preserving pasted webpage fonts and colors.

# Sidebar

Primary app navigation, top to bottom: global entries with icons (New, Search, Scheduled…), collapsible project-grouped threads (plain text, no icons), and an account/settings footer. Used on macOS, iPadOS, and desktop Web; collapses to a navigation stack or drawer on iPhone and narrow Web viewports.

**Required**: global entries (icon, label, optional shortcut), groups (name, open state, items), active item, and account/settings footer.

## Sizes

<!-- tokens:sidebar -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `row-height` | 36 | 44 | 40 | Minimum height for sidebar items and list rows. |
| `row-padding-x` | 10 | 16 | 12 | Horizontal row padding; inset dividers align here. |
| `row-radius` | 8 | 10 | 8 | Corner radius for hover and selected row fills. |
| `row-gap` | 2 | 0 | 2 | Gap between sidebar items. Touch lists use dividers with zero gap. |
<!-- /tokens -->

- **macOS / iPadOS**: use native `NavigationSplitView` sidebar (floating glass, system row sizing—never paint a solid background).
- **Web**: width `sidebar-width`, `surface` background (one step brighter than canvas), 1px `line` right border, user-resizable.
- **Rows**: height `row-height`, gap `row-gap`, horizontal padding `row-padding-x`, `row-radius`, inset `space-2` from sidebar edges. Hover `fill-hover`; active `fill-selected` (keep weight regular, never solid black).
- **Global entries**: `icon-size-md` icon in `ink-secondary`, `type-body` `ink` label.
- **Groups**: `footnote` regular `ink-tertiary` heading (`<span>` + trailing chevron to collapse; non-collapsible `p`/`legend` headings have no hover state), `space-4` between groups. Empty groups keep their heading with "No threads yet" in `ink-tertiary`.
- **Threads**: `callout` `ink`, no icons, single-line ellipsis (show full title on hover). Trailing `icon-size-sm` status: `spinner` when running, `warning` icon when awaiting approval, 6px `ink` dot for unread replies. On hover, swap the status slot for a trailing "More" button (rename, pin, delete); use a context/long-press menu on touch.
- **Scrolling & footer**: keep global entries and footer pinned while `.dn-sidebar-scroll` scrolls. Footer has a 1px `line` top border, default [Avatar](avatar.md), `callout` name, and settings gear. Counts and shortcuts sit right-aligned in `caption` tabular figures (`ink-tertiary`).

## Web

```css
.dn-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: var(--sidebar-width);
  max-width: 100%;
  padding: var(--space-2);
  min-height: 0;
  border-right: var(--stroke-line) solid var(--line);
  background: var(--surface);
}
/* Only the middle list scrolls; global entries and footer stay pinned */
.dn-sidebar-scroll { display: flex; flex: 1; flex-direction: column; gap: var(--space-4); min-height: 0; margin-inline: calc(var(--space-2) * -1); padding-inline: var(--space-2); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.dn-sidebar-section, .dn-sidebar-group { display: flex; flex-direction: column; gap: var(--row-gap); }
.dn-sidebar-group { interpolate-size: allow-keywords; }
.dn-sidebar-group::details-content { display: flex; flex-direction: column; gap: var(--row-gap); block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-sidebar-group[open]::details-content { block-size: auto; }
@media (prefers-reduced-motion: reduce) { .dn-sidebar-group::details-content { transition: none; } }
/* Below breakpoint-sm, hide the docked sidebar and open it via the top-bar drawer button */
@media (max-width: 760px) { .dn-app > .dn-sidebar { display: none; } }
.dn-sidebar-heading {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--row-height);
  margin: 0;
  padding: 0 var(--row-padding-x);
  overflow: hidden;
  border-radius: var(--row-radius);
  color: var(--ink-tertiary);
  font: var(--type-footnote);
  white-space: nowrap;
  list-style: none;
}
/* Only collapsible summary headings are clickable; p or legend headings stay static */
summary.dn-sidebar-heading { cursor: pointer; }
.dn-sidebar-heading > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-sidebar-heading::-webkit-details-marker { display: none; }
.dn-sidebar-heading .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-sidebar-group:not([open]) > .dn-sidebar-heading .dn-icon { transform: rotate(-90deg); }
@media (hover: hover) { summary.dn-sidebar-heading:hover { color: var(--ink-secondary); } }
.dn-sidebar-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  min-height: var(--row-height);
  padding: 0 var(--row-padding-x);
  border-radius: var(--row-radius);
  color: var(--ink);
  font: var(--type-body);
  text-decoration: none;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
.dn-sidebar-group .dn-sidebar-item { font: var(--type-callout); }
.dn-sidebar-item .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
@media (hover: hover) { .dn-sidebar-item:hover { background: var(--fill-hover); } }
.dn-sidebar-item:active { background: var(--fill-selected); }
.dn-sidebar-item[aria-current="page"] { background: var(--fill-selected); }
.dn-sidebar-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Thread status after the title: running spinner, awaiting approval, or unread dot */
.dn-sidebar-item > .dn-sidebar-status { --loader-size: var(--icon-size-sm); flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); }
.dn-sidebar-item > .dn-sidebar-status.is-waiting { color: var(--warning); }
.dn-sidebar-item > .dn-sidebar-status.is-unread { width: 6px; height: 6px; margin-inline: 3px; border-radius: var(--radius-full); background: var(--ink); }
/* Thread row: swap status for More on hover; keep background on the row wrapper */
.dn-sidebar-row { display: flex; align-items: center; min-width: 0; border-radius: var(--row-radius); transition: background-color var(--duration-instant) var(--ease-standard); }
.dn-sidebar-row > .dn-sidebar-item { flex: 1; background: transparent; }
@media (hover: hover) { .dn-sidebar-row:hover { background: var(--fill-hover); } }
.dn-sidebar-row:is(:has(> .dn-sidebar-item:active), :has(> [aria-current="page"])) { background: var(--fill-selected); }
.dn-sidebar-row > .dn-sidebar-action { display: none; margin-inline-end: calc(var(--row-padding-x) - (var(--button-height-sm) - var(--icon-size-sm)) / 2); }
@media (hover: hover) {
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-action { display: inline-grid; }
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-item { padding-inline-end: var(--space-1); }
  .dn-sidebar-row:is(:hover, :focus-within, :has(> [aria-expanded="true"])) > .dn-sidebar-item > .dn-sidebar-status { display: none; }
}
.dn-sidebar-empty { display: flex; align-items: center; min-height: var(--row-height); margin: 0; padding: 0 var(--row-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-sidebar-count { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-sidebar-footer {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: auto;
  padding: var(--space-2) var(--row-padding-x) 0;
  border-top: var(--stroke-line) solid var(--line);
  font: var(--type-callout);
}
```

```html
<nav class="dn-sidebar" aria-label="Sidebar">
  <div class="dn-sidebar-section">
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span class="dn-sidebar-label">New</span><span class="dn-sidebar-count">⌘N</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">Automations</span></a>
  </div>
  <div class="dn-sidebar-scroll">
  <details class="dn-sidebar-group" open>
    <summary class="dn-sidebar-heading"><span>deernova-style</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
    <div class="dn-sidebar-row"><a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Acme UI style guide cleanup</span><dn-loader class="dn-sidebar-status" name="spinner" aria-label="Running"></dn-loader></a><button class="dn-icon-button is-sm dn-sidebar-action" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
    <div class="dn-sidebar-row"><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Homepage elk walk animation</span><span class="dn-sidebar-status is-unread" role="img" aria-label="Unread reply"></span></a><button class="dn-icon-button is-sm dn-sidebar-action" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </details>
  <details class="dn-sidebar-group" open>
    <summary class="dn-sidebar-heading"><span>dumbo</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
    <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Sandboxed assistant code review</span></a>
  </details>
  </div>
  <div class="dn-sidebar-footer"><span class="dn-avatar" aria-hidden="true">A</span><span class="dn-sidebar-label">Alex Lin</span><span class="dn-sidebar-count">Pro</span><button class="dn-icon-button" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button></div>
</nav>
```

## SwiftUI

Use the native `NavigationSplitView` sidebar with collapsible `Section` groups; it handles glass and row metrics automatically.

```swift
NavigationSplitView {
    List(selection: $selection) {
        Label("New", systemImage: "plus").tag(Item.new)
        Label("Search", systemImage: "magnifyingglass").tag(Item.search)
        ForEach(projects) { project in
            Section(project.name, isExpanded: $expanded[project.id]) {
                ForEach(project.chats) { chat in
                    Text(chat.title).lineLimit(1).tag(Item.chat(chat.id))
                }
            }
        }
    }
    .navigationSplitViewColumnWidth(min: 220, ideal: Deernova.sidebarWidth, max: 360)
    .safeAreaInset(edge: .bottom) { AccountRow() }    // Avatar, name, settings
} detail: {
    DetailView(selection: selection)
}
.tint(.brandAccent)
```

## Don'ts

- Paint a solid background over the SwiftUI glass sidebar, or add backdrop blur to the Web sidebar.
- Set group headings in bold or all caps, or put icons on thread rows.
- Keep the thread "More" button permanently visible, or let long lists scroll the footer off-screen.
- Nest navigation beyond two levels or color-code sidebar icons (keep icons monochrome gray).

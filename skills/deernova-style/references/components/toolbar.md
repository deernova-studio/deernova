# Toolbar & Side Panel

Web app shell: [Sidebar](sidebar.md) on the left, content column in the middle (toolbar + thread + bottom [Composer](composer.md)), and an optional right side panel (terminal, preview, changes, files). On macOS and iPadOS, use system `NavigationSplitView`, `.toolbar`, and `.inspector` with native glass instead.

**Provide**: page title (clickable menu or rename), trailing toolbar buttons (icon, `aria-label`, pressed state), and side-panel tab list with active tab.

## Sizes

<!-- tokens:toolbar -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `toolbar-title-size` | 15 | 17 | 15 | Toolbar title font size (regular weight). |
| `panel-tab-height` | 28 | 36 | 32 | Tab height inside side-panel tab headers. |
<!-- /tokens -->

- **Toolbar**: `toolbar-height`, opaque `canvas` fill, 1px `line` bottom border, sticky (`z-sticky`). Title on the left (`toolbar-title-size`, regular weight, `ink`, trailing chevron opening a menu with `fill-selected` when open). Trailing [icon buttons](button.md) separated by `gap-tight` (2px), using `fill-selected` when pressed.
- **Spacing next to icon buttons**: a filled button (primary, secondary, `fill-selected` chip), text button, or avatar stays at least `gap-stack` from neighboring buttons (`check-ui` reports less as an error).
- Below `breakpoint-sm` with a collapsed sidebar, show a sidebar toggle icon button left of the title.
- **Content column**: thread max width `content-max`, horizontal padding `page-margin` + `space-3`; Composer keeps `page-margin` horizontal margin.
- **Side panel**: 1px `line` left border, `canvas` fill, 40% default width (resizable). Tab header matches `toolbar-height` and bottom border; tabs are `panel-tab-height` tall (`fill-selected` + `ink` active, `ink-secondary` inactive). Keep close/expand actions outside `dn-panel-tablist` (`role="tablist"`), scroll tabs horizontally into view (`scrollIntoView({ inline: "nearest", block: "nearest" })`) on open/switch, and wire `role="tabpanel"` via `aria-labelledby` / `aria-controls`.
- **In-content view tabs** (e.g., database views or mobile board columns) reuse the same tab group with `is-plain` (auto height, bottom padding, scrollable, no custom underline bar).
- Below `breakpoint-md` (960px), the side panel becomes an overlay [drawer](sheet.md); below `breakpoint-sm` (760px), the sidebar also collapses to a drawer.

## Web

```css
.dn-app { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; height: 100dvh; background: var(--canvas); color: var(--ink); }
.dn-app > .dn-app-main:only-child { grid-column: 1 / -1; }
.dn-app > .dn-app-main { grid-column: 2; } /* always the wide column, with or without a sidebar, so a side panel lands in the third */
.dn-app-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-app-content { flex: 1; min-height: 0; overflow: auto; scrollbar-gutter: stable both-edges; padding: var(--space-6) calc(var(--page-margin) + var(--space-3)); }

.dn-toolbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--toolbar-height);
  padding: 0 var(--space-2) 0 var(--space-3);
  border-bottom: var(--stroke-line) solid var(--line);
  background: var(--canvas);
}
.dn-toolbar-title {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
  height: var(--button-height-md);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink);
  font: var(--weight-regular) var(--toolbar-title-size)/1 var(--font-sans);
  cursor: pointer;
}
.dn-toolbar-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-toolbar-title .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-secondary); }
@media (hover: hover) { button.dn-toolbar-title:hover { background: var(--fill-hover); } }
button.dn-toolbar-title:is(:active, [aria-expanded="true"]) { background: var(--fill-selected); }
.dn-toolbar-actions { display: flex; align-items: center; gap: var(--gap-tight); margin-left: auto; }
/* Icon buttons use gap-tight; filled/text buttons and avatars keep gap-stack from adjacent buttons */
.dn-toolbar-actions > :not(.dn-icon-button) + *, .dn-toolbar-actions > * + :not(.dn-icon-button) { margin-inline-start: calc(var(--gap-stack) - var(--gap-tight)); }
.dn-toolbar .dn-icon-button[aria-pressed="true"], .dn-panel-tabs .dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-toolbar .dn-icon-button[aria-pressed="true"]::after, .dn-panel-tabs .dn-icon-button[aria-pressed="true"]::after { background-color: var(--fill-selected); }

.dn-panel { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-panel-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  height: var(--toolbar-height);
  padding: 0 var(--space-2);
  border-bottom: var(--stroke-line) solid var(--line);
}
/* Isolate tabs in role="tablist" so only tabs scroll horizontally while trailing actions stay fixed */
.dn-panel-tablist { display: flex; flex: 1; align-items: center; gap: 2px; min-width: 0; height: 100%; overflow-x: auto; scrollbar-width: none; }
.dn-panel-tabs [role="tab"] {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--panel-tab-height);
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
}
@media (hover: hover) { .dn-panel-tabs [role="tab"]:hover { color: var(--ink); } }
.dn-panel-tabs [role="tab"][aria-selected="true"] { background: var(--fill-selected); color: var(--ink); }
.dn-panel-tabs [role="tab"] > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-panel-tabs.is-plain { height: auto; padding: 0 0 var(--space-2); overflow-x: auto; scrollbar-width: none; }
.dn-panel-tabs .dn-panel-actions { display: flex; flex: none; align-items: center; gap: 2px; margin-left: auto; padding-left: var(--space-1); }
/* Keep gap-stack between filled/text buttons and adjacent icon buttons */
.dn-panel-tabs .dn-panel-actions > :not(.dn-icon-button) + *, .dn-panel-tabs .dn-panel-actions > * + :not(.dn-icon-button) { margin-inline-start: calc(var(--gap-stack) - 2px); }
.dn-panel-body { flex: 1; min-height: 0; overflow: auto; padding: var(--space-3) var(--space-4); font: var(--type-code); color: var(--ink-secondary); }
```

```html
<div class="dn-app dn-app-demo">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-toolbar-title" type="button"><span>Acme UI style guide</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="Tasks" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="Terminal" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="Changes" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content"><div class="dn-message-assistant">Content area: threads, cards, and task lists scroll here while the toolbar stays fixed.</div></div>
  </div>
  <aside class="dn-panel" aria-label="Side panel">
    <div class="dn-panel-tabs">
      <div class="dn-panel-tablist" role="tablist" aria-label="Panel tabs">
        <button type="button" role="tab" aria-selected="true" id="ex-panel-term-tab" aria-controls="ex-panel-term-tab-panel">Terminal</button>
        <button type="button" role="tab" aria-selected="false">Preview</button>
      </div>
      <div class="dn-panel-actions">
        <button class="dn-icon-button" type="button" aria-label="New tab"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="Close panel"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      </div>
    </div>
    <div role="tabpanel" id="ex-panel-term-tab-panel" aria-labelledby="ex-panel-term-tab" class="dn-panel-body">$ npm run dev<br>ready in 412 ms</div>
  </aside>
</div>
```

## SwiftUI

Use native `NavigationSplitView`, `.toolbar`, and `.inspector` on macOS and iPadOS so toolbars and side panels carry system glass:

```swift
NavigationSplitView {
    SidebarView()
} detail: {
    ThreadView()
        .navigationTitle(chat.title)
        .toolbarTitleMenu { RenameButton(); Button("Copy link") { … } }
        .toolbar {
            ToolbarItemGroup {
                Toggle("Terminal", systemImage: "terminal", isOn: $showsTerminal)
                Button("More", systemImage: "ellipsis") { … }
            }
        }
        .inspector(isPresented: $showsTerminal) { TerminalPanel() }   // side panel
}
```

## Don'ts

- Add glass or drop shadows to Web app toolbars or side panels (use opaque `canvas` + 1px `line`).
- Draw custom toolbars or solid toolbar backgrounds in SwiftUI.
- Set toolbar titles in bold or serif, or place more than 7 toolbar actions (overflow into "More").

# Command Palette

Press ⌘K (Ctrl-K on Windows) to open a top search bar for jumping to any command, page, thread, or file. Unlike [`/` commands](mention.md) scoped to the active message, the command palette acts across the whole app.

**Provide**: searchable items (commands, pages, threads, files, settings), item label, type icon, shortcut, recent items, and fallback actions on empty results (e.g. "Ask AI").

## Sizes

<!-- tokens:command -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `command-input-height` | 48 | 52 | 52 | Command palette search input height. |

| Token | Value | Usage |
| --- | --- | --- |
| `command-width` | `560px` | Command palette width. |
<!-- /tokens -->

- **Panel**: width `command-width` (`sheet-margin` on narrow viewports), `15vh` from top; `surface-raised` fill, `line` border, `sheet-radius`, `shadow-float`, over a half-strength `scrim` backdrop so underlying content stays visible.
- **Search input**: height `command-input-height`, flush at top with a leading search icon, trailing `caption` "Esc" hint, no box fill, and a 1px `line` bottom divider; `type-body` text.
- **Results**: same item spec as [menu](menu.md) (`menu-item-height`, `menu-radius - menu-padding` corners, matching group headings); max 8 visible items before scrolling.
- **Row**: type icon (`icon-size-md`, `ink-secondary`), name (matched characters `weight-semibold`), secondary path/detail on the right, and shortcut (`caption`, `ink-tertiary`, no spaces between keycaps).

## Behavior

- **Open/Close**: ⌘K toggles from anywhere (even inside inputs); Esc or clicking outside closes and restores prior focus. Input auto-focuses empty on every open.
- **Empty query**: show "Recent" and "Frequent" groups (up to 5 items each).
- **Search**: filter as you type, ranked by match relevance and grouped by type (supporting initials/pinyin matching). Show "Searching" at bottom during remote queries.
- **Keyboard**: ↑↓ wrap around ends, Enter executes, ⌘-Enter opens in a new tab or side panel; optional `>` (commands) or `#` (threads) prefixes.
- **Execution**: closes on run; commands needing an argument ("Move to…") enter a scoped sub-mode with a removable scope chip before the input (Backspace exits scope).
- **No results**: show `No results for "<query>"` plus 1–2 actions ("Ask AI about…", "Search all notes").

## Web

Use `<dialog>` with `showModal()` for focus trapping and Esc handling. Keep focus in the `role="combobox"` input and point `aria-activedescendant` at the active `role="option"` inside `role="listbox"`. Animate faster than [sheets](sheet.md): `duration-base` in, `duration-instant` out.

```css
.dn-command {
  box-sizing: border-box;
  width: min(100% - 2 * var(--sheet-margin), var(--command-width));
  max-width: none;
  padding: 0;
  overflow: hidden;
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--sheet-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
}
dialog.dn-command { margin: 15vh auto auto; }
.dn-command::backdrop { background: color-mix(in srgb, var(--scrim) 50%, transparent); }
.dn-command-search { display: flex; align-items: center; gap: var(--space-2); height: var(--command-input-height); padding: 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); }
.dn-command-search > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-command-search > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--type-body); }
.dn-command-search > input::placeholder { color: var(--ink-tertiary); }
.dn-command-scope { display: inline-flex; align-items: center; height: var(--mention-height); padding: 0 var(--mention-padding-x); border-radius: var(--mention-radius); background: var(--fill-selected); color: var(--ink); font: var(--type-callout); white-space: nowrap; }
.dn-kbd { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); letter-spacing: 0.04em; }
.dn-command-list { max-height: calc(var(--menu-item-height) * 8 + var(--menu-padding) * 2 + var(--space-6) * 2); overflow-y: auto; overscroll-behavior: contain; padding: var(--menu-padding); }
.dn-command-list .dn-suggest-item .dn-kbd { margin-inline-start: var(--space-3); }
.dn-command-empty { padding: var(--space-4) var(--menu-item-padding-x) var(--space-2); color: var(--ink-secondary); font: var(--type-callout); }
```

```html
<div class="dn-command" role="dialog" aria-label="Command palette">
  <div class="dn-command-search">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
    <input role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant="cmd-1" aria-label="Search commands, threads, and files" value="Weekly" placeholder="Search commands, threads, and files">
    <span class="dn-kbd">Esc</span>
  </div>
  <div class="dn-command-list" role="listbox" id="cmd-list">
    <div class="dn-suggest-heading">Threads</div>
    <div class="dn-suggest-item" role="option" id="cmd-1" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg><span class="dn-suggest-name">Summarize <mark>weekly</mark> report in 3 bullets</span><span class="dn-suggest-detail">Yesterday</span></div>
    <div class="dn-suggest-heading">Files</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>weekly</mark>-draft.md</span><span class="dn-suggest-detail">docs/weekly</span></div>
    <div class="dn-suggest-heading">Commands</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span class="dn-suggest-name">New <mark>weekly</mark> note</span><span class="dn-suggest-detail">From template</span><span class="dn-kbd">⌘N</span></div>
  </div>
</div>
```

Specimen renders inline; production pages use `<dialog class="dn-command">` with `showModal()`.

## SwiftUI

On macOS, build a floating panel via `.sheet` or a titleless `Window` containing `TextField` + `List(selection:)`, toggled with `.keyboardShortcut("k")` and dismissed via `.onKeyPress(.escape)`. Also expose common commands in `CommandMenu` so Help › Search indexes them. On iOS, use `.searchable` with search suggestions instead of a floating panel.

## Don'ts

- Limit the palette to commands while omitting threads and files.
- Skip auto-focusing the search field on open, or drop prior focus on close.
- Persist the previous query across opens, or leave an empty blank box when nothing matches.
- Over-darken the backdrop or center the panel vertically over active content.

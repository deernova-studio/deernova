# Menu & Select

Option lists anchored to a button or field for three jobs: contextual actions (`⋯` button, right-click), single-value selection (select dropdown), and navigation links (app/account switchers).

**Provide**: trigger control, item labels, plus optional icons, shortcuts, current value, and danger flags.

## Pick the Right Control

| Need | Use |
| --- | --- |
| 2–4 mutually exclusive options, always visible | [Segmented control](segmented.md) |
| Single value in a form | Select: custom-drawn dropdown on Web; `Picker` on SwiftUI |
| Commands on an item | Menu: `⋯` button, right-click, or long press |
| Navigation links (app/account switcher) | Disclosure link list styled like a menu |
| Searchable list, forms, or rich descriptions | Combobox, [popover, or sheet](sheet.md) |

## Sizes

<!-- tokens:menu -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `menu-item-height` | 28 | 44 | 36 | Height for menu items and dropdown options. |
| `menu-item-padding-x` | 8 | 10 | 10 | Horizontal padding for menu items. |
| `menu-font-size` | 14 | 17 | 15 | Menu item font size. |
| `menu-padding` | 4 | 6 | 6 | Menu panel padding and vertical spacing around dividers. |
| `menu-radius` | 8 | 12 | 12 | Corner radius for menus and popovers; item radius = `menu-radius` − `menu-padding`. |
| `menu-offset` | 4 | 8 | 8 | Offset between menu and its trigger control. |
| `menu-min-width` | 160 | 220 | 200 | Minimum menu width; never narrower than its trigger. |

| Token | Value | Usage |
| --- | --- | --- |
| `menu-max-width` | `320px` | Maximum menu width; overflowing text truncates with ellipsis. |
<!-- /tokens -->

- **Panel**: `surface-raised`, `stroke-line` `line` border, `menu-radius`, `shadow-float`, `z-dropdown`, `menu-padding`.
- **Items**: height `menu-item-height`, zero vertical padding, line-height 1, regular weight, `ink`, radius `menu-radius - menu-padding`. Single line with ellipsis; width fits content between `menu-min-width` (or trigger width) and `menu-max-width`.
- **Icons & marks**: `icon-size-md` (`space-2` gap); avatars/marks scale to `icon-size-lg` (20 desktop). Keep icon presence consistent across a menu.
- **Shortcuts, dividers, submenus**: right-aligned `caption` (`ink-tertiary`, min `space-6` gap); 1px `line` dividers inset `menu-item-padding-x` (`menu-padding` vertical margin) and `caption` `ink-tertiary` headings; at most one submenu level (`icon-size-sm` right chevron, top-aligned to parent).
- **Copy**: start commands with a verb, no period, append `…` when a modal or input follows (`Export…`).
- **Identity header & search**: non-interactive `dn-menu-header` (avatar, name, truncated email + divider) for account menus; `dn-menu-search` input at top for ~10+ options (auto-focused, ↑↓ move highlight, Enter selects, `dn-menu-empty` on miss + optional "Create…").
- **Glass header menus**: Website & Docs sticky headers only may use `.dn-menu.is-glass` (falls back to `surface-raised` on reduced transparency). Never use glass on Web App menus.

## States

- **Highlight**: hover and keyboard arrow selection share `fill-hover` with no underline or focus ring (one active item at a time).
- **Selected value**: reserve a leading `icon-size-sm` checkmark column (`dn-menu-check`) on left; mix non-checkable rows with an empty `dn-menu-gutter`. Never put checkmarks on the right or tint selected rows with `fill-selected`.
- **Long lists**: cap height, scroll internally, and scroll the current value into view on open.
- **Disabled & destructive**: keep disabled items in place at `opacity-disabled` (skipped by arrows). Place destructive items last after a divider in `danger` text (normal `fill-hover` background); confirm irreversible ones in a [sheet](sheet.md).

## Position & Motion

- Open `menu-offset` below trigger, leading-aligned (trailing-aligned on right-edge buttons), flipping above (`is-above`) if cramped and staying `space-2` inside viewport edges with `overscroll-behavior: contain`.
- Toggle on click (never hover); close on select, Esc, outside click, or focus exit, returning focus to trigger. Context menus open at pointer.
- Open: fade + scale `0.96 → 1` (`duration-base`, `ease-enter`); close: `1 → 0.96` (`duration-instant`, `ease-exit`); fade-only when reduced motion is enabled (see [Motion](../foundations/motion.md)).

## Keyboard

- **On trigger**: Enter/Space opens; ↓ opens on first item, ↑ on last.
- **In menu**: ↑↓ wrap, Home/End jump, type-ahead jumps by prefix, Enter runs (Space too in command menus), →/← open/close submenus, Esc closes, Tab closes and advances naturally.

## Web

- **Links**: disclosure `<button aria-expanded aria-controls>` + `<nav>` link list (no `role="menu"`).
- **Commands**: `aria-haspopup="menu"`, `role="menu"`, `role="menuitem"` / `menuitemcheckbox` / `menuitemradio` (`aria-checked`), `aria-keyshortcuts`, roving tabindex.
- **Select**: never use native `<select>` or `<datalist>` (OS popups break macOS layout and styling). Build `.dn-select` with a field-styled `<button type="button" role="combobox" aria-haspopup="listbox" aria-expanded aria-controls>` (sync a hidden `<input>` for form submit) or `<input role="combobox" aria-autocomplete="list">` when filterable. Place `.dn-menu[role="listbox"]` inside `.dn-select` with `role="option"` (`aria-selected`), track highlight via `aria-activedescendant` + `is-highlighted`, and apply `popover` to escape `overflow: hidden` ancestors.

```css
/* height: fit-content keeps panel flush against trigger inside flex rows */
.dn-menu-anchor { position: relative; display: inline-block; height: fit-content; }
.dn-menu-anchor > .dn-menu { position: absolute; top: calc(100% + var(--menu-offset)); left: 0; z-index: var(--z-dropdown); min-width: max(var(--menu-min-width), 100%); }
.dn-menu-anchor > .dn-menu.is-end { left: auto; right: 0; transform-origin: top right; }
.dn-menu-anchor > .dn-menu.is-above { top: auto; bottom: calc(100% + var(--menu-offset)); transform-origin: bottom left; }
.dn-menu-anchor > .dn-menu.is-above.is-end { transform-origin: bottom right; }
.dn-menu {
  box-sizing: border-box;
  flex: none; /* keep content width inside flex rows */
  min-width: var(--menu-min-width);
  max-width: min(var(--menu-max-width), 100vw - 2 * var(--space-2));
  max-height: min(24rem, 100dvh - 2 * var(--space-2));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--menu-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transform-origin: top left;
  transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), display var(--duration-base) allow-discrete;
}
.dn-menu[hidden] { display: none; opacity: 0; transform: scale(0.96); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-menu:not([hidden]) { opacity: 0; transform: scale(0.96); } }
.dn-menu.is-glass { border-color: var(--glass-stroke); background: var(--glass-fill); -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); }
.dn-menu-item {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: var(--menu-item-height);
  padding: 0 var(--menu-item-padding-x);
  border: 0;
  border-radius: calc(var(--menu-radius) - var(--menu-padding));
  background: none;
  color: var(--ink);
  font: var(--weight-regular) var(--menu-font-size)/1 var(--font-sans);
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
}
.dn-menu-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-menu-shortcut { margin-inline-start: var(--space-6); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-menu-item > .dn-menu-check { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); visibility: hidden; }
/* Empty gutter keeps labels aligned when checkable and plain items share a menu */
.dn-menu-gutter { flex: none; width: var(--icon-size-sm); }
.dn-menu-item:is([aria-checked="true"], [aria-selected="true"]) > .dn-menu-check { visibility: visible; }
.dn-menu-item > .dn-menu-more { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); }
@media (hover: hover) { .dn-menu-item:hover { background: var(--fill-hover); } }
.dn-menu-item:active { background: var(--fill-selected); }
.dn-menu-item:focus { outline: none; }
.dn-menu-item:focus-visible, .dn-menu-item[aria-expanded="true"] { background: var(--fill-hover); }
/* Select keeps focus on trigger; script adds is-highlighted to match aria-activedescendant */
.dn-menu-item.is-highlighted { background: var(--fill-hover); }
.dn-menu-item.is-danger { color: var(--danger); }
.dn-menu-item[aria-disabled="true"] { opacity: var(--opacity-disabled); pointer-events: none; }
.dn-menu-separator { height: var(--stroke-line); margin: var(--menu-padding) var(--menu-item-padding-x); border: 0; background: var(--line); }
.dn-menu-heading { margin: 0; padding: var(--space-2) var(--menu-item-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
/* Scale avatars and marks to icon-size-lg so they clear row edges */
.dn-menu-item > :is(.dn-avatar, .dn-mark) { width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-xs); font-size: var(--type-caption-size); }
.dn-menu-item > .dn-avatar { border-radius: var(--radius-full); }
/* Account menu identity header (non-interactive) */
.dn-menu-header { display: flex; align-items: center; gap: var(--space-2); min-width: 0; padding: var(--space-2) var(--menu-item-padding-x); }
.dn-menu-header > .dn-item-text { min-width: 0; }
.dn-menu-header .dn-item-title { font: var(--weight-medium) var(--menu-font-size)/var(--type-callout-line) var(--font-sans); }
.dn-menu-header .dn-item-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Searchable menu header */
.dn-menu-search { display: flex; align-items: center; gap: var(--space-2); height: var(--menu-item-height); margin: calc(-1 * var(--menu-padding)) calc(-1 * var(--menu-padding)) var(--menu-padding); padding: var(--menu-padding) calc(var(--menu-padding) + var(--menu-item-padding-x)); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); box-sizing: content-box; }
.dn-menu-search > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-menu-search > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--weight-regular) var(--menu-font-size)/1.2 var(--font-sans); text-overflow: ellipsis; }
.dn-menu-search > input::placeholder { color: var(--ink-tertiary); }
.dn-menu-search > input::-webkit-search-cancel-button { appearance: none; }
/* Empty search state */
.dn-menu-empty { display: flex; align-items: center; min-height: var(--menu-item-height); margin: 0; padding: 0 var(--menu-item-padding-x); color: var(--ink-tertiary); font: var(--weight-regular) var(--menu-font-size)/1.2 var(--font-sans); }
.dn-select { position: relative; display: grid; min-width: 0; }
.dn-select > button {
  box-sizing: border-box;
  width: 100%;
  height: var(--field-height);
  padding: 0 calc(var(--field-padding-x) + var(--icon-size-sm) + var(--space-1)) 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink);
  font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans);
  text-align: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  appearance: none;
}
/* Placeholder, invalid, and disabled states match text fields */
.dn-select > button.is-placeholder { color: var(--ink-tertiary); }
/* Inline combobox in setting rows hugs value up to 60% row width */
.dn-select:has(> .dn-input.is-inline) { flex: 0 1 auto; max-width: 60%; margin-left: auto; }
.dn-select > .dn-input.is-inline { max-width: none; margin-left: 0; }
.dn-select > button[aria-invalid="true"] { background: var(--danger-soft); }
.dn-select:has(> button:disabled) { opacity: var(--opacity-disabled); }
.dn-select > button:disabled { cursor: default; }
.dn-select > .dn-select-chevron { position: absolute; top: 50%; right: var(--field-padding-x); width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-tertiary); translate: 0 -50%; pointer-events: none; }
/* Select dropdown panel anchored below trigger */
.dn-select > .dn-menu { position: absolute; top: calc(100% + var(--menu-offset)); left: 0; z-index: var(--z-dropdown); min-width: 100%; }
.dn-select > .dn-menu.is-end { left: auto; right: 0; transform-origin: top right; }
.dn-select > .dn-menu.is-above { top: auto; bottom: calc(100% + var(--menu-offset)); transform-origin: bottom left; }
.dn-select > .dn-menu.is-above.is-end { transform-origin: bottom right; }
/* Top-layer popover positioning inside overflow-clipping containers */
.dn-select > .dn-menu:popover-open { position: fixed; inset: auto; margin: 0; }
@media (prefers-reduced-motion: reduce) {
  .dn-menu[hidden] { transform: none; }
  @starting-style { .dn-menu:not([hidden]) { transform: none; } }
}
@media (prefers-reduced-transparency: reduce) { .dn-menu.is-glass { background: var(--surface-raised); -webkit-backdrop-filter: none; backdrop-filter: none; } }
```

```html
<div class="dn-row is-top">
  <div class="dn-field">
    <span class="dn-field-label" id="sort-label">Sort</span>
    <div class="dn-select">
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="sort-options" aria-labelledby="sort-label">Last edited</button>
      <svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg>
      <div class="dn-menu" id="sort-options" role="listbox" aria-labelledby="sort-label" hidden>
        <div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Last edited</span></div>
        <div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Created</span></div>
        <div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Title</span></div>
      </div>
    </div>
  </div>
  <div class="dn-menu" role="menu" aria-label="Note">
    <button class="dn-menu-item" type="button" role="menuitem" aria-keyshortcuts="Meta+R"><svg class="dn-icon" aria-hidden="true"><use href="#dn-edit"/></svg><span class="dn-menu-label">Rename</span><span class="dn-menu-shortcut">⌘R</span></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-keyshortcuts="Shift+Meta+C"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg><span class="dn-menu-label">Copy link</span><span class="dn-menu-shortcut">⇧⌘C</span></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-haspopup="menu" aria-expanded="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-menu-label">Move to</span><svg class="dn-icon dn-menu-more" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
    <button class="dn-menu-item" type="button" role="menuitem" aria-disabled="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg><span class="dn-menu-label">Export…</span></button>
    <div class="dn-menu-separator" role="separator"></div>
    <button class="dn-menu-item is-danger" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-menu-label">Delete</span></button>
  </div>
</div>
```

Specimen shows the command menu open alongside a collapsed select; in production, wrap command triggers in `.dn-menu-anchor` and toggle `hidden`, adding `is-above` / `is-end` when constrained.

## SwiftUI

On iOS 26 and macOS 26, system menus render as Liquid Glass automatically. Always use native `Menu`, `Picker`, and `.contextMenu`.

```swift
// Commands: ellipsis button
Menu {
    Button("Rename", systemImage: "pencil") { rename() }
        .keyboardShortcut("r")
    Button("Copy link", systemImage: "link") { copyLink() }
    Menu("Move to", systemImage: "folder") {
        ForEach(folders) { folder in
            Button(folder.name) { move(to: folder) }
        }
    }
    Divider()
    Button("Delete", systemImage: "trash", role: .destructive) { confirmDelete = true }
} label: {
    Label("More", systemImage: "ellipsis")
}

// Single selection: system adds checkmark
Picker("Sort", selection: $sort) {
    ForEach(SortOrder.allCases) { Text($0.title).tag($0) }
}
.pickerStyle(.menu)

// Right-click (macOS) / long-press (iOS)
.contextMenu {
    Button("Copy link", systemImage: "link") { copyLink() }
}
```

On iOS, for long or searchable lists (e.g. countries), push a view with `.pickerStyle(.navigationLink)` or use a [bottom sheet](sheet.md).

## Don'ts

- Hide primary screen actions inside a menu.
- Open menus on hover, or nest submenus more than one level deep.
- Use a dropdown for 2–4 options (use segmented controls) or skip search for 10+ options.
- Put `role="menu"` on navigation link lists, or use native `<select>` / `<datalist>` on Web.
- Put paragraphs, form inputs, or switches inside a menu (use a [popover or sheet](sheet.md)).
- Color-code icons or item fills (reserve color for destructive label text).
- Custom-draw menus or force opaque backgrounds onto system menus on macOS/iOS.
- Apply glass or blur to Web App menus (reserved for Website & Docs headers).

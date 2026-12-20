# Tooltip & Hover Overlays

Brief pointer/focus label for icon-only buttons, shortcuts, or truncated text. Hover cards are the larger preview variant for links or people.

**Provide**: short label (typically the button's name) and optional shortcut; hover cards need a title and 1–2 lines of summary.

## When to Use

| Case | Use |
| --- | --- |
| Icon-only button name and shortcut | Tooltip |
| Full text for truncated labels | Tooltip |
| Explanations or instructions | On-page help text, or [popover](sheet.md) |
| Links, buttons, or inputs inside overlay | [Popover](sheet.md) |
| Preview a link, file, or person | Hover card |
| Required info (errors, limits, pricing) | Write directly on the page, never hide in a tooltip |

## Sizes

<!-- tokens:tooltip -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tooltip-height` | 24 | 28 | 28 | Single-line tooltip height; expands if wrapped to two lines. |
| `tooltip-padding-x` | 8 | 10 | 10 | Horizontal tooltip padding. |
| `tooltip-font-size` | 12 | 13 | 13 | Tooltip font size. |
| `tooltip-radius` | 6 | 8 | 8 | Tooltip corner radius. |

| Token | Value | Usage |
| --- | --- | --- |
| `tooltip-offset` | `8px` | Offset between tooltip and trigger control. |
| `tooltip-max-width` | `240px` | Max tooltip width; wraps up to two lines. |
| `tooltip-delay` | `500ms` | Hover delay before showing tooltips and hover cards. SwiftUI `.help()` uses system timing. (Web only) |
| `tooltip-skip-window` | `300ms` | Grace window after a tooltip closes during which adjacent tooltips open immediately. (Web only) |
<!-- /tokens -->

- Inverted pill: `accent` fill, `on-accent` text, `tooltip-radius`, `shadow-float`, `z-tooltip`; no arrow, no border.
- Single-line height `tooltip-height`, padding `tooltip-padding-x`, font `tooltip-font-size` regular; wraps up to 2 lines at `tooltip-max-width` (if longer, use a popover).
- Shortcut follows the label with `space-2` gap at 70% `on-accent`, `tabular-nums`.
- Copy: noun or verb phrase matching `aria-label`, no period, never "Click here...".
- Hover cards match [popover](sheet.md) surfaces (`surface-raised`, `line` border, `menu-radius`, `shadow-float`, `popover-padding`, max width `sheet-width-sm`).

## Placement

- Center below the trigger with `tooltip-offset` gap; flip above when space is tight (bottom-edge controls like Composer default above).
- Clamp at least `space-2` inside viewport edges.
- Never cover the trigger itself.

## Show & Dismiss

- **Pointer**: show after `tooltip-delay`; show immediately on adjacent controls while one is open or within `tooltip-skip-window`.
- **Keyboard**: show immediately on `:focus-visible`, dismiss on blur.
- **Dismiss**: on leave (100ms grace so users can move onto the tooltip), `Esc`, click, or scroll. At most one tooltip open.
- **Motion**: `duration-instant` opacity fade (`ease-enter` / `ease-exit`), no slide or scale.
- **Hover cards**: same `tooltip-delay`; stay open while hovered, close 300ms after leaving trigger and card. All card content must still be reachable by clicking the link.

## Touch

- Never show tooltips or hover cards on touch, and never map long-press to a tooltip. Rely on clear icons, accessible labels, or visible text labels.
- iPadOS with a trackpad or mouse shows system tooltips via SwiftUI `.help()`.

## Hover-Reveal Actions

Row or message action buttons (copy, more) follow the same overlay rules:

- Hide only inside `@media (hover: hover) and (pointer: fine)`; keep visible on touch or move into "More".
- Reveal on `:focus-within` and hide with `opacity` so buttons remain tabbable with zero layout shift.

## Web

- When a tooltip only mirrors `aria-label` (plus `aria-keyshortcuts`), mark the tooltip `aria-hidden="true"` to avoid double announcements; when it adds new info (full truncated text or disabled reason), use `role="tooltip"` + `aria-describedby`.
- Use `aria-disabled="true"` instead of `disabled` when a disabled button needs a tooltip.
- Never use the native `title` attribute.
- Position tooltips via script; use `popover="manual"` (or `"hint"` where supported) to render above modals, or `.dn-tooltip-anchor` for simple toolbars.

```css
.dn-tooltip {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: max-content;
  max-width: min(var(--tooltip-max-width), 100vw - 2 * var(--space-2));
  min-height: var(--tooltip-height);
  margin: 0;
  padding: var(--space-1) var(--tooltip-padding-x);
  border: 0;
  border-radius: var(--tooltip-radius);
  background: var(--accent);
  color: var(--on-accent);
  box-shadow: var(--shadow-float);
  font: var(--weight-regular) var(--tooltip-font-size)/var(--type-caption-line) var(--font-sans);
  overflow-wrap: anywhere;
  transition: opacity var(--duration-instant) var(--ease-enter), overlay var(--duration-instant) allow-discrete, display var(--duration-instant) allow-discrete;
}
.dn-tooltip[popover] { position: fixed; inset: auto; }
.dn-tooltip[popover]:not(:popover-open) { display: none; opacity: 0; transition-timing-function: var(--ease-exit); }
@starting-style { .dn-tooltip:popover-open { opacity: 0; } }
.dn-tooltip-shortcut { margin-inline-start: var(--space-2); color: color-mix(in srgb, var(--on-accent) 70%, transparent); font-variant-numeric: tabular-nums; }
.dn-tooltip-anchor { position: relative; display: inline-flex; }
.dn-tooltip-anchor > .dn-tooltip { position: absolute; top: calc(100% + var(--tooltip-offset)); left: 50%; z-index: var(--z-tooltip); translate: -50% 0; }
```

```html
<div class="dn-row">
  <button class="dn-icon-button" type="button" aria-label="New note" aria-keyshortcuts="Meta+N"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
  <span class="dn-tooltip-anchor">
    <button class="dn-icon-button" type="button" aria-label="Search" aria-keyshortcuts="Meta+K"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
    <span class="dn-tooltip" aria-hidden="true">Search<span class="dn-tooltip-shortcut">⌘K</span></span>
  </span>
  <button class="dn-icon-button" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button>
</div>
```

The specimen shows the tooltip open; in production, toggle it with the timing rules above.

## SwiftUI

`.help()` renders system tooltips on macOS and pointer-connected iPadOS (hidden on iPhone):

```swift
Button {
    search()
} label: {
    Image(systemName: "magnifyingglass")
}
.keyboardShortcut("k")
.accessibilityLabel("Search")
.help("Search")

// Truncated text: expose full value
Text(note.title)
    .lineLimit(1)
    .help(note.title)
```

For toolbar items, `Label("Search", systemImage: "magnifyingglass")` sets the accessibility label; add `.help()` for the tooltip. Use `.contextMenu(menuItems:preview:)` instead of custom hover cards.

## Don'ts

- Hide required info, long explanations, links, or buttons inside tooltips.
- Duplicate an already visible button label in a tooltip (unless adding a shortcut).
- Use `title`, skip keyboard focus triggers, or trigger tooltips on touch long-press.
- Add arrows, colored backgrounds, or borders, or show multiple tooltips at once.
- Show tooltips with zero delay or dismiss them when the pointer moves onto the tooltip.

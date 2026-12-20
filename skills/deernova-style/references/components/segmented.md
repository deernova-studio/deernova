# Segmented Control

Switch between 2–4 views or scopes of the same data, or 2–4 short mutually exclusive settings (e.g., Light, Dark, System).

**Required**: 2–4 short labels (or icons) and the bound selected value.

## Sizes

<!-- tokens:segmented -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `segmented-height` | 28 | 28 | 28 | Segment item height; outer track adds `segmented-padding` top and bottom. |
| `segmented-padding` | 2 | 2 | 2 | Track inset padding. |
| `segmented-padding-x` | 12 | 16 | 16 | Horizontal padding for each segment. |
| `segmented-font-size` | 13 | 14 | 14 | Segment label font size. |
| `segmented-radius` | 6 | Pill | Pill | Track corner radius; segment radius = track radius − `segmented-padding`. |
<!-- /tokens -->

- Track uses `fill-selected`; active segment uses `surface-raised` with `shadow-control`; labels use `ink-secondary` (inactive) and `ink` (active).
- Concentric radius: segment radius = `segmented-radius` − `segmented-padding` (rounded rect on desktop, pill on touch).
- Equal-width or content-width segments are both fine—keep all segments consistent within one control.

## Web

Use `button` elements with `aria-pressed` (or `role="tablist"` / `role="tab"` when switching panels).

```css
.dn-segmented {
  display: inline-flex;
  gap: 2px;
  padding: var(--segmented-padding);
  border-radius: var(--segmented-radius);
  background: var(--fill-selected);
}
.dn-segmented button {
  position: relative;
  height: var(--segmented-height);
  padding: 0 var(--segmented-padding-x);
  border: 0;
  border-radius: calc(var(--segmented-radius) - var(--segmented-padding));
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-medium) var(--segmented-font-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-segmented button:hover { color: var(--ink); } }
.dn-segmented button[aria-pressed="true"], .dn-segmented button[aria-selected="true"] { background: var(--surface-raised); color: var(--ink); box-shadow: var(--shadow-control); }
```

```html
<div class="dn-segmented" role="group" aria-label="View">
  <button type="button" aria-pressed="true">List</button>
  <button type="button" aria-pressed="false">Cards</button>
  <button type="button" aria-pressed="false">Calendar</button>
</div>
```

## SwiftUI

Use the native segmented `Picker` directly; no custom drawing needed.

```swift
Picker("View", selection: $mode) {
    Text("List").tag(Mode.list)
    Text("Cards").tag(Mode.cards)
    Text("Calendar").tag(Mode.calendar)
}
.pickerStyle(.segmented)
.labelsHidden()
```

## Don'ts

- Add more than 4 segments (use a [Menu or Select](menu.md) instead).
- Use it as an action button bar.
- Mix wildly different label lengths.

# Iconography

Gray line icons whose stroke matches adjacent text.

## Sizes

<!-- tokens:icon -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `icon-size-sm` | 14 | 17 | 16 | Icons inside buttons and tags. |
| `icon-size-md` | 16 | 20 | 18 | Icons in sidebars, lists, banners, and toolbars. |
| `icon-size-lg` | 20 | 24 | 24 | Icons in glass buttons and tab bars. |

| Token | Value | Usage |
| --- | --- | --- |
| `icon-stroke` | `1.75px` | Stroke width for line icons on a 24×24 viewBox, matching SF Symbols regular weight. (Web only) |
<!-- /tokens -->

## Source

Full icon, loader, and logo catalogs, SF Symbol mappings, and import syntax live in `deernova-material` ([Icons](../../../deernova-material/references/icons.md)). Use `@deernova/material` on Web and SF Symbols natively; never mix icon libraries, hand-draw paths, or use emoji. This page covers only size and color in UI.

## Rules

- Default to `ink-secondary`; use `ink` for selected states and primary actions. Only three exceptions take color: status icons (`success`, `warning`, `danger`, `info`), active AI icons (`brand`), and citation chips (`link`).
- On native, pair 13pt text with `.medium` SF Symbols; use filled variants for status icons.
- Never wrap icons in colored fills or circles; place them only beside what they represent, never as filler.
- Icon-only buttons must have an accessible label (`aria-label`, or SwiftUI `Button("Search", systemImage:)` with `.labelStyle(.iconOnly)`). Hide icons next to visible labels from screen readers.

## Web

```css
.dn-icon {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: var(--icon-stroke);
  stroke-linecap: var(--line-cap);
  stroke-linejoin: var(--line-join);
}
```

For sprite and `svg()` usage, see `deernova-material` ([Icons](../../../deernova-material/references/icons.md)):

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

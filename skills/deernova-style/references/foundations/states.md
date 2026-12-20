# Interaction States

Hover uses translucent `fill-hover`; pressed and selected share `fill-selected`. Color values live under "Color" in [Tokens](../tokens.md).

## State Matrix

| Element | Hover | Pressed | Selected / Current |
| --- | --- | --- | --- |
| Text button, icon button, toolbar button | `fill-hover` fill; text/icon shifts from `ink-secondary` to `ink` | `fill-selected` fill | `fill-selected` fill, `ink` (`aria-pressed`) |
| Secondary button (gray fill) | `fill-hover` layered over `fill-selected` | `fill-selected` layered over | — |
| Primary button, solid danger button | Opacity `opacity-solid-hover` | Same as hover | — |
| Soft danger button | `fill-hover` layered over `danger-soft` | `fill-selected` layered over | — |
| List row, sidebar item, menu item, step row | `fill-hover` fill | `fill-selected` fill | `fill-selected` fill, same weight; stays `fill-selected` on hover |
| Clickable card | Stroke shifts `line` → `line-control`; fill unchanged | Same as hover | `fill-selected` fill; keep `line` border |
| Segmented control, tabs, collapse header | Text shifts `ink-secondary` → `ink`, no fill | — | Segmented thumb; `fill-selected` on tab |
| `ink` text links (wordmark, header title) | Shifts to `ink-secondary` | — | — |
| Inline body links | Underline shifts `line-control` → text color | — | — |
| Text field, select | Unchanged | — | No selected fill; see focus below |
| Glass button | Inset `fill-hover` inside hit area | `fill-selected` | `fill-selected`, `ink` icon |

## Rules

- **Hover uses `fill-hover` only.** Translucent black (white in dark mode) works across `canvas`, `surface`, `surface-raised`, and glass — never hardcode solid gray like `#f2f2f2`.
- **Rounded row fills.** Use `row-radius` and hide top/bottom row dividers on hovered or selected rows while keeping header and section dividers ([Table](../components/table.md)).
- **Three non-stacking tiers.** Hover is lightest; pressed equals selected. Selected items keep `fill-selected` on hover, and pressed replaces `fill-hover` with `fill-selected`. Only secondary buttons layer onto their base fill.
- **Color-only feedback.** Change only fill, text, or stroke color — no shadows, elevation lift, weight jumps, or layout shifts.
- **Press scale on fill layer only.** Buttons, icon buttons, send buttons, and clickable cards draw their background on a separate layer (`::after` on Web) that scales to `press-scale` (97.5%) in `duration-press` (60ms) and springs back over `duration-release` (450ms) with `ease-release`, keeping labels still. Rows, sidebar items, and menu items do not scale; hover and reduced motion do not scale (see [Button](../components/button.md)).
- **Match visible bounds.** Keep hover fills sized and rounded to the visible element (`row-radius`, `button-radius`, `menu-radius` minus padding), inset in lists, and never expanded to oversized hit areas.
- **Gate `:hover` to pointer devices.** Wrap `:hover` in `@media (hover: hover)` so touch never gets sticky hover; `:active` gives immediate `fill-selected` on touch.
- **Snappy transitions.** Transition fill, text, and stroke symmetrically in `duration-instant` with zero delay.
- **Disabled.** Apply `opacity-disabled`, disable hover/press feedback, restore default cursor, and keep in place.
- **Cursors.** Use `pointer` for clickable items, `text` for inputs, and `grab`/`grabbing` for draggables.
- **Drag & drop.** Elevate dragged items with `shadow-float`; mark drop zones with `fill-selected` or `line-style-dropzone`; show list insertion with a 2px ink line.

## Focus: No Visual Focus Ring

Controls keep the exact same appearance on focus — no focus rings, background swaps, shadows, borders, or underlines for mouse or keyboard navigation.

| Control | On Focus |
| --- | --- |
| Buttons, icon buttons, links, cards, switches, checkboxes, radios, sliders, segmented, sidebar/list/choice rows | Unchanged |
| Text fields, selects, Composer | Unchanged; blinking caret indicates focus (errors keep `danger-soft`) |
| Menu items, `@`/`/` suggestions, command palette results | Arrow-key active item uses `fill-hover` (matching hover to show pending selection, not focus); current value keeps checkmark |
| Hover-revealed actions (message copy, image actions) | Reveal on Tab focus into the group just like hover; buttons themselves show no focus style |

Override default browser `outline`/`ring` globally, and apply `.focusEffectDisabled()` to custom SwiftUI controls.

## Web

Reset browser focus outlines globally. `.dn-state` handles transparent-base items with hover/selected fills; `.is-hover` and `.is-active` below are for documentation specimens only:

```css
:focus, :focus-visible { outline: none; }
.dn-state { cursor: pointer; transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) { .dn-state:hover { background-color: var(--fill-hover); color: var(--ink); } }
.dn-state:active, .dn-state.is-active { background-color: var(--fill-selected); }
.dn-state.is-hover { background-color: var(--fill-hover); color: var(--ink); }
.dn-state:is([aria-selected="true"], [aria-current="page"], [aria-current="true"], [aria-pressed="true"]) { background-color: var(--fill-selected); color: var(--ink); }
.dn-state:is(:disabled, [aria-disabled="true"]) { background-color: transparent; opacity: var(--opacity-disabled); cursor: default; }
.dn-state-row { display: flex; align-items: center; height: var(--row-height); padding: 0 var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink-secondary); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); }
```

Translucent fills hold up on both `canvas` and card `surface`:

```html
<div class="dn-row is-top">
  <div class="dn-state-list">
    <div class="dn-state dn-state-row">Default</div>
    <div class="dn-state dn-state-row is-hover">Hover (fill-hover)</div>
    <div class="dn-state dn-state-row is-active">Pressed (fill-selected)</div>
    <div class="dn-state dn-state-row" aria-current="true">Selected (fill-selected)</div>
    <div class="dn-state dn-state-row" aria-disabled="true">Disabled (opacity-disabled)</div>
  </div>
  <div class="dn-card dn-state-list">
    <div class="dn-state dn-state-row">Default</div>
    <div class="dn-state dn-state-row is-hover">Hover (fill-hover)</div>
    <div class="dn-state dn-state-row is-active">Pressed (fill-selected)</div>
    <div class="dn-state dn-state-row" aria-current="true">Selected (fill-selected)</div>
    <div class="dn-state dn-state-row" aria-disabled="true">Disabled (opacity-disabled)</div>
  </div>
</div>
```

## SwiftUI

Keep built-in interaction states on system controls (`Button`, `List`, `Menu`, toolbars). For custom clickable rows:

```swift
struct RowButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .frame(maxWidth: .infinity, minHeight: Deernova.rowHeight, alignment: .leading)
            .padding(.horizontal, Deernova.rowPaddingX)
            .background(configuration.isPressed ? Color.fillSelected : .clear,
                        in: .rect(cornerRadius: Deernova.rowRadius))
            .contentShape(.rect)
    }
}

Button(action: open) { Label("Weekly Sync", systemImage: "doc") }
    .buttonStyle(RowButtonStyle())
    .hoverEffect(.highlight)   // Matches system iPadOS trackpad hover
```

On macOS, track hover with `.onHover` to apply `fillHover` on custom rows; iPhone has no hover state.

## Don'ts

- Hardcode solid gray hover fills, or share one background between hover and selected.
- Add shadow, lift, scale, bold weight, or layout-shifting size changes on hover.
- Write `:hover` outside `@media (hover: hover)`, causing sticky touch hover.
- Double-stack fills on selected-hover, or disable controls without removing hover feedback.
- Use outlines for pressed/selected states, or add any visual focus ring, tint, shadow, or underline.

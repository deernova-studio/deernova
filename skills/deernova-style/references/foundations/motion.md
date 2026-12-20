# Motion

Motion explains cause and effect: where elements come from and where they go. Both opening and closing animate, starting fast and settling softly. Values live under "Motion" in [Tokens](../tokens.md).

| Token | Value | Usage |
| --- | --- | --- |
| `duration-instant` | 120ms | Hover, press, select; tooltip enter/exit; menu and popover exit |
| `duration-base` | 200ms | Menu, popover, toast enter; collapse toggle; dialog and drawer exit |
| `duration-slow` | 320ms | Dialog, bottom sheet, side drawer enter; page-level transitions |
| `ease-standard` | cubic-bezier(0.2, 0.8, 0.2, 1) | State changes and collapse toggles (color, height, chevron rotation) |
| `ease-enter` | cubic-bezier(0.16, 1, 0.3, 1) | Appearances: fast start, soft settle |
| `ease-exit` | cubic-bezier(0.4, 0, 0.2, 1) | Disappearances, paired with one faster duration tier |
| `ease-drawer` | cubic-bezier(0.32, 0.72, 0, 1) | Edge-sliding drawers and sheets, both enter and exit |

## Enter & Exit

| Element | Enter | Exit | Animated Properties |
| --- | --- | --- | --- |
| Tooltip | `duration-instant`, `ease-enter` | `duration-instant`, `ease-exit` | Opacity |
| Menu, select, popover, hover card | `duration-base`, `ease-enter` | `duration-instant`, `ease-exit` | Opacity + `0.96 → 1` scale from trigger edge |
| Toast | `duration-base`, `ease-enter` | `duration-instant`, `ease-exit` | Opacity + 8px upward shift |
| Centered dialog | `duration-slow`, `ease-enter` | `duration-base`, `ease-exit` | Panel opacity + `0.96 → 1` scale; scrim opacity |
| Bottom sheet | `duration-slow`, `ease-drawer` | `duration-base`, `ease-drawer` | Slide from bottom edge; scrim opacity |
| Side drawer | `duration-slow`, `ease-drawer` | `duration-base`, `ease-drawer` | Slide from left or right edge; scrim opacity |
| Collapse (sidebar group, steps, TOC) | `duration-base`, `ease-standard` | Same as enter | Height + synchronized chevron rotation |
| Hover, press, select | `duration-instant`, `ease-standard` | Same as enter | Color (see [Interaction States](states.md)) |
| Button & clickable card press | `duration-press`, `ease-standard` | `duration-release`, `ease-release` | Fill layer only scales to `press-scale`; text stays still |

## Principles

- **Animate both ways.** Appearing smoothly then snapping shut feels jarring.
- **Exit faster than enter.** Closing shouldn't delay the user: `duration-slow` enters exit at `duration-base`; `duration-base` enters exit at `duration-instant`.
- **Short travel, no bounce.** Popovers emerge from the trigger (scale >= 0.96, offset <= 8px); only drawers and sheets cross the screen edge. Never overshoot or wobble on entry.
- **Sync paired elements.** Scrim and panel share timing and easing; inside app UI, reveal panel contents together without staggered item entrances.
- **Interruptible.** Reversing mid-flight transitions smoothly from the current position.
- **Stay at 60fps.** Animate only `transform` and `opacity` (height only for small collapses; skip height animation when content exceeds one viewport). Never animate width, layout position, shadow, or blur.

## Web

- Use CSS transitions rather than `@keyframes` so interrupted animations reverse smoothly.
- Define the open state as the base rule; put closed styles and exit timing on `[hidden]`, `dialog:not([open])`, or `[popover]:not(:popover-open)`, and entry origins inside `@starting-style`. Add `allow-discrete` on `display` (plus `overlay` for `<dialog>` and popovers) so exits finish before hiding.
- Animate collapses with `::details-content` + `interpolate-size: allow-keywords` on `<details>`, or `grid-template-rows` from `0fr` to `1fr` on other containers.
- Listen for `transitionend` instead of guessing with `setTimeout`; apply `will-change` only while animating, and verify 60fps and mid-flight reversal in DevTools.

Full overlay examples live in [Menu](../components/menu.md), [Sheet, Drawer & Popover](../components/sheet.md), [Tooltip](../components/tooltip.md), and [Banner & Toast](../components/banner.md). Generic collapse pattern:

```css
.dn-collapse { interpolate-size: allow-keywords; }
.dn-collapse::details-content { block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-collapse[open]::details-content { block-size: auto; }
.dn-collapse > summary { list-style: none; }
.dn-collapse > summary::-webkit-details-marker { display: none; }
.dn-collapse-grid { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--duration-base) var(--ease-standard); }
.dn-collapse-grid.is-open { grid-template-rows: 1fr; }
.dn-collapse-grid > * { min-height: 0; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .dn-collapse::details-content, .dn-collapse-grid { transition: none; } }
```

```html
<details class="dn-collapse">
  <summary class="dn-state dn-state-row">This week's threads (click to expand)</summary>
  <div class="dn-state dn-state-row">Organize weekly meeting notes</div>
  <div class="dn-state dn-state-row">Fix sign-in focus order</div>
  <div class="dn-state dn-state-row">Draft release notes</div>
</details>
```

## Reduced Motion

- Strip translation and scale (including press scale), keeping only opacity cross-fades within `duration-base` (drawers and sheets included).
- Snap collapses immediately, slow `spinner`, and hold curve loaders (`thinking`, `working`) still (see [Skeleton & Loaders](../components/skeleton.md)).
- Never gate essential information behind animation.

## Stability & Loops

- Avoid idle loops in app UI; marketing animations must support pausing and never hinder reading.
- **Stable layout:** Reserve space for changing labels and status text; keep disabled buttons in place; swap button text for a spinner without shifting width.
- **Preserve state:** Keep focus, selection, and user input intact across redraws, theme switches, and resizes.
- **Pause when hidden:** Drive continuous Web decorative loops with `requestAnimationFrame` and pause on `visibilitychange` without catching up missed time; real-time timers keep wall-clock accuracy.

## SwiftUI

Keep system transitions on `.sheet`, `.popover`, `Menu`, `NavigationStack`, and `DisclosureGroup`. For custom overlays, attach `.transition` and drive state with `.smooth` (or `.snappy` for small popovers).

```swift
@Environment(\.accessibilityReduceMotion) private var reduceMotion

// Small popover emerging from trigger edge
ZStack(alignment: .topLeading) {
    if isOpen {
        FilterPanel()
            .transition(reduceMotion ? .opacity : .opacity.combined(with: .scale(scale: 0.96, anchor: .topLeading)))
    }
}
.animation(.snappy(duration: Deernova.durationBase), value: isOpen)

// Side drawer: scrim and panel move together
ZStack(alignment: .leading) {
    if showDrawer {
        Color.scrim.ignoresSafeArea()
            .onTapGesture { showDrawer = false }
            .transition(.opacity)
        DrawerView()
            .frame(width: Deernova.sidebarWidth)
            .transition(reduceMotion ? .opacity : .move(edge: .leading))
    }
}
.animation(.smooth(duration: Deernova.durationSlow), value: showDrawer)

// Collapse toggle
withAnimation(.smooth(duration: Deernova.durationBase)) { isExpanded.toggle() }
```

## Don'ts

- Animate entry without animating exit, or exit slower than enter.
- Use `@keyframes` for open/close transitions that jump when reversed.
- Animate width, layout position, shadow, blur, or height on content taller than one viewport.
- Fly elements in from afar, scale below 0.96, bounce/wobble, or stagger app list entrances.
- Delete elements with `setTimeout`, or give scrim and panel mismatched durations.

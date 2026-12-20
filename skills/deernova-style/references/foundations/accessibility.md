# Accessibility

## Contrast

- Text tokens meet >= 4.5:1 on their documented surfaces in both themes (`npm test`).
- Border-defined controls require >= 3:1; plain inputs rely on label, fill, and text (no dark border).
- Verify each token-surface pair; never assume universal pass.

## Screen-Reader-Only Text

Hide table action headers or supplemental icon labels with `.sr-only`:

```css
.sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
```

## Hit Targets

Keep hit targets >= `hit-min` (24 desktop, 44 touch) transparently without enlarging visible controls (`height` token):

- **Web**: `position: relative` + `::before` sized to `max(100%, var(--hit-min))`. Never pad backgrounded elements ([Button](../components/button.md)).
- **SwiftUI**: `.padding()` after `.buttonStyle()`, then `.contentShape(.rect)`.
- Adjacent hit targets never overlap.

## Type Size & Zoom

- iOS supports max Dynamic Type without clipping: wrap text or stack via `ViewThatFits`.
- Web at 200% zoom shows zero overflow or overlap for long CJK/Latin strings and empty states.

## Other

- Label icon-only buttons; [tooltips](../components/tooltip.md) open on focus, dismiss on Esc, persist on hover.
- Pair color cues with icons or text.
- Full keyboard navigation: logical Tab order, Esc closes overlays, focused items scroll into view, zero focus ring or style shift ([States](states.md)), arrow-keyed menu/suggestion rows use `fill-hover`, hover actions show on Tab.
- Reduce Motion: crossfade only. Reduce Transparency: opaque paper instead of glass.

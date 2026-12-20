# iOS

iPhone apps use **touch** density (`touch`): 17pt body, ≥ 44pt hit targets, 36pt visible buttons. See [SwiftUI Shared](swiftui.md) for cross-platform SwiftUI rules.

## Page Shells

Two core shells—see `assets/screens/iphone-screens-light.png` and `iphone-screens-dark.png`.

**List view**

- Serif display title (`type-display`, serif `.largeTitle`), `card-radius` cards with `page-margin` horizontal inset and `space-2` gaps.
- Bottom floating glass tab bar with standalone circular search button (`Tab(role: .search)`); minimizes on scroll down.

**Chat view**

- System circular glass back/more buttons in navigation bar; `headline` title.
- AI replies use sans-serif `type-body` (`.body`); user bubbles sit on `surface-raised` at `message-font-size`.
- Bottom Composer collapses to a single-line pill (`composer-radius`) via `.safeAreaInset(edge: .bottom)`, growing upward for multiline input.

```swift
NavigationStack {
    ScrollView { ThreadView().padding(.horizontal, Deernova.pageMargin) }
        .safeAreaInset(edge: .bottom) { Composer().padding(.horizontal, Deernova.space3) }
        .navigationTitle("Weekly Summary")
        .navigationBarTitleDisplayMode(.inline)
}
.background(.canvas)
```

## System Chrome Proportions (iOS 26)

Never hardcode system bar sizes. Reference proportions from Apple HIG iOS 26 (402pt width, scaled from `"9:41"` status bar):

- Top glass buttons ~44pt circles (grouped capsules when adjacent), centered ~85pt from top edge.
- Floating glass tab bar ~62pt tall, ~25pt inset from left/right/bottom; active pill fills bar height (`fill-selected`) with ~24pt icon and ~10pt label.
- `Tab(role: .search)` renders as a standalone 62pt circular glass button to the right.
- Pad bottom content so the last item clears the tab bar.

## Sizing & Hit Targets

- Visible button heights: small 30, default 36, full-width 46—all padded to 44pt (`hit-min`). See [Button](../components/button.md) and `assets/screens/iphone-button-sizes-light.png`.
- Add hit area transparently *after* `.buttonStyle()` using `.padding()` + `.contentShape(.rect)`.
- List rows and text fields ≥ 44pt (`row-height`, `field-height`).
- Cards/grouped lists radius 12; bottom sheets radius 24.

## Typography

Always use Dynamic Type text styles (`.body`, `.headline`, `.deernovaBody`)—never hardcode `size:`. Support maximum accessibility sizes without clipping: allow wrapping and switch horizontal rows to vertical (`ViewThatFits`).

## Interaction

- Send button only; Return inserts newline.
- Keep action buttons visible—never depend on hover.
- Provide visible entry points alongside `.swipeActions` and `.contextMenu`.
- Use `.presentationDetents` for sheets and `.confirmationDialog` for binary confirmations.

## Don'ts

- Hardcoding font sizes that break Dynamic Type.
- Bringing 24pt Mac hit targets to touch, or inflating visible buttons to 44pt instead of padding hit targets.
- Painting opaque backgrounds behind navigation or tab bars.

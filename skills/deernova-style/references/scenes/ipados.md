# iPadOS

iPad apps share **touch** density (`touch`), system Liquid Glass navigation, and iOS control/hit-target sizes, adding split columns and trackpad/keyboard support. See [SwiftUI Shared](swiftui.md).

First-pass spec without screenshots yet—verify on hardware.

## Layout

- Use `NavigationSplitView` in full/wide windows: system glass sidebar (`sidebar-width`, 320) + content + optional detail column.
- When narrow (Stage Manager, Split View) and `horizontalSizeClass == .compact`, collapse to iPhone stack navigation—never branch on device model.
- Bound reading width to `content-max`, centered with generous margins; never stretch prose edge-to-edge on landscape.
- Adapt card grids automatically via `LazyVGrid` + `.adaptive(minimum:)` with `card-gap` spacing.
- Size sheets with `.presentationSizing(.form)` or `.page`—never full-width bottom sheets on large screens.

```swift
NavigationSplitView {
    SidebarView()
        .navigationSplitViewColumnWidth(min: Deernova.sidebarWidthMin, ideal: Deernova.sidebarWidth, max: Deernova.sidebarWidthMax)
} detail: {
    ScrollView { ThreadView().frame(maxWidth: Deernova.contentMax) }
        .safeAreaInset(edge: .bottom) { Composer().frame(maxWidth: Deernova.contentMax).padding(Deernova.pageMargin) }
}
.background(.canvas)
```

## Sizing

- Identical to iOS: buttons 30 / 36 / 46 (44pt hit target), list/sidebar rows 44pt ([Sidebar](../components/sidebar.md)), 17pt Dynamic Type body.

## Pointer & Keyboard

- Add `.hoverEffect()` to custom clickable views for system pointer snap.
- Add `.keyboardShortcut` for common actions (listed on Command-hold). With a hardware keyboard, Composer follows Mac: Return sends, Shift-Return inserts newline.
- Support drag-and-drop (`.draggable`, `.dropDestination`) into Composer using `line-style-dropzone` dashed borders.
- Expose `.contextMenu` on secondary click / two-finger tap.

## Don'ts

- Hardcoding layouts by device model instead of size class and available width.
- Stretching body prose across full landscape width.
- Applying desktop sizes to iPad—touch stays primary even with a trackpad attached.

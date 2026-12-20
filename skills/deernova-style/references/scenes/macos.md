# macOS

Mac apps split into two layers:

- **System chrome** (sidebar, toolbar, menus, Settings, forms, sheets): use native controls and sizing with system Liquid Glass—never paint over glass or force Web dimensions.
- **Custom content** (threads, cards, Composer, task lists): use **desktop** density matching Web apps—15/24 body, 12px card radius, 44px single-line Composer, 32px buttons.

See [SwiftUI Shared](swiftui.md) for cross-platform SwiftUI patterns.

## Window Shell

Standard layout: floating glass sidebar left, floating glass toolbar top, floating paper Composer bottom, optional right inspector. Reference `assets/screens/mac-window-light.png` and `mac-window-dark.png`.

- Canvas background `.canvas`; `NavigationSplitView` sidebar renders automatically as floating glass (width around `sidebar-width`, 288).
- Declare toolbar via `.toolbar` (`headline` title); system groups right buttons into glass capsules. Content scrolls underneath.
- Center content column (`maxWidth: Deernova.contentMax`), padded by `pageMargin`.
- Composer sits on opaque paper (it holds content, not chrome) via `.safeAreaInset(edge: .bottom)` so messages scroll above it.

```swift
NavigationSplitView {
    SidebarView()
        .navigationSplitViewColumnWidth(min: Deernova.sidebarWidthMin, ideal: Deernova.sidebarWidth, max: Deernova.sidebarWidthMax)
} detail: {
    ScrollView { ThreadView().frame(maxWidth: Deernova.contentMax) }
        .safeAreaInset(edge: .bottom) { Composer().padding(Deernova.pageMargin) }
        .navigationTitle(chat.title)
        .toolbar {
            ToolbarItemGroup {
                ShareLink(item: chat.url)
                Menu("More", systemImage: "ellipsis") { … }
            }
        }
}
.background(.canvas)
```

## System Chrome Proportions (macOS 26)

Apple leaves toolbar point sizes to the system—never hardcode them. Reference proportions measured from Apple HIG macOS 26 Notes (relative to 12pt traffic lights at 20pt spacing):

- Toolbar buttons ~34 × 34, icon ~16, vertically aligned with traffic lights (~22pt from window top).
- Related buttons share one tight glass capsule (no extra padding; max 3 groups per toolbar).
- Use bare SF Symbols (no `.circle` wrappers); system draws hover/selection.
- At most one `.prominent` primary button, placed rightmost.
- Window corner radius ~22; concentric floating sidebar inset by 8 (~14 radius).
- Title ≤ 15 chars/words with optional gray subtitle; never use the app name as the window title.

## Sizing

- System controls: native buttons with `.controlSize(…)`, native `List`.
- Custom content: `Deernova.*` desktop values—32px button (`buttonHeightMd`), 12px card radius (`12 × 16` padding), 44px Composer, `.deernovaBody` (15pt).
- Minimum icon hit target: 24 × 24 (`hit-min`).

## Interaction

- Return sends, Shift-Return inserts newline; bind common actions with `.keyboardShortcut` and expose them in menus.
- Hover-only secondary actions (copy, regenerate) must also appear on keyboard focus.
- Use `Settings` scene with `Form` + `.formStyle(.grouped)`.
- Mirror `.contextMenu` actions with toolbar and menu bar commands.

## Don'ts

- Bringing iOS 36pt buttons or 44pt list rows to Mac, or replacing native controls with custom Web-like chrome.
- Painting opaque backgrounds behind sidebars or toolbars.
- Drawing custom window titlebars or traffic lights.

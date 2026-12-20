# Gallery & Image Viewer

Grid browsing and full-screen inspection for albums, design assets, AI-generated images, and photo attachments. For text-heavy items, use [Card Grid](cards.md).

## Sections

### Gallery

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Album/folder name and count; trailing Upload and "Select" | Yes |
| Date groups | Left-aligned muted date labels ("Nov 14") | Many items |
| Grid | Equal square crops (2–4px gap) or aspect-preserving justified rows | Yes |
| Load more | Seamless append on scroll with zero layout jump | Many items |

- **Bare thumbnails, one grid mode.** Keep filenames, sizes, and dates in the viewer info panel; use either square crops or justified aspect-preserving rows per page—never both.
- Hover reveals top-left select and top-right "More"; selection mode switches the toolbar to "3 selected" + batch actions. Load sized thumbnails (`srcset`) in grid, full-res on open.

### Viewer

| Section | Contents | Required |
| --- | --- | --- |
| Stage | Image scaled proportionally inside `space-6` margins | Yes |
| Top bar | Leading filename + "3 / 24"; trailing info, download, more, close | Yes |
| Prev / Next | Side arrow buttons plus `←` / `→` keys | Multiple items |
| Thumbnail strip | Bottom thumbnail strip outlining the active frame (never dots) | Multiple items |
| Info panel | Right drawer: capture date, dimensions, size, album | No |

- Match active theme's `canvas` with hairline controls (no forced dark "cinema mode"); zoom from thumbnail on open/close, `Esc` restores focus, and show scaled thumbnail while full-res loads (>1s).

## Web

```css
.dn-photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 3px; }
.dn-photos-group { margin: var(--space-5) 0 var(--space-2); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-photos-group:first-child { margin-top: 0; }
.dn-photo { position: relative; aspect-ratio: 1; overflow: hidden; background: var(--surface-sunken); }
.dn-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dn-viewer { position: relative; display: grid; grid-template-rows: var(--toolbar-height) minmax(0, 1fr) auto; height: 100%; background: var(--canvas); }
.dn-viewer-bar { display: flex; align-items: center; gap: var(--space-3); padding: 0 var(--space-2) 0 var(--space-4); }
.dn-viewer-name { min-width: 0; overflow: hidden; color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-viewer-count { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-viewer-bar > :last-child { display: flex; gap: var(--gap-tight); margin-left: auto; }
.dn-viewer-stage { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-rows: minmax(0, 1fr); align-items: center; gap: var(--space-2); min-height: 0; overflow: hidden; padding: var(--space-6) var(--space-2); }
.dn-viewer-stage img { width: 100%; height: 100%; min-width: 0; min-height: 0; object-fit: contain; }
.dn-viewer-strip { display: flex; justify-content: center; gap: var(--space-1); padding: var(--space-2) var(--space-4) var(--space-4); }
.dn-viewer-strip img { width: 44px; height: 44px; border-radius: var(--radius-xs); object-fit: cover; opacity: 0.6; }
.dn-viewer-strip img[aria-current="true"] { outline: 2px solid var(--ink); outline-offset: 1px; opacity: 1; }
@media (max-width: 760px) {
  .dn-photos { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; }
  /* The date stays at the top while its photos scroll under it. */
  .dn-photos-group { position: sticky; top: 0; z-index: 1; margin: 0; padding: var(--space-4) 0 var(--space-2); background: var(--canvas); }
  .dn-viewer-stage { grid-template-columns: minmax(0, 1fr); padding-inline: 0; }
  .dn-viewer-stage > .dn-icon-button, .dn-viewer-strip { display: none; }
}
```

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Design Assets</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="Upload"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg></button><button class="dn-button is-plain" type="button">Select</button></div></header>
    <div class="dn-app-content">
      <p class="dn-photos-group">Dec 3</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/deernova-studio-icon.png" alt="Deernova Studio icon"></a><a class="dn-photo" href="#"><img src="assets/deernova-style-icon.webp" alt="Deernova Style icon"></a><a class="dn-photo" href="#"><img src="assets/handy-pick-icon.webp" alt="Handy Pick icon"></a><a class="dn-photo" href="#"><img src="assets/milu-walk.webp" alt="Elk illustration"></a></div>
      <p class="dn-photos-group">Nov 14</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="Mac window"></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt="iPhone list and chat screens"></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-button-sizes-light.png" alt="iOS button sizes"></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt="Halftone art"></a></div>
    </div>
  </div>
</div>
```

```html
<div class="dn-viewer ex-page is-tall" role="dialog" aria-label="Image viewer">
  <div class="dn-viewer-bar">
    <span class="dn-viewer-name">Mac window</span><span class="dn-viewer-count">3 / 4</span>
    <div><button class="dn-icon-button" type="button" aria-label="Info"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg></button><button class="dn-icon-button" type="button" aria-label="Download"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button><button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
  </div>
  <div class="dn-viewer-stage">
    <button class="dn-icon-button" type="button" aria-label="Previous"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <img src="assets/screens/mac-window-light.png" alt="Mac window with glass sidebar, toolbar, and composer">
    <button class="dn-icon-button" type="button" aria-label="Next"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
  </div>
  <div class="dn-viewer-strip"><img src="assets/deernova-studio-icon.png" alt=""><img src="assets/milu-walk.webp" alt=""><img src="assets/screens/mac-window-light.png" alt="" aria-current="true"><img src="assets/screens/iphone-screens-light.png" alt=""></div>
</div>
```

### Narrow Screens & Mobile Web

- Grid switches to 3 columns (2px gap) with sticky date headers; viewer hides arrows and strip for swipe/pinch/drag-down, showing only Close and More on tap.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- `⌘+` / `⌘−` resize thumbnails, arrows navigate, Space opens Quick Look, `⌃⌘F` toggles full-screen, and drag-and-drop uploads/exports with Finder.

```swift
ScrollView { LazyVGrid(columns: [GridItem(.adaptive(minimum: thumbnailSize), spacing: 3)]) { ForEach(photos) { PhotoThumbnail(photo: $0) } } }
    .onKeyPress(.space) { quickLook(selection); return .handled }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Albums"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><span class="dn-sidebar-label">Design Assets</span><span class="dn-sidebar-count">24</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><span class="dn-sidebar-label">Screenshots</span><span class="dn-sidebar-count">112</span></a></nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Design Assets</span><button class="dn-glass dn-glass-button" type="button" aria-label="Upload"><svg class="dn-icon" aria-hidden="true"><use href="#dn-upload"/></svg></button></div>
    <div class="ex-mac-body"><p class="dn-photos-group">Nov 14</p><div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="" style="object-position: 100% 0"></a></div></div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- 3-column grid (2pt gap) with pinch-to-resize columns, drag-select in Select mode, and swipe/pinch/drag-down + tap-to-toggle chrome in the viewer.

```swift
ScrollView { LazyVGrid(columns: Array(repeating: GridItem(spacing: 2), count: columns), spacing: 2) { ForEach(photos) { PhotoThumbnail(photo: $0) } } }
    .gesture(MagnifyGesture().onEnded { columns = $0.magnification > 1 ? 2 : 4 })
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-button is-plain is-sm" type="button">Select</button></div>
      <h3 class="ex-ios-large">Design Assets</h3>
      <p class="dn-photos-group">Nov 14</p>
      <div class="dn-photos"><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/iphone-screens-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/examples/halftone-light.png" alt=""></a><a class="dn-photo" href="#"><img src="assets/screens/mac-window-light.png" alt="" style="object-position: 100% 0"></a></div>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Empty album | [Empty state](../../../deernova-style/references/components/empty-state.md): "No images yet", "Upload", and drag-and-drop hint |
| Uploading | Prepend placeholders with bottom progress bar; flag failures with "Retry" |
| Thumbnail loading | Plain `surface-sunken` square—no spinner |
| Load failed | Image icon in grid tile; viewer shows "Image failed to load" + "Retry" |
| AI generating | [Skeleton](../../../deernova-style/references/components/skeleton.md) pulse with bottom-left progress; fade in when ready |

## Don'ts

- Put filenames, dates, dimensions, rounded cards, shadows, or hover zoom on grid thumbnails, or mix square and natural-aspect rows.
- Replace the viewer thumbnail strip with dots, reset scroll on close, force a black cinema background, or float heavy translucent buttons over images.
- Skip keyboard/touch gestures or eager-load full-resolution originals inside the grid.

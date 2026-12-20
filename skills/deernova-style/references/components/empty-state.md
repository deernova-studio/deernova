# Empty State & Error Pages

Shown when a list, search, or view has no content—explain the state and offer the next step. Full-area failures (404, 403, offline, 5xx) share this same layout under [Error Pages](#error-pages).

**Provide**: icon, title (describing state), one-line body (how to start), and at most one primary + one secondary action.

## Sizes

<!-- tokens:empty-state -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `empty-title-size` | 24 | 20 | 32 | Empty state title (serif) font size. |
| `empty-icon-size` | 32 | 36 | 40 | Empty state icon size. |
<!-- /tokens -->

- Center horizontally and optically above vertical center (2:3 top/bottom split; see [Layout](../foundations/layout.md)). Icon: `empty-icon-size`, thin stroke, `ink-tertiary`. Title: serif `empty-title-size`, semibold. Body: `type-body`, `ink-secondary`, max-width 320.
- Use [large buttons](button.md).
- For empty search results, omit buttons: title `No results for "<query>"`, body suggesting query adjustments.

## Error Pages

Used in-place inside the content area when a view or route fails to load.

- **Swap content area only**: keep sidebar and toolbar intact so users can navigate elsewhere.
- **Icon**: `ink-tertiary` thin stroke (never red or illustrated); typography and buttons match empty states.
- **Error code**: optional monospaced `caption` (`ink-tertiary`, selectable) below buttons (`Error code 7f3a-92c1`). Never put `404` or `500` in the title.
- **Actions**: up to two buttons, leading with the most likely recovery action.

| Case | Title | Body | Actions |
| --- | --- | --- | --- |
| Not found (404) | Page not found | The link may be broken or the content was removed. | Go home |
| No access (403) | Access required | This document belongs to Design. Request access from the owner. | Request access, Switch account |
| Offline | You're offline | Reloads automatically once connected. | Retry |
| Server error (5xx) | Couldn't load this page | It's on our end and we've been notified. | Retry, Copy error details |
| Crash | Something went wrong | Your work is saved. Reloading usually fixes this. | Reload |

- **Scoped error**: if only one panel or card fails, show an inline line + "Retry" inside that container (see [Skeletons](skeleton.md)).
- **Auto-recover offline**: reload automatically on reconnect. See [Feedback](../foundations/feedback.md) for error copy rules.

## Web

```css
.dn-empty { display: flex; flex-direction: column; align-items: center; gap: var(--space-1); padding: var(--space-6) var(--space-5); text-align: center; }
.dn-empty > .dn-icon { width: var(--empty-icon-size); height: var(--empty-icon-size); color: var(--ink-tertiary); stroke-width: 1.4; }
.dn-empty-title { margin: var(--space-2) 0 0; color: var(--ink); font: var(--weight-semibold) var(--empty-title-size)/1.25 var(--font-serif); letter-spacing: var(--type-display-tracking); overflow-wrap: anywhere; }
.dn-empty-body { max-width: 320px; margin: 0 0 var(--space-3); color: var(--ink-secondary); font: var(--type-body); overflow-wrap: anywhere; }
.dn-empty-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--gap-stack); }
.dn-empty-code { margin: var(--space-3) 0 0; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-mono); user-select: all; }
```

```html
<div class="dn-empty">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>
  <h3 class="dn-empty-title">No notes yet</h3>
  <p class="dn-empty-body">Write your first note and it will sync across your devices.</p>
  <div class="dn-empty-actions">
    <button class="dn-button is-primary is-lg" type="button">New note</button>
    <button class="dn-button is-lg" type="button">Import file</button>
  </div>
</div>
```

Error page (server failure):

```html
<div class="dn-empty" role="alert">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>
  <h3 class="dn-empty-title">Couldn't load this page</h3>
  <p class="dn-empty-body">It's on our end and we've been notified.</p>
  <div class="dn-empty-actions">
    <button class="dn-button is-primary is-lg" type="button">Retry</button>
    <button class="dn-button is-lg" type="button">Copy error details</button>
  </div>
  <p class="dn-empty-code">Error code 7f3a-92c1</p>
</div>
```

## SwiftUI

```swift
ContentUnavailableView {
    Label("No notes yet", systemImage: "doc.text")
        .font(.system(size: Deernova.emptyTitleSize, weight: .semibold, design: .serif))
} description: {
    Text("Write your first note and it will sync across your devices.")
} actions: {
    Button("New note") { create() }.buttonStyle(.borderedProminent).controlSize(.large)
    Button("Import file") { importFile() }.controlSize(.large)
}

// Empty search
ContentUnavailableView.search(text: query)

// Error page
ContentUnavailableView {
    Label("Couldn't load this page", systemImage: "exclamationmark.icloud")
} description: {
    Text("It's on our end and we've been notified.")
} actions: {
    Button("Retry") { reload() }.buttonStyle(.borderedProminent).controlSize(.large)
}
```

## Don'ts

- Fill empty views with illustrations or mascots.
- Use playful filler titles like "Nothing to see here!".
- Render three or more action buttons.
- Show giant red icons, "404" / "Error" titles, or stack traces to users.
- Hide the sidebar and toolbar on errors, stranding users on the browser back button.

# Banners & Toasts

Banners are persistent inline notices; toasts are bottom floating pills for confirmations, undo actions, or unanchored errors. See [feedback & notifications](../foundations/feedback.md).

**Inputs**: banner tone (neutral / `success` / `warning` / `danger`), title, body, optional action and dismiss; toast mode (confirm / action / error), single sentence, optional single action.

## Sizes

<!-- tokens:banner -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `toast-height` | 36 | 40 | 40 | Toast pill height. |
| `banner-radius` | 10 | 12 | 12 | Corner radius for banners and Composer-attached notice strips. |

| Token | Value | Usage |
| --- | --- | --- |
| `toast-max-width` | `420px` | Max toast width; overflowing text truncates. |
<!-- /tokens -->

## Banners

- Neutral: `surface-raised`, `line` border, `ink-secondary` icon. Toned: `-soft` fill, borderless, toned icon. Text uses `ink` / `ink-secondary`.
- `banner-radius`, padding `space-2` × `space-3`, `icon-size-md` icon ([iconography](../foundations/iconography.md)), `type-body` semibold title, `callout` body, <= 1 small secondary trailing button + optional close icon button.
- Place above affected content (page top or attached above [Composer](composer.md)). Auto-clear when resolved; persist dismissals.

## Toasts

- **Style**: `toast-height` pill (`radius-full`, max `toast-max-width`, ellipsis). Web: `surface-raised`, 1px `line`, `shadow-float` (**no glass**); SwiftUI: `glassEffect` capsule. `icon-size-md` icon (`success`/`danger`/`ink-secondary`), `body` medium `ink` line (<= 20 words).
- **Modes**: **Confirm** (2s, no buttons); **Action** (6s, pauses on hover/focus, max 1 bold `ink` button like "Undo"); **Error** (persists until closed, optional "Retry", only when no inline slot exists).
- **Placement**: bottom center of content area (`space-5` inset, or `space-3` above Composer); above tab/bottom bar on iOS; viewport bottom on website.
- **One at a time**: new toast replaces previous immediately (batch bulk ops); duplicate text resets timer.
- **Undo**: executes immediately; Undo restores and confirms; ⌘Z / Ctrl+Z triggers Undo while visible.
- **Motion & A11y**: enter fade + 8px rise (`duration-base`), exit fade (`duration-instant`, [motion](../foundations/motion.md)). `role="status"` (`role="alert"` for errors), no focus steal; duplicate actions elsewhere in UI.

## Web

```css
.dn-banner {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--banner-radius);
  background: var(--surface-raised);
}
.dn-banner > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-banner-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.dn-banner-title { margin: 0; color: var(--ink); font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-banner-body { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-banner .dn-button { align-self: center; }
.dn-banner .dn-icon-button { align-self: center; width: var(--button-height-sm); height: var(--button-height-sm); margin-right: calc(var(--space-1) * -1); }
.dn-banner > dn-loader { margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-banner.is-success { border-color: transparent; background: var(--success-soft); }
.dn-banner.is-success > .dn-icon { color: var(--success); }
.dn-banner.is-warning { border-color: transparent; background: var(--warning-soft); }
.dn-banner.is-warning > .dn-icon { color: var(--warning); }
.dn-banner.is-danger { border-color: transparent; background: var(--danger-soft); }
.dn-banner.is-danger > .dn-icon { color: var(--danger); }

.dn-toast {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-width: min(var(--toast-max-width), 100vw - 2 * var(--space-4));
  height: var(--toast-height);
  padding: 0 var(--space-4) 0 var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--radius-full);
  background: var(--surface-raised);
  box-shadow: var(--shadow-float);
  color: var(--ink);
  font: var(--weight-medium) var(--type-body-size)/1 var(--font-sans);
}
.dn-toast { transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), display var(--duration-base) allow-discrete; }
.dn-toast[hidden] { display: none; opacity: 0; transform: translateY(8px); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-toast:not([hidden]) { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) {
  .dn-toast[hidden] { transform: none; }
  @starting-style { .dn-toast:not([hidden]) { transform: none; } }
}
.dn-toast > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-toast.is-success > .dn-icon { color: var(--success); }
.dn-toast.is-danger > .dn-icon { color: var(--danger); }
.dn-toast-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-toast:has(> .dn-toast-action, > .dn-icon-button) { padding-right: var(--space-1); }
.dn-toast-action { flex: none; height: calc(var(--toast-height) - 8px); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: transparent; color: var(--ink); font: var(--weight-semibold) var(--type-body-size)/1 var(--font-sans); cursor: pointer; }
@media (hover: hover) { .dn-toast-action:hover { background: var(--fill-hover); } }
.dn-toast-action:active { background: var(--fill-selected); }
.dn-toast > .dn-icon-button { width: calc(var(--toast-height) - 8px); height: calc(var(--toast-height) - 8px); border-radius: var(--radius-full); }
.dn-toast > .dn-icon-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-toast-action + .dn-icon-button { margin-left: calc(var(--space-2) * -1); }
.dn-toast-region { position: fixed; inset: auto 0 var(--space-5); z-index: var(--z-toast); display: flex; justify-content: center; padding: 0 var(--space-4); pointer-events: none; }
.dn-toast-region > .dn-toast { pointer-events: auto; }
```

```html
<div class="dn-stack">
  <div class="dn-banner">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">Update ready</p><p class="dn-banner-body">Relaunch the app to apply; unsaved edits are preserved.</p></div>
    <button class="dn-button is-sm" type="button">Relaunch</button>
    <button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
  </div>
  <div class="dn-banner is-warning">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">10% of monthly AI quota left</p><p class="dn-banner-body">You can keep writing notes; AI resets on November 1.</p></div>
  </div>
  <div class="dn-banner is-danger" role="alert">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>
    <div class="dn-banner-text"><p class="dn-banner-title">Sync failed</p><p class="dn-banner-body">Connection lost; will retry automatically when back online.</p></div>
    <button class="dn-button is-sm" type="button">Retry now</button>
  </div>
  <div class="dn-toast is-success" role="status"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-toast-text">Copied to clipboard</span></div>
  <div class="dn-toast" role="status"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-toast-text">Deleted 3 notes</span><button class="dn-toast-action" type="button" aria-keyshortcuts="Meta+Z">Undo</button></div>
  <div class="dn-toast is-danger" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-toast-text">Move failed: no permission for destination</span><button class="dn-toast-action" type="button">Retry</button><button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
</div>
```

Global connection status banner with `spinner`:

```html
<div class="dn-banner" role="status">
  <dn-loader name="spinner"></dn-loader>
  <div class="dn-banner-text"><p class="dn-banner-title">Reconnecting…</p><p class="dn-banner-body">Offline; changes will sync once reconnected.</p></div>
</div>
```

Mount live toasts inside `.dn-toast-region` and handle timers/pause/replacement in JS.

## SwiftUI

```swift
HStack(alignment: .top, spacing: Deernova.space2) {
    Image(systemName: "exclamationmark.triangle.fill").foregroundStyle(.warning)
    VStack(alignment: .leading, spacing: 2) {
        Text("10% of monthly AI quota left").font(.headline)
        Text("You can keep writing notes; AI resets on November 1.")
            .font(.deernovaCallout).foregroundStyle(.inkSecondary)
    }
}
.padding(.vertical, Deernova.space2).padding(.horizontal, Deernova.space3)
.frame(maxWidth: .infinity, alignment: .leading)
.background(.warningSoft, in: .rect(cornerRadius: Deernova.bannerRadius))

// Toast: glass capsule inside .overlay(alignment: .bottom)
HStack(spacing: Deernova.space2) {
    Label("Deleted 3 notes", systemImage: "trash")
    Button("Undo") { undo() }.fontWeight(.semibold)
}
.padding(.horizontal, Deernova.space4).frame(height: Deernova.toastHeight)
.glassEffect(in: .capsule)
.transition(.opacity.combined(with: .offset(y: 8)))
```

Connect `UndoManager` so shake and ⌘Z trigger undo.

## Don'ts

- Stack multiple page banners (beyond global status) or multiple toasts.
- Put promotions in banners or vague "Something went wrong" errors.
- Require user actions or put 2+ buttons inside a toast.
- Auto-dismiss error toasts, toast inline errors, or modal-confirm undoable deletes.
- Use glass/blur or inverted black pills on Web toasts.

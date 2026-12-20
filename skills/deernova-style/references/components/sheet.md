# Sheet, Drawer & Popover

Modal **sheets** interrupt the page over a dimmed backdrop for a short, self-contained task (confirm delete, edit a field, share)—centered on desktop, bottom-anchored on touch. **Drawers** slide in from left or right edges for collapsed sidebars or inspectors on narrow screens. **Popovers** anchor to a trigger without dimming the page for brief info or short forms.

**Required**: title, brief description, body (short form or choices), primary and cancel actions; detents for bottom sheets; explicit consequences for destructive actions.

## Picking the Right Control

| Need | Use |
| --- | --- |
| Status feedback needing no reply | [Toast](banner.md) |
| Actionable notice that shouldn't interrupt | [Banner](banner.md) |
| Confirm an irreversible action | Confirm sheet (`is-sm`); SwiftUI `.confirmationDialog` |
| Blocking error requiring immediate notice | Confirm sheet; SwiftUI `.alert` |
| Short, self-contained task | Sheet (bottom sheet on touch) |
| Brief info, settings, or short form on a trigger | Popover (bottom sheet on phone) |
| Collapsed sidebar or inspector on narrow screens | Side drawer |
| List of commands or choices | [Menu](menu.md) |
| Long reading or multi-step flow | Push a new page or full-height view |

## Sizes

<!-- tokens:sheet -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `sheet-width-sm` | 360 | 360 | 400 | Confirmation dialogs and brief one- or two-line prompts. |
| `sheet-width-md` | 480 | 540 | 560 | Default width: short forms, share pickers, and quick tasks. |
| `sheet-width-lg` | 720 | 720 | 800 | Previews, longer settings, or two-column layouts. |
| `sheet-padding` | 20 | 20 | 24 | Sheet padding; header, body, and footer actions align to it. |
| `sheet-margin` | 32 | 8 | 32 | Minimum margin from window edge; edge inset for floating bottom sheets on touch. |
| `sheet-radius` | 12 | 24 | 16 | Corner radius for sheets and bottom sheets. |
| `popover-padding` | 12 | 16 | 16 | Popover padding; uses `menu-radius`, max width `sheet-width-sm`. |

| Token | Value | Usage |
| --- | --- | --- |
| `sheet-grabber-width` | `36px` | Width of the top grabber bar on bottom sheets. |
| `sheet-grabber-height` | `5px` | Grabber bar height. |
<!-- /tokens -->

- **Sheet**: `surface-raised`, `stroke-line` `line` border, `sheet-radius`, `shadow-float`, `scrim` backdrop, `z-overlay` (`<dialog>` uses top layer). Widths: `sheet-width-sm` (confirm), `sheet-width-md` (default), `sheet-width-lg` (previews/two-column); inset at least `sheet-margin` from viewport edges.
- **Structure**: fixed header, scrollable content, fixed footer (`sheet-padding` horizontal; `space-4` vertical gaps). When content overflows, scroll only the body and show 1px `line` dividers above/below it.
- **Popover**: matches [Menu](menu.md) surface (`menu-radius`, `shadow-float`, `z-dropdown`), `popover-padding`, content width up to `sheet-width-sm`, no backdrop.

## Content & Actions

- **Copy**: serif `type-title` on sheets (`headline` on popovers); `callout` `ink-secondary` description. Action labels start with verbs ("Save", "Delete", "Enable"), never "OK".
- **Desktop actions**: right-aligned row with primary rightmost and secondary (gray fill, never plain text) Cancel beside it. Unrelated destructive actions (e.g., Delete in an edit sheet) sit leftmost via `is-apart`.
- **Touch actions**: full-width large primary button above an equal-sized Cancel (`space-1` gap).
- **Close button**: omit top-right close when Cancel is present; use it (`aria-label="Close"`) only on actionless read-only sheets, and give the content block bottom `sheet-padding`.
- **Destructive confirms**: phrase title as a question naming the target ("Delete \"Weekly Notes\"?"), explain irreversibility, use `is-primary is-danger` with the verb repeated, and focus **Cancel** by default. For high-impact typed confirmations (delete account/team), focus the input and disable Submit until matched. Prefer undo toasts for reversible actions.

## Opening & Closing

- On open, focus the first input (or primary action; Cancel on destructive confirms). Lock background scroll and interaction.
- Close via Cancel, Esc, primary submit, or backdrop click (selection-only sheets only—never dismiss form sheets on backdrop click). Unsaved edits prompt "Discard changes?" ("Keep editing" / "Discard") on Esc, Cancel, or swipe-down.
- Restore focus to the trigger on close. Enter submits form sheets (except destructive confirms).
- **Motion**: centered sheets fade + scale `0.96 → 1` (`duration-slow` `ease-enter` in; `duration-base` `ease-exit` out). Bottom sheets and drawers slide with `ease-drawer`; backdrops fade in sync. Popovers match menus. Reduce to opacity-only under `prefers-reduced-motion`. See [Motion](../foundations/motion.md).

## Touch

- Bottom sheets float with `sheet-margin` on left, right, and bottom (+ `env(safe-area-inset-bottom)`), topped by a `line-control` grabber (`space-3` above title). Apply `is-bottom` explicitly when `pointer: coarse` or `data-density="touch"`.
- Support `.medium` (fit content up to ~50%) and `.large` detents, drag-to-dismiss + Cancel button, and keep focused inputs clear of the on-screen keyboard. Never show popovers on phones or full-width bottom sheets on iPad.

## Side Drawers

- Slide from their native edge (`sidebar-width` on left, `sheet-width-md` on right), leaving ≥48px of the underlying page visible.
- `surface` fill, 1px `line` inner edge, `shadow-float`, `scrim` backdrop, body scroll locked. Close via backdrop, Esc, close button, or navigation; focus moves inside on open and returns on close.
- On touch, disable transition while dragging (`is-dragging`) and dismiss past 1/3 width or fast flick; otherwise spring back with `ease-drawer`.

## Web

Use `<dialog>` with `showModal()` (`role="alertdialog"` for destructive confirms), `aria-labelledby`, `aria-describedby`, `autofocus`, and `<form>` submission. Dismiss on backdrop clicks outside the panel rect. Use `popover` + `popovertarget` for popovers.

```css
.dn-sheet {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-md));
  max-width: none;
  max-height: calc(100dvh - 2 * var(--sheet-margin));
  padding: 0;
  overflow: hidden;
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--sheet-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transition: opacity var(--duration-slow) var(--ease-enter), transform var(--duration-slow) var(--ease-enter), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete;
}
dialog.dn-sheet:not([open]) { display: none; opacity: 0; transform: scale(0.96); transition-duration: var(--duration-base); transition-timing-function: var(--ease-exit); }
.dn-sheet.is-sm { width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-sm)); }
.dn-sheet.is-lg { width: min(100% - 2 * var(--sheet-margin), var(--sheet-width-lg)); }
.dn-sheet::backdrop { background: var(--scrim); transition: opacity var(--duration-slow) var(--ease-enter), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete; }
dialog.dn-sheet:not([open])::backdrop { opacity: 0; transition-duration: var(--duration-base); transition-timing-function: var(--ease-exit); }
@starting-style {
  .dn-sheet[open] { opacity: 0; transform: scale(0.96); }
  .dn-sheet[open]::backdrop { opacity: 0; }
}
:root:has(:is(.dn-sheet, .dn-drawer):modal) { overflow: hidden; }
.dn-drawer {
  box-sizing: border-box;
  position: fixed;
  inset: 0 auto 0 0;
  width: min(var(--sidebar-width), 100vw - var(--space-12));
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 0;
  border-right: var(--stroke-line) solid var(--line);
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transition: transform var(--duration-slow) var(--ease-drawer), opacity var(--duration-slow) var(--ease-drawer), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete;
}
.dn-drawer.is-end { inset: 0 0 0 auto; width: min(var(--sheet-width-md), 100vw - var(--space-12)); border-right: 0; border-left: var(--stroke-line) solid var(--line); }
dialog.dn-drawer:not([open]) { display: none; transform: translateX(-100%); transition-duration: var(--duration-base); }
dialog.dn-drawer.is-end:not([open]) { transform: translateX(100%); }
.dn-drawer::backdrop { background: var(--scrim); transition: opacity var(--duration-slow) var(--ease-drawer), overlay var(--duration-slow) allow-discrete, display var(--duration-slow) allow-discrete; }
dialog.dn-drawer:not([open])::backdrop { opacity: 0; transition-duration: var(--duration-base); }
@starting-style {
  .dn-drawer[open] { transform: translateX(-100%); }
  .dn-drawer.is-end[open] { transform: translateX(100%); }
  .dn-drawer[open]::backdrop { opacity: 0; }
}
.dn-drawer.is-dragging { transition: none; }
.dn-sheet-grabber { flex: none; width: var(--sheet-grabber-width); height: var(--sheet-grabber-height); margin: var(--space-2) auto 0; border-radius: var(--radius-full); background: var(--line-control); }
.dn-sheet-head { flex: none; display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--sheet-padding) var(--sheet-padding) 0; }
.dn-sheet-heading { flex: 1; min-width: 0; }
.dn-sheet-title { margin: 0; font: var(--type-title); }
.dn-sheet-description { margin: var(--space-1) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-sheet-close { flex: none; margin: calc(var(--space-1) * -1) calc(var(--space-2) * -1) 0 0; }
.dn-sheet-content { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: var(--space-4) var(--sheet-padding) 0; }
/* Sheets without footer actions (read-only previews) supply their own bottom padding */
.dn-sheet-head:last-child, .dn-sheet-content:last-child { padding-bottom: var(--sheet-padding); }
.dn-sheet-actions { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--gap-stack); padding: var(--space-4) var(--sheet-padding) var(--sheet-padding); }
/* Left-aligned action in an edit sheet, e.g. Delete */
.dn-sheet-actions > .is-apart { margin-inline-end: auto; }
.dn-sheet.is-scrollable .dn-sheet-head { padding-bottom: var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-sheet.is-scrollable .dn-sheet-content { padding-bottom: var(--space-4); }
.dn-sheet.is-scrollable .dn-sheet-actions { border-top: var(--stroke-line) solid var(--line); }
.dn-popover {
  box-sizing: border-box;
  width: max-content;
  max-width: min(var(--sheet-width-sm), 100vw - 2 * var(--space-2));
  padding: var(--popover-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
  transform-origin: top left;
  transition: opacity var(--duration-base) var(--ease-enter), transform var(--duration-base) var(--ease-enter), overlay var(--duration-base) allow-discrete, display var(--duration-base) allow-discrete;
}
.dn-popover[popover] { inset: auto; margin: 0; }
.dn-popover[popover]:not(:popover-open) { opacity: 0; transform: scale(0.96); transition-duration: var(--duration-instant); transition-timing-function: var(--ease-exit); }
@starting-style { .dn-popover:popover-open { opacity: 0; transform: scale(0.96); } }
.dn-popover-title { margin: 0 0 var(--space-1); font: var(--type-headline); }
.dn-popover-text { margin: 0 0 var(--space-3); color: var(--ink-secondary); font: var(--type-callout); }
.dn-popover-row { display: flex; gap: var(--gap-inline); }
.dn-popover-row > .dn-button { flex: none; }
/* Bottom sheet: added explicitly on touch (pointer: coarse or data-density="touch") */
.dn-sheet.is-bottom { margin: auto auto calc(var(--sheet-margin) + env(safe-area-inset-bottom)); transition-timing-function: var(--ease-drawer); }
dialog.dn-sheet.is-bottom:not([open]) { opacity: 1; transform: translateY(calc(100% + var(--sheet-margin) + env(safe-area-inset-bottom))); transition-timing-function: var(--ease-drawer); }
@starting-style { .dn-sheet.is-bottom[open] { opacity: 1; transform: translateY(calc(100% + var(--sheet-margin) + env(safe-area-inset-bottom))); } }
.dn-sheet:not(.is-bottom) > .dn-sheet-grabber { display: none; }
.dn-sheet-grabber + .dn-sheet-head { padding-top: var(--space-3); }
.dn-sheet.is-bottom .dn-sheet-actions { flex-direction: column-reverse; align-items: stretch; gap: var(--space-1); }
.dn-sheet.is-bottom .dn-sheet-actions > .dn-button { width: 100%; height: var(--button-height-lg); margin: 0; }
@media (prefers-reduced-motion: reduce) {
  dialog.dn-sheet:not([open]), dialog.dn-sheet.is-bottom:not([open]), dialog.dn-drawer:not([open]) { opacity: 0; transform: none; }
  .dn-popover[popover]:not(:popover-open) { transform: none; }
  @starting-style {
    .dn-sheet[open], .dn-sheet.is-bottom[open], .dn-drawer[open] { opacity: 0; transform: none; }
    .dn-popover:popover-open { transform: none; }
  }
}
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-labelledby="rename-title" aria-describedby="rename-desc">
  <div class="dn-sheet-grabber" aria-hidden="true"></div>
  <div class="dn-sheet-head">
    <div class="dn-sheet-heading">
      <h3 class="dn-sheet-title" id="rename-title">Rename note</h3>
      <p class="dn-sheet-description" id="rename-desc">The new name syncs across all your devices.</p>
    </div>
  </div>
  <div class="dn-sheet-content">
    <div class="dn-field">
      <label class="dn-field-label" for="note-name">Name</label>
      <input class="dn-input" id="note-name" value="Weekly sync">
    </div>
  </div>
  <div class="dn-sheet-actions">
    <button class="dn-button" type="button">Cancel</button>
    <button class="dn-button is-primary" type="submit">Save</button>
  </div>
</div>
```

In production, wrap with `<dialog class="dn-sheet">`, place content/actions inside `<form>`, add `autofocus`, open via `showModal()`, toggle `is-scrollable` when overflowing, and add `is-bottom` on touch.

Destructive confirmation (`is-sm`, no content area):

```html
<div class="dn-sheet is-sm" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-desc">
  <div class="dn-sheet-grabber" aria-hidden="true"></div>
  <div class="dn-sheet-head">
    <div class="dn-sheet-heading">
      <h3 class="dn-sheet-title" id="delete-title">Delete "Weekly sync"?</h3>
      <p class="dn-sheet-description" id="delete-desc">This cannot be undone, and shared links will stop working.</p>
    </div>
  </div>
  <div class="dn-sheet-actions">
    <button class="dn-button" type="button">Cancel</button>
    <button class="dn-button is-primary is-danger" type="button">Delete</button>
  </div>
</div>
```

Popover anchored to its trigger:

```html
<div class="dn-popover" role="dialog" aria-labelledby="share-title">
  <h3 class="dn-popover-title" id="share-title">Share link</h3>
  <p class="dn-popover-text">Anyone with the link can view this note.</p>
  <div class="dn-popover-row">
    <input class="dn-input" value="deernova.app/n/8f3k" readonly aria-label="Share link">
    <button class="dn-button" type="button">Copy</button>
  </div>
</div>
```

Use `<div class="dn-popover" popover id="share">` with `popovertarget="share"` on the trigger. For drawers, use `<dialog class="dn-drawer">` (`is-end` for right side) with `showModal()`, toggling `is-dragging` during touch drags.

## SwiftUI

On iOS 26, `.medium` sheets use system floating glass and turn opaque at `.large`; Mac uses window sheets and alerts. Keep system backgrounds—never override with `.presentationBackground`.

```swift
// Short task: bottom sheet on iPhone, centered form on iPad/Mac
.sheet(isPresented: $showRename) {
    RenameView()
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
        .presentationSizing(.form)
        .interactiveDismissDisabled(hasChanges)   // Prevent swipe-dismiss with unsaved edits
}

// Destructive confirmation: bottom sheet on iPhone, popover on iPad/Mac
.confirmationDialog("Delete \"Weekly sync\"?", isPresented: $confirmDelete, titleVisibility: .visible) {
    Button("Delete", role: .destructive) { delete() }
} message: {
    Text("This cannot be undone, and shared links will stop working.")
}

// Blocking error
.alert("Unable to sync", isPresented: $syncFailed) {
    Button("Retry") { sync() }
    Button("Cancel", role: .cancel) {}
} message: {
    Text("Network connection lost.")
}

// Anchor popover (automatically adapts to bottom sheet on iPhone)
.popover(isPresented: $showShare) {
    ShareLinkView()
        .padding(Deernova.popoverPadding)
}
```

Reserve `.fullScreenCover` for full-screen iOS flows (onboarding, camera).

## Don'ts

- Stack sheets (except "Discard changes?") or build multi-step wizards inside a sheet.
- Put long-form articles in glass sheets, omit a cancel path, or bury pricing in fine print.
- Label buttons "OK", or focus the destructive button on a destructive confirm.
- Use sheets for status messages like "Saved" (use a toast) or close form sheets on backdrop click.
- Use plain text buttons for Cancel next to a solid primary button.
- Show popovers on phones or full-width bottom sheets on large iPads.

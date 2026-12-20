# Composer

Bottom input bar for sending messages, writing notes, or prompting AI. Because it holds user-authored content, it sits on opaque paper, never glass.

Stacked top-to-bottom: optional **notice / queue**, **input box** (attachments, text, add, tools, voice, send), and **meta footer** (right-aligned: model, reasoning effort, permissions, context usage; optional disclaimer on the left).

**Provide**: bound text, placeholder, send action, and sendability (disabled when empty or generating). Optional: attachments, notices, model/permission selectors, context usage.

## Sizes

<!-- tokens:composer -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `composer-radius` | 14 | 24 | 16 | Outer corner radius for Composer. |
| `composer-min-height` | 44 | 44 | 48 | Single-row layout height (plus, input, send inline); grows upward on multiline input. |
| `composer-thumb-size` | 48 | 56 | 56 | Side length for image attachment thumbnails. |

| Token | Value | Usage |
| --- | --- | --- |
| `composer-attachment-max-width` | `240px` | Max width for file attachment chips; middle-truncate overflowing filenames. |
<!-- /tokens -->

## Two Layouts

Keep only writing and sending controls inside the box (add, tools, text, voice, send); place model, reasoning effort, and permission controls in the meta footer below. Both layouts share `button-height-md` controls and a circular send button locked to the trailing edge.

| Layout | When to use | Arrangement |
| --- | --- | --- |
| Single-row (default) | Active threads, pinned to thread bottom | One row: add, text, voice, send |
| Stacked (`is-stacked`) | New threads, home prompt, or persistent tools | Top: attachments + text (full width); bottom toolbar: add, tools, active tool chips on left; voice, send on right |

- Keep control order consistent app-wide: inputs on the left (add, tools), outputs on the right (voice, send), settings in the bottom-right meta footer.
- In `is-stacked`, align text leading edge with the first toolbar icon below; min text height is 2 lines.
- Below `breakpoint-sm`, switch to single-row and keep only model + context usage in the footer (nest remaining options in the model menu).

## Container

- `surface-raised` fill, 1px (`stroke-line`) `line` border, `composer-radius`, `shadow-float`. Use `space-2` padding for `is-stacked`; single-row height starts at `composer-min-height` (44 desktop) with centered controls, growing upward up to 8 lines before scrolling internally.
- Appearance never changes on focus—no focus ring or extra shadow, including inner buttons.
- Match thread width up to `content-max`; respect `env(safe-area-inset-bottom)` when pinned.

## Text & Placeholder

- `type-body`, leading-aligned; first line aligns vertically with flanking controls (line height `type-body-line`, vertical padding `(button-height-md - type-body-line) / 2`).
- Placeholders state action or shortcut in `ink-tertiary` without trailing periods, truncating on one line: single-row `Press ⏎ to send, ⌘⏎ to queue`; stacked `Describe a task or drop files`; compact touch `Message`.

## Attachments

- Single horizontal row above text, `space-1` gap; scrolls horizontally (hidden scrollbar) without expanding box height.
- **Files**: `button-height-sm` pill (`surface-sunken`, `radius-sm`, max width `composer-attachment-max-width`): monochrome file logo (`icon-size-md`, `ink-secondary`, selected by extension from deernova-material [Logos](../../../deernova-material/references/logos.md), fallback `file`), filename (`ink`, middle-truncated keeping extension visible), size/pages (`ink-tertiary`), and remove button.
- **Images**: square `composer-thumb-size` thumbnail (`radius-sm`, inner 1px `line` outline for light images) with top-right remove button (hover/focus reveal on pointer, always visible on touch).
- **Uploading**: swap logo for progress ring and meta to `Uploading 42%`; block sending while uploads run.
- **Failed**: `danger-soft` fill, `error` icon and `danger` label (`Upload failed`), retry button; failed attachments are excluded from send.
- Report count or size-limit errors in the top notice bar, not a modal.

## Add, Tools & Model

- **Add** (`+`): [icon button](button.md); open file picker directly if single-source, or a [menu](menu.md) (upload file, add image, screenshot, connected apps).
- **Tools** (sliders): opens a checkable menu (`menuitemcheckbox`) for capabilities (Web search, Deep thinking, Code execution).
- **Active tool chips**: placed after the tools button in `is-stacked` or leading the meta footer in single-row. Height `button-height-md`, `fill-selected` fill, `ink` text, `icon-size-sm` icon; click toggles off (`aria-pressed="true"`). Separate filled chips by `gap-stack` (see [toolbar](toolbar.md)). Show up to 3, collapsing extras into `+2`.
- **Model**: text button (`ink-secondary`, `fill-hover` on hover, downward chevron) opening a menu of models (name + right note, check on active) grouped with reasoning effort. Always lives in the bottom-right meta footer.

## Send, Stop & Voice

- Circular `button-height-md` button (`accent` fill, `on-accent` arrow).
- **States**: keep visible and disabled (`fill-selected` fill, `ink-tertiary` arrow) when empty or uploading; switch icon to solid stop square (`aria-label="Stop generating"`) while streaming. Size and position never shift.
- **Voice**: icon button beside send. Recording swaps the text area for a single status line (`danger` dot, `Recording`, tabular timer) with cancel (×) and confirm (✓ in the send slot), inserting transcribed text without auto-sending.

## Keyboard & IME

- Typing `@`, `/`, or `#` opens the suggestion popover to insert inline chips; see [Mentions & Commands](mention.md).
- Hardware keyboard: Return sends, Shift-Return inserts newline, ⌘-Return queues while streaming. Touch keyboard: Return inserts newline; tap Send to submit.
- **Esc**: while focused, handles only the first applicable step without clearing draft text:
  1. Close any open popover (`@`/`/` suggestions or add/tools/model menu);
  2. Reject a pending approval card if the input is empty ([Approval](approval.md));
  3. Stop active generation.
- **IME**: ignore Return during composition (`event.isComposing` or `keyCode === 229`).
- Keep focus in the input after send and clear text/attachments; restore full draft on send failure.

## Drag & Paste

- Dropping files overlays `fill-selected` across the box and changes placeholder to `Drop files to attach`.
- Pasting images creates image thumbnails; pasting long text (e.g. > 2,000 chars) converts into a `Pasted text.txt` attachment chip instead of flooding the box.

## Notice & Meta Footer

- **Notice bar**: matches composer width (`surface-raised`, `banner-radius`, `composer-min-height`, `space-2` gap above box), leading icon + copy (`ink-secondary` secondary text) + trailing dismiss button; adds `space-2` vertical padding if wrapped.
- **Queued messages** (see [Message](message.md)): `dn-queue-item` rows (`surface-raised`, 2px gap) stacked directly above the box, showing truncated text, `Queued`, and remove button.
- **Meta footer**: `space-2` below box, right-aligned (`callout`, `space-1` button gaps): model + reasoning effort, permission mode, and context ring (shows exact count on hover); omit permission control if unsupported.
- **Disclaimer**: optional `caption`, `ink-tertiary`, non-interactive label on the far left of the footer (wraps to its own left-aligned line below if single-row tool chips or narrow width crowd it). Appear only once in the UI.

## Accessibility

- Give text area `aria-label="Message"`; label all icon buttons; set `aria-haspopup="menu"` on add/tools/model and `aria-pressed` on tool chips.
- Use `role="list"` on attachments, include filename in remove labels (`Remove weekly-draft.md`), and announce upload progress/errors with `aria-live="polite"`.

## Web

```css
.dn-composer-stack { display: grid; gap: var(--space-2); width: 100%; max-width: var(--content-max); }
.dn-composer-notice {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--composer-min-height);
  padding: var(--space-2) var(--space-1) var(--space-2) var(--space-3); /* vertical room when wrapped */
  border-radius: var(--banner-radius);
  background: var(--surface-raised);
  color: var(--ink);
  font: var(--type-callout);
}
.dn-composer-notice > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-secondary); }
.dn-composer-notice .dn-muted { color: var(--ink-secondary); }
.dn-composer-notice > .dn-icon { flex: none; }
.dn-composer-notice .dn-icon-button { flex: none; margin-block: calc(var(--space-2) * -1); margin-left: auto; }
/* Queued messages stacked directly above Composer */
.dn-queue { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.dn-queue-item { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); padding: 0 var(--space-1) 0 var(--space-3); border-radius: var(--banner-radius); background: var(--surface-raised); color: var(--ink-secondary); font: var(--type-callout); }
.dn-queue-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-queue-state { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-queue-item > .dn-icon-button { flex: none; }
.dn-composer {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-1);
  min-width: 0;
  min-height: var(--composer-min-height);
  padding: calc((var(--composer-min-height) - var(--button-height-md)) / 2 - var(--stroke-line)) var(--space-2); /* subtract border so single-row stays composer-min-height */
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--composer-radius);
  background: var(--surface-raised);
  box-shadow: var(--shadow-float);
}
.dn-composer textarea {
  flex: 1;
  min-width: 0;
  min-height: var(--button-height-md);
  max-height: calc(var(--type-body-line) * 8 + 4px);
  padding: calc((var(--button-height-md) - var(--type-body-line)) / 2) var(--space-1);
  border: 0;
  outline: none;
  resize: none;
  field-sizing: content;
  background: transparent;
  color: var(--ink);
  font: var(--type-body);
}
.dn-composer textarea::placeholder { color: var(--ink-tertiary); }
.dn-composer textarea:focus { outline: none; box-shadow: none; }
.dn-composer-attachments { display: flex; align-items: center; flex-basis: 100%; gap: var(--space-1); padding: 0 0 var(--space-1); overflow-x: auto; scrollbar-width: none; }
.dn-composer-attachments::-webkit-scrollbar { display: none; }
.dn-attachment {
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--button-height-sm);
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
}
.dn-attachment { flex: none; max-width: var(--composer-attachment-max-width); padding-inline-end: 2px; }
/* File logo, progress ring, and error icon share the same slot and size. */
.dn-attachment > :is(.dn-icon, .dn-context-ring, .dn-logo) { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
/* Monochrome logo masked to currentColor; --logo points to @deernova/material/logos/file/<id>.svg. */
.dn-attachment > .dn-logo { background: currentColor; mask: var(--logo, none) center / contain no-repeat; }
.dn-attachment-name { min-width: 0; overflow: hidden; color: var(--ink); text-overflow: ellipsis; white-space: nowrap; }
.dn-attachment-ext { flex: none; margin-inline-start: calc(var(--gap-inline) * -1); color: var(--ink); }
.dn-attachment-meta { flex: none; color: var(--ink-tertiary); white-space: nowrap; }
.dn-attachment.is-error { background: var(--danger-soft); }
.dn-attachment.is-error > .dn-icon, .dn-attachment.is-error .dn-attachment-meta { color: var(--danger); }
.dn-attachment-remove {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  padding: 0;
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
}
.dn-attachment-remove::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-attachment-remove .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-attachment-remove:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-attachment-thumb { position: relative; display: grid; place-items: center; flex: none; width: var(--composer-thumb-size); height: var(--composer-thumb-size); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink-tertiary); outline: var(--stroke-line) solid var(--line); outline-offset: calc(var(--stroke-line) * -1); }
.dn-attachment-thumb img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.dn-attachment-thumb > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-attachment-thumb .dn-attachment-remove { position: absolute; top: 2px; right: 2px; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control); }
@media (hover: hover) and (pointer: fine) {
  .dn-attachment-thumb .dn-attachment-remove { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-attachment-thumb:is(:hover, :focus-within) .dn-attachment-remove { opacity: 1; }
}
.dn-send {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--button-height-md);
  height: var(--button-height-md);
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  isolation: isolate;
  background: none;
  color: var(--on-accent);
  cursor: pointer;
}
/* Background sits on ::after so press scaling never shrinks the icon */
.dn-send::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background-color: var(--accent); transition: transform var(--duration-release) var(--ease-release); }
@media (prefers-reduced-motion: no-preference) {
  .dn-send:active:not(:disabled)::after { transform: scale(var(--press-scale)); transition: transform var(--duration-press) var(--ease-standard); }
}
.dn-send .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); stroke-width: 2.2; }
.dn-send:disabled { color: var(--ink-tertiary); cursor: default; }
.dn-send:disabled::after { background-color: var(--fill-selected); }
.dn-send.is-stop .dn-icon { fill: currentColor; stroke: none; }
.dn-send::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--hit-min));
  height: max(100%, var(--hit-min));
  transform: translate(-50%, -50%);
}
.dn-composer-meta { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: var(--space-1); }
/* Disclaimer shares the row when room allows; wraps below when narrow or when tool chips occupy the meta row */
.dn-composer-footer { display: flex; flex-wrap: wrap-reverse; align-items: center; gap: var(--space-1) var(--space-3); }
.dn-composer-footer > .dn-composer-meta { margin-left: auto; }
.dn-composer-footer > .dn-composer-meta:has(.dn-tool-chip) { flex-basis: 100%; }
.dn-composer-disclaimer { margin: 0; padding: 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-meta-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--button-height-sm);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius-sm);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  cursor: pointer;
}
@media (hover: hover) { .dn-meta-button:hover { background: var(--fill-hover); } }
.dn-meta-button:active { background: var(--fill-selected); }
.dn-meta-button b { color: var(--ink); font-weight: var(--weight-regular); }
.dn-meta-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); margin-inline-start: -2px; color: var(--ink-tertiary); }
.dn-meta-button[aria-expanded="true"] { background: var(--fill-selected); }
.dn-composer.is-stacked { flex-direction: column; flex-wrap: nowrap; align-items: stretch; gap: var(--space-1); padding: var(--space-2); }
.dn-composer.is-stacked .dn-composer-attachments { flex-basis: auto; }
.dn-composer.is-stacked textarea { flex: none; min-height: calc(var(--type-body-line) * 2 + var(--button-height-md) - var(--type-body-line)); padding-inline: calc((var(--button-height-md) - var(--icon-size-md)) / 2); }
.dn-composer.is-dropping { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-composer-toolbar { display: flex; align-items: center; gap: var(--space-1); min-width: 0; }
.dn-composer-end { display: flex; align-items: center; gap: var(--space-1); margin-left: auto; }
.dn-tool-chip {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: var(--gap-inline);
  height: var(--button-height-md);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius-sm);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-tool-chip { background: var(--fill-selected); color: var(--ink); }
.dn-tool-chip .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* Filled chips keep gap-stack separation from adjacent icon buttons and sibling chips */
.dn-composer-toolbar > .dn-tool-chip { margin-inline-start: calc(var(--gap-stack) - var(--space-1)); }
@media (hover: hover) { .dn-tool-chip:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-tool-chip:active { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-recording { display: flex; flex: 1; align-items: center; gap: var(--space-2); min-width: 0; min-height: var(--button-height-md); padding: 0 var(--space-1); color: var(--ink-secondary); font: var(--type-body); font-variant-numeric: tabular-nums; }
.dn-recording-dot { flex: none; width: var(--space-2); height: var(--space-2); border-radius: var(--radius-full); background: var(--danger); }
.dn-context-ring {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  border-radius: var(--radius-full);
  background: conic-gradient(var(--ink-secondary) calc(var(--used, 0.3) * 1turn), var(--fill-selected) 0);
  -webkit-mask: radial-gradient(circle, transparent 55%, #000 57%);
  mask: radial-gradient(circle, transparent 55%, #000 57%);
}
```

```html
<div class="dn-composer-stack">
  <div class="dn-composer-notice" role="status">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg>
    <span>Weekly limit approaching <span class="dn-muted">52% used, resets Nov 9</span></span>
    <button class="dn-icon-button" type="button" aria-label="Dismiss notice"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
  </div>
  <div class="dn-composer">
    <div class="dn-composer-attachments" role="list" aria-label="Attachments"><span class="dn-attachment" role="listitem"><span class="dn-logo" style="--logo: url(assets/logos/file/md.svg)" aria-hidden="true"></span><span class="dn-attachment-name">weekly-draft</span><span class="dn-attachment-ext">.md</span><span class="dn-attachment-meta">12 KB</span><button class="dn-attachment-remove" type="button" aria-label="Remove weekly-draft.md"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span></div>
    <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <textarea rows="1" aria-label="Message" placeholder="Press ⏎ to send, ⌘⏎ to queue"></textarea>
    <button class="dn-icon-button" type="button" aria-label="Voice input"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg></button>
    <button class="dn-send" type="button" aria-label="Send"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
  <div class="dn-composer-footer">
    <p class="dn-composer-disclaimer">AI can make mistakes. Check important info.</p>
    <div class="dn-composer-meta">
      <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>Opus 5.5</b>High<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>Ask permissions</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <span class="dn-context-ring" role="img" aria-label="Context 30% used"></span>
    </div>
  </div>
</div>
```

Attachment states (image, file, uploading, failed):

```html
<div class="dn-composer-stack">
  <div class="dn-composer is-stacked">
    <div class="dn-composer-attachments" role="list" aria-label="Attachments">
      <span class="dn-attachment-thumb" role="listitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-image"/></svg><button class="dn-attachment-remove" type="button" aria-label="Remove screenshot.png"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment" role="listitem"><span class="dn-logo" style="--logo: url(assets/logos/file/pdf.svg)" aria-hidden="true"></span><span class="dn-attachment-name">Q3-operating-review-final</span><span class="dn-attachment-ext">.pdf</span><span class="dn-attachment-meta">2.4 MB</span><button class="dn-attachment-remove" type="button" aria-label="Remove Q3-operating-review-final.pdf"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment" role="listitem"><span class="dn-context-ring" aria-hidden="true"></span><span class="dn-attachment-name">meeting-audio</span><span class="dn-attachment-ext">.m4a</span><span class="dn-attachment-meta" aria-live="polite">Uploading 30%</span><button class="dn-attachment-remove" type="button" aria-label="Cancel upload meeting-audio.m4a"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span>
      <span class="dn-attachment is-error" role="listitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-attachment-name">metrics</span><span class="dn-attachment-ext">.xlsx</span><span class="dn-attachment-meta">Upload failed</span><button class="dn-attachment-remove" type="button" aria-label="Retry upload metrics.xlsx"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button></span>
    </div>
    <textarea rows="2" aria-label="Message" placeholder="Describe a task or drop files"></textarea>
    <div class="dn-composer-toolbar">
      <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="Tools" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button>
      <button class="dn-tool-chip" type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>Web search</button>
      <div class="dn-composer-end">
        <button class="dn-icon-button" type="button" aria-label="Voice input"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg></button>
        <button class="dn-send" type="button" aria-label="Send"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
      </div>
    </div>
  </div>
</div>
```

Compact single-row footer (model + context only), disabled send state, and recording mode:

```html
<div class="dn-composer-stack">
  <div class="dn-composer">
    <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <textarea rows="1" aria-label="Message" placeholder="Message"></textarea>
    <button class="dn-icon-button" type="button" aria-label="Tools" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button>
    <button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
  <div class="dn-composer-meta">
    <button class="dn-meta-button" type="button" aria-haspopup="menu"><b>Opus 5.5</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
    <span class="dn-context-ring" role="img" aria-label="Context 30% used"></span>
  </div>
  <div class="dn-composer">
    <div class="dn-recording" role="status"><span class="dn-recording-dot" aria-hidden="true"></span>Recording 0:12</div>
    <button class="dn-icon-button" type="button" aria-label="Cancel recording"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    <button class="dn-send" type="button" aria-label="Finish recording"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></button>
  </div>
</div>
```

## SwiftUI

```swift
VStack(alignment: .trailing, spacing: Deernova.space2) {
    HStack(alignment: .bottom, spacing: Deernova.space1) {
        Menu { addMenu } label: { Image(systemName: "plus") }
            .menuStyle(.borderlessButton)
        TextField("Press ⏎ to send, ⌘⏎ to queue", text: $draft, axis: .vertical)
            .lineLimit(1...8)
            .textFieldStyle(.plain)
            .font(.deernovaBody)
            .onSubmit(send)                                   // macOS: Return sends
        Button("Voice input", systemImage: "mic") { dictate() }
            .labelStyle(.iconOnly).buttonStyle(.borderless)
        Button(action: isGenerating ? stop : send) {
            Image(systemName: isGenerating ? "stop.fill" : "arrow.up").fontWeight(.semibold)
                .frame(width: Deernova.buttonHeightMd, height: Deernova.buttonHeightMd)
        }
        .buttonStyle(.borderedProminent)
        .buttonBorderShape(.circle)
        .disabled(!isGenerating && draft.isEmpty)
    }
    .padding(.horizontal, Deernova.space2)
    .frame(minHeight: Deernova.composerMinHeight)
    .background(.surfaceRaised, in: .rect(cornerRadius: Deernova.composerRadius))
    .overlay(RoundedRectangle(cornerRadius: Deernova.composerRadius).strokeBorder(.line, lineWidth: 1))
    .shadow(color: .black.opacity(0.08), radius: 10, y: 6)

    HStack(spacing: Deernova.space2) {                        // Meta footer: disclaimer left, settings right
        Text("AI can make mistakes. Check important info.")
            .font(.deernovaCaption).foregroundStyle(.inkTertiary)
            .padding(.leading, Deernova.space2)
            .frame(maxWidth: .infinity, alignment: .leading)
        Menu("Opus 5.5 High") { modelMenu }
        Menu("Ask permissions") { permissionMenu }
        ContextRing(used: contextUsed)
    }
    .font(.deernovaCallout)
    .menuStyle(.borderlessButton)
    .foregroundStyle(.inkSecondary)
}
```

Pin to the bottom using `.safeAreaInset(edge: .bottom)`. For stacked layout, replace the inner `HStack` with a `VStack`: horizontal attachment `ScrollView` + `TextField(axis: .vertical)` (`.lineLimit(2...8)`) above a toolbar row (`Menu` for add/tools, active tool chips, `Spacer()`, voice, send). Render file logos as template images (`Deernova.iconSizeMd`, `.foregroundStyle(.secondary)`). Wrap the disclaimer and settings in `ViewThatFits(in: .horizontal)` so the disclaimer drops to its own row when cramped.

## Don'ts

- Render the Composer on glass or add dark borders / focus rings.
- Cram model, permission, or context controls inside the input box, or misalign the meta footer.
- Shuffle control positions (add, tools, voice, send, meta) across screens.
- Send on Return during IME composition, or clear draft text when sending fails.
- Let attachments crush the text area or permit sending during uploads.
- Place the send button outside the box, or hide it when disabled.
- Misalign the notice bar width or float it far above the box.

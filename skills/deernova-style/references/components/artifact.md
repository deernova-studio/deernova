# Artifacts & Previews

AI deliverables (docs, code, web pages, charts, images). Replies show an **artifact card** opening a right-hand **preview panel**; web items add **web preview**; images render inline.

**Inputs**: title, type, version, updated time, preview content (doc, URL, or code), actions (open, copy, download, new tab); plus aspect ratio and progress for images.

## Sizes

<!-- tokens:artifact -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `artifact-card-height` | 56 | 64 | 60 | Height of artifact cards inside replies. |
| `artifact-icon-size` | 36 | 40 | 40 | Size of the leading type icon tile in artifact cards. |
<!-- /tokens -->

## Artifact Cards

- Inline (`artifact-card-height`, `surface-raised`, `line` border, `card-radius`, width `<= content-max`).
- Layout: `artifact-icon-size` tile (`link-soft`, `link` `icon-size-md` icon, `radius-sm`), `callout` medium `ink` title + `caption` `ink-tertiary` meta, trailing "Open" + download button separated by `gap-stack` ([toolbar](toolbar.md)).
- Whole card opens preview; active card uses `fill-selected`.
- **Streaming**: shimmer meta ([skeleton](skeleton.md)); "Open" streams live. **Revisions**: new card in later turn; older cards stay pinned.

## Preview Panel

- Right [side panel](toolbar.md): auto-opens on wide screens; below `breakpoint-md`, opens in a [sheet](sheet.md) on tap.
- Header (`toolbar-height`, bottom 1px `line`): title, tabular `‹ v3 ›` stepper, "Preview / Code" [segmented](segmented.md), copy, download, open in new window, close.
- Body: `type-prose` (`content-max`) or [code block](code-block.md) with line numbers; preserve scroll across versions. Inline edits tag "Edited" for subsequent AI revisions.

## Web Preview

- Address bar: back/forward/refresh, selectable monospace `caption` URL (`surface-sunken`, `radius-sm`), "Open in browser", viewport toggles (desktop/tablet/phone).
- Frameless `iframe` (centered over `canvas` when narrowed); resizable `type-code` bottom console (`danger` errors, error badge). Indeterminate bar while loading; error + "Retry" on failure.

## Image Output

- Pending: reserved aspect-ratio `surface-sunken` `radius-md` box with shimmer + progress (`caption`); cross-fade in place.
- Single image = reply width; multiple = 2-column grid (`space-2` gap, `radius-md`, inner 1px `line`).
- Hover reveals circular `surface-raised` actions (download, expand, regenerate); touch opens fullscreen [lightbox](sheet.md) (prev/next, Esc closes).

## Web

```css
.dn-artifact {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  max-width: var(--content-max);
  min-height: var(--artifact-card-height);
  padding: 0 var(--space-2) 0 calc((var(--artifact-card-height) - var(--artifact-icon-size)) / 2 - var(--stroke-line));
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  background: var(--surface-raised);
  color: var(--ink);
  text-align: start;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-artifact:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-artifact[aria-current="true"] { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-artifact-icon { display: grid; place-items: center; flex: none; width: var(--artifact-icon-size); height: var(--artifact-icon-size); border-radius: var(--radius-sm); background: var(--link-soft); color: var(--link); }
.dn-artifact-icon .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-artifact-text { display: grid; gap: 2px; flex: 1; min-width: 0; }
.dn-artifact-title { overflow: hidden; font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-artifact-meta { overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-artifact-actions { display: flex; flex: none; align-items: center; gap: var(--gap-tight); }
.dn-artifact-actions > .dn-button + * { margin-inline-start: calc(var(--gap-stack) - var(--gap-tight)); } /* Filled "Open" and download icon button use gap-stack */
.dn-preview { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-preview-head { display: flex; align-items: center; gap: var(--space-2); height: var(--toolbar-height); padding: 0 var(--space-2) 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-preview-title { min-width: 0; overflow: hidden; font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-preview-version { display: inline-flex; align-items: center; gap: 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-preview-head-end { display: flex; align-items: center; gap: var(--gap-tight); margin-left: auto; }
.dn-addressbar { display: flex; align-items: center; gap: var(--gap-tight); height: var(--toolbar-height); padding: 0 var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
.dn-address { flex: 1; min-width: 0; height: var(--button-height-sm); margin: 0 var(--space-1); padding: 0 var(--space-2); overflow: hidden; border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--button-height-sm) var(--font-mono); text-overflow: ellipsis; white-space: nowrap; user-select: all; }
.dn-preview-frame { flex: 1; min-height: 0; width: 100%; border: 0; background: var(--surface-raised); }
/* Separate inline artifacts and image grids from preceding message blocks */
.dn-message-assistant > * + :is(.dn-artifact, .dn-image-grid) { margin-top: var(--space-3); }
.dn-image-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-2); max-width: var(--content-max); }
.dn-image { position: relative; aspect-ratio: var(--ratio, 1); overflow: hidden; border-radius: var(--radius-md); background: var(--surface-sunken); outline: var(--stroke-line) solid var(--line); outline-offset: calc(var(--stroke-line) * -1); }
.dn-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dn-image-status { position: absolute; left: var(--space-3); bottom: var(--space-3); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-image-actions { position: absolute; top: var(--space-2); right: var(--space-2); display: flex; gap: var(--space-1); }
.dn-image-actions .dn-icon-button { border-radius: var(--radius-full); }
.dn-image-actions .dn-icon-button::after { background-color: var(--surface-raised); box-shadow: var(--shadow-control); }
@media (hover: hover) and (pointer: fine) {
  .dn-image-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-image:is(:hover, :focus-within) .dn-image-actions { opacity: 1; }
}
```

Artifact cards and web preview header:

```html
<div class="dn-stack">
  <div class="dn-artifact" role="button" tabindex="0" aria-current="true">
    <span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></span>
    <span class="dn-artifact-text"><span class="dn-artifact-title">Q3 Business Review</span><span class="dn-artifact-meta">Version 3, just now</span></span>
    <span class="dn-artifact-actions"><button class="dn-button is-sm" type="button">Open</button><button class="dn-icon-button is-sm" type="button" aria-label="Download"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button></span>
  </div>
  <div class="dn-artifact" role="button" tabindex="0">
    <span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg></span>
    <span class="dn-artifact-text"><span class="dn-artifact-title">landing.html</span><span class="dn-artifact-meta"><span class="dn-shimmer-text">Writing line 42</span></span></span>
    <span class="dn-artifact-actions"><button class="dn-button is-sm" type="button">Open</button></span>
  </div>
  <div class="dn-preview">
    <div class="dn-preview-head">
      <span class="dn-preview-title">landing.html</span>
      <span class="dn-preview-version"><button class="dn-icon-button" type="button" aria-label="Previous version"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>v2<button class="dn-icon-button" type="button" aria-label="Next version"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span>
      <div class="dn-preview-head-end">
        <button class="dn-icon-button" type="button" aria-label="Copy"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      </div>
    </div>
    <div class="dn-addressbar">
      <button class="dn-icon-button" type="button" aria-label="Refresh"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button>
      <span class="dn-address">http://localhost:5173/landing.html</span>
      <button class="dn-icon-button" type="button" aria-label="Open in browser"><svg class="dn-icon" aria-hidden="true"><use href="#dn-external"/></svg></button>
    </div>
  </div>
</div>
```

Image output:

```html
<div class="dn-image-grid">
  <div class="dn-image"><div class="dn-image-actions"><button class="dn-icon-button" type="button" aria-label="Download"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button><button class="dn-icon-button" type="button" aria-label="Expand"><svg class="dn-icon" aria-hidden="true"><use href="#dn-expand"/></svg></button></div></div>
  <div class="dn-image dn-skeleton-block" aria-busy="true"><span class="dn-image-status">Generating, 62%</span></div>
</div>
```

## SwiftUI

`.buttonStyle(.plain)` `Button` wrapping `HStack` on `surfaceRaised` + 1pt `line` border; open in `.inspector` (Mac/iPad) or push on iPhone. Use `WKWebView` for web preview, `AsyncImage` + `.redacted(reason: .placeholder)` `RoundedRectangle` with `.aspectRatio` for images.

## Don'ts

- Dump full documents or web code inside chat replies.
- Mutate historical artifact cards on edit, or reset scroll across version switches.
- Auto-open preview panels over narrow screens.
- Shift layout when images finish, or add colored borders/shadows to images.

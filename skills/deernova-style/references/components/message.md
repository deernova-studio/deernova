# Message

A single message in a thread. User messages sit in right-aligned raised bubbles; AI replies sit directly on the canvas in left-aligned sans-serif body text. See [Step Row](step-row.md) for execution steps and [Task List](task-list.md) for task progress.

**Required**: sender (user or AI), Markdown content (code blocks, lists, links, citations), AI actions (copy, regenerate, feedback), streaming/stopped/failed states, and version branches. See [AI Interaction](../foundations/ai.md) for block ordering within a turn.

## Sizes

<!-- tokens:message -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `message-font-size` | 15 | 15 | 15 | User message bubble font size. AI replies use `type-body`, matching UI body text. |
| `message-action-size` | 24 | 32 | 28 | Visual size of action buttons below AI messages. |
| `cite-height` | 16 | 18 | 18 | Height of inline citation badges in body copy. |
<!-- /tokens -->

- **User message**: right-aligned, max-width 80%, `surface-raised`, `radius-lg`, padding `space-3` vertical / `space-4` horizontal, `message-font-size` with `type-body` line height.
- **AI message**: left-aligned, no bubble, `type-body` (15/24 desktop), max width `content-max`. Paragraph gap `space-3`; bold weight 600; lists indented one level with 4px item gap. See [Code Block](code-block.md); inline code uses monospace on `fill-selected`; links use `link` with a subtle underline.
- **Turn spacing**: `space-4` between blocks within a turn (reply, tool rows, cards); `space-6` before each new user turn (measured below the action row, which stays in flow when hidden).
- **Actions**: `message-action-size` icon buttons in `ink-tertiary` below the AI message.
- **Streaming**: show the running indicator at the end of the reply (see [Step Row](step-row.md)); Composer's send button becomes Stop.

## Streaming & Scroll

- Stream text without a blinking cursor; keep rendered text stationary. Render code blocks as blocks immediately and reserve space for tables and images.
- Hide the running indicator once body text starts; fade in the action row after completion.
- **Follow scroll**: auto-scroll only while the user is within 48px of the bottom; stop immediately if they scroll up.
- **Jump to bottom**: when detached, center a `button-height-md` circular button (`surface-raised`, `shadow-float`, down arrow) above the Composer, or a labeled pill ("1 pending approval", "New reply"). Scroll smoothly on click (instant when reduced motion is enabled).

## Citations & Sources

- Place numbered inline badges at the end of cited sentences: height `cite-height`, `caption` tabular/proportional figures, `link-soft` fill, `link` text, `radius-xs`, baseline-aligned.
- Hovering or focusing a badge opens a [hover card](tooltip.md) with title, domain or file path, and snippet; clicking opens the source.
- Show a source list above the action row: "Sources" followed by numbered items (globe/file icon, title, domain in `ink-secondary`). Collapse beyond 3 items into "+5 more". Never use site favicons.

## Actions & Branching

- Action order: branch switcher (when multiple versions exist), copy, regenerate, thumbs up, thumbs down, more (share, read aloud).
- **Visibility**: on pointer devices, show actions only on message hover or `:focus-within`—consistent across all replies, including the latest. On touch, always show them. See [Tooltip](tooltip.md).
- **Branching**: `‹ 2 / 3 ›` in `caption` tabular figures with chevron buttons. Regenerating or editing creates a new branch without deleting prior ones.
- **User attachments & editing**: place file chips right-aligned above the bubble. On hover (always on touch), show edit and copy below the bubble. Editing replaces the bubble in place with a full-width Composer-style box (`surface-raised`, `line` border) with Cancel and Send, starting a new branch on submit.
- **Feedback & copy**: active thumb buttons stay `ink`. Thumbs-down opens an optional reason popover (inaccurate, didn't answer, too long) and shows a "Feedback received" toast on submit. Copy swaps the icon to a checkmark briefly without a toast.

## Stopped, Failed & Queued

- **Stopped**: keep partial output, append `caption` `ink-tertiary` "Stopped" with a small plain "Continue" button (always visible).
- **Failed**: show an inline `danger` icon, clear reason in `ink` noting partial output was kept, and a small "Retry" button. Never use a modal or wipe partial output.
- **Queued**: stack messages sent while running above the Composer (`ink-secondary` text, "Queued", delete button); insert into the thread when their turn arrives.

## Web

```css
.dn-thread { display: flex; flex-direction: column; gap: var(--space-4); max-width: var(--content-max); }
/* A user message starts a new turn: turns are space-6 apart, blocks inside one turn space-4. */
.dn-thread > .dn-message-user:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-user {
  align-self: flex-end;
  max-width: 80%;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--surface-raised);
  color: var(--ink);
  font: var(--weight-regular) var(--message-font-size)/var(--type-body-line) var(--font-sans);
  overflow-wrap: anywhere; /* Wrap long URLs and paths without overflowing the bubble */
}
/* User message with attachments or actions: align group to the right */
.dn-message-user-group { display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-1); align-self: flex-end; max-width: 80%; }
.dn-thread > .dn-message-user-group:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-user-group > .dn-message-user { max-width: 100%; }
.dn-message-files { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--space-1); }
.dn-message-user-actions { display: flex; gap: var(--gap-tight); }
.dn-message-user-actions .dn-icon-button { width: var(--message-action-size); height: var(--message-action-size); color: var(--ink-tertiary); }
.dn-message-user-actions .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) and (pointer: fine) {
  .dn-message-user-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-message-user-group:hover .dn-message-user-actions, .dn-message-user-actions:focus-within { opacity: 1; }
}
/* Inline edit state matches Composer styling */
.dn-message-edit { display: grid; gap: var(--space-2); padding: var(--space-2) var(--space-2) var(--space-2) var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface-raised); }
.dn-thread > .dn-message-edit:not(:first-child) { margin-top: calc(var(--space-6) - var(--space-4)); }
.dn-message-edit textarea { min-height: calc(var(--type-body-line) * 2); max-height: calc(var(--type-body-line) * 8); padding: var(--space-1) 0 0; border: 0; outline: none; resize: none; field-sizing: content; background: transparent; color: var(--ink); font: var(--weight-regular) var(--message-font-size)/var(--type-body-line) var(--font-sans); }
.dn-message-edit-actions { display: flex; justify-content: flex-end; gap: var(--gap-stack); }
.dn-message-assistant { color: var(--ink); font: var(--type-body); overflow-wrap: anywhere; }
.dn-message-assistant p:not([class]) { margin: 0 0 var(--space-3); }
.dn-message-assistant p:not([class]):last-of-type { margin-bottom: 0; }
/* Prose the model wrote has no class; component parts inside the reply (sources, follow-ups, citations) keep their own styles */
.dn-message-assistant :is(ul, ol):not([class]) { margin: 0 0 var(--space-3); padding-left: 1.4em; }
.dn-message-assistant :is(ul, ol):not([class]) > li + li { margin-top: var(--space-1); }
.dn-message-assistant strong { font-weight: var(--weight-semibold); }
.dn-message-assistant code { padding: 1px 5px; border-radius: var(--radius-xs); background: var(--fill-selected); font: 0.9em/1 var(--font-mono); }
.dn-message-assistant a:not([class]) { color: var(--link); text-decoration: underline 1px color-mix(in srgb, var(--link) 40%, transparent); text-underline-offset: 3px; }
@media (hover: hover) { .dn-message-assistant a:not([class]):hover { text-decoration-color: var(--link); } }
.dn-message-actions { display: flex; align-items: center; gap: var(--gap-tight); margin: var(--space-2) 0 0 calc(var(--space-1) * -1); }
.dn-message-actions .dn-icon-button { width: var(--message-action-size); height: var(--message-action-size); color: var(--ink-tertiary); }
.dn-message-actions .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) and (pointer: fine) {
  .dn-message-actions { opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
  .dn-message-assistant:hover .dn-message-actions, .dn-message-actions:focus-within { opacity: 1; }
}
.dn-message-actions .dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-branch { display: inline-flex; align-items: center; gap: 2px; margin-right: var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-cite { position: relative; display: inline-grid; place-items: center; min-width: var(--cite-height); height: var(--cite-height); margin: 0 1px; padding: 0 3px; border-radius: var(--radius-xs); background: var(--link-soft); color: var(--link); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: proportional-nums; text-decoration: none; vertical-align: 0.1em; }
/* Keep visual badge small while expanding hit target to hit-min */
.dn-cite::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
@media (hover: hover) { .dn-cite:hover { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); } }
.dn-sources { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-1) var(--space-3); margin: var(--space-3) 0 0; padding: 0; list-style: none; color: var(--ink-secondary); font: var(--type-callout); }
.dn-sources > li { display: inline-flex; align-items: center; gap: var(--gap-inline); min-width: 0; }
.dn-sources .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-sources-label { color: var(--ink-tertiary); }
.dn-message-stopped { display: flex; align-items: center; gap: var(--space-2); margin: var(--space-2) 0 0; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-message-error { display: flex; align-items: center; gap: var(--space-2); margin: var(--space-3) 0 0; color: var(--ink); font: var(--type-callout); }
.dn-message-error > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--danger); }
.dn-jump { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: var(--gap-inline); min-width: var(--button-height-md); height: var(--button-height-md); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); color: var(--ink); box-shadow: var(--shadow-float); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); cursor: pointer; }
.dn-jump .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-jump[aria-label] { width: var(--button-height-md); padding: 0; }
```

```html
<div class="dn-thread">
  <div class="dn-message-user">Summarize this weekly report into three bullet points</div>
  <div class="dn-message-assistant">
    <p>Here are three key updates from this week:</p>
    <ul>
      <li><strong>Homepage redesign finalized.</strong> Hierarchy follows "Recent, Starred, All"; handoff to engineering by Wednesday.</li>
      <li><strong>Sync issue resolved.</strong> Duplicate saves after offline edits no longer occur.</li>
      <li><strong>Higher annual conversion.</strong> Annual plan conversion rose from 3.1% to 4.4%<a class="dn-cite" href="#" aria-label="Source 1">1</a>.</li>
    </ul>
    <p>I can reformat this using the <a href="#">weekly template</a> or export it as <code>weekly.md</code>.</p>
    <ul class="dn-sources" aria-label="Sources"><li class="dn-sources-label">Sources</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>1. subscription-weekly.xlsx</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>2. Pricing experiment notes (notion.so)</li></ul>
    <div class="dn-message-actions">
      <span class="dn-branch"><button class="dn-icon-button" type="button" aria-label="Previous version"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>2 / 3<button class="dn-icon-button" type="button" aria-label="Next version"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></span>
      <button class="dn-icon-button" type="button" aria-label="Copy"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="Regenerate"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="Helpful" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-thumbs-up"/></svg></button>
      <button class="dn-icon-button" type="button" aria-label="Not helpful" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-thumbs-down"/></svg></button>
    </div>
  </div>
  <div class="dn-message-user">Make the second point shorter</div>
  <div class="dn-message-assistant">
    <p><strong>Sync issue resolved.</strong> Offline edits no longer create duplicate saves.</p>
  </div>
</div>
```

Stopped, failed, and jump-to-bottom states:

```html
<div class="dn-thread">
  <div class="dn-message-assistant">
    <p>First-paint load time can be trimmed by splitting the image bundle and lazy-loading</p>
    <p class="dn-message-stopped">Stopped<button class="dn-button is-plain is-sm" type="button">Continue</button></p>
  </div>
  <div class="dn-message-assistant">
    <p>Organizing data for part two.</p>
    <div class="dn-message-error" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>Connection lost; partial reply kept.<button class="dn-button is-sm" type="button">Retry</button></div>
  </div>
  <div class="dn-row">
    <button class="dn-jump" type="button" aria-label="Jump to bottom"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button>
    <button class="dn-jump" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg>1 pending approval</button>
  </div>
</div>
```

## SwiftUI

```swift
// Thread: space4 within a turn; space6 before each new user turn
LazyVStack(alignment: .leading, spacing: Deernova.space4) {
    ForEach(blocks) { block in
        BlockView(block)
            .padding(.top, block.isUser && block.id != blocks.first?.id ? Deernova.space6 - Deernova.space4 : 0)
    }
}

// User message
Text(message.text)
    .font(.system(size: Deernova.messageFontSize))
    .padding(.vertical, Deernova.space3).padding(.horizontal, Deernova.space4)
    .background(.surfaceRaised, in: .rect(cornerRadius: Deernova.radiusLg))
    .frame(maxWidth: .infinity, alignment: .trailing)

// AI message: render with AttributedString(markdown:) or a Markdown view
Text(try AttributedString(markdown: message.text))
    .font(.deernovaBody)
    .lineSpacing(6)
    .textSelection(.enabled)
    .frame(maxWidth: Deernova.contentMax, alignment: .leading)
```

## Don'ts

- Put AI replies in bubbles or set them in serif type.
- Use avatars to tell speakers apart—alignment is enough.
- Color inline prose for emphasis; use bold instead.
- Snap the viewport down while the user scrolls up, or wipe partial replies and show error modals on failure.
- Overwrite old replies when regenerating without branching, or list sources at the end without inline citations.

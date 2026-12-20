# Suggestions & New Thread

AI-suggested next steps: **starter suggestions** on the new-thread home and **follow-up suggestions** after a reply.

**Provide**: greeting, 3–4 starter suggestions (icon + short phrase), up to 3 follow-ups per reply, and click behavior (fill vs. send).

## Sizes

<!-- tokens:suggestion -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |

| Token | Value | Usage |
| --- | --- | --- |
| `suggestion-max-width` | `260px` | Max width for starter suggestion buttons. |
<!-- /tokens -->

## New Thread Home

- Visually center in available space (2:3 top/bottom margin ratio; see [Layout & Alignment](../foundations/layout.md)), max width `content-max`.
- Stack top to bottom: greeting (`type-display`, one line; no marketing copy or illustrations), [Composer](composer.md) (stacked, min 2 rows), starter suggestions.
- Gaps: `space-6` below greeting, `space-4` below Composer.
- Keep recent threads in the sidebar, not centered on home.
- Fade starter suggestions out while typing; restore when cleared.

## Starter Suggestions

- Wrap in a centered row, max 4 items (plus an optional "Shuffle" plain button).
- Chip: `button-height-md`, `stroke-line` `line` border, `button-radius`, transparent fill, `icon-size-sm` icon + `callout` `ink-secondary` label, max width `suggestion-max-width` (ellipsis); hover `fill-hover` / `ink`.
- Start with a verb, ≤16 chars ("Summarize a doc", "Draft an email", "Explain this code"); adapt to recent work.
- **On click**: fill prompt into input with caret at end; send immediately only for unambiguous actions ("Summarize this page").

## Follow-up Suggestions

- Vertical stack below reply actions, max 3 items: `icon-size-sm` right arrow + `callout` `ink-secondary`, `button-height-md` min height, hover `fill-hover` / `ink`.
- Show only under the latest reply; clear when the user types or sends.
- Ground in the reply ("Cut to 100 words", "Expand point 2", "Make a table"); avoid vague prompts ("Tell me more").
- Clicking sends immediately.

## Web

Place starter chips in a `<button>` group with `aria-label="Suggestions"`; render follow-ups as a list.

```css
.dn-home { display: grid; grid-template-rows: 2fr auto 3fr; min-height: 100%; }
.dn-home-main { display: grid; grid-row: 2; justify-items: center; gap: var(--space-4); width: min(100%, var(--content-max)); margin-inline: auto; }
.dn-home-title { margin: 0 0 calc(var(--space-6) - var(--space-4)); color: var(--ink); font: var(--type-display); text-align: center; overflow-wrap: anywhere; }
.dn-home-main > .dn-composer { width: 100%; }
.dn-suggestions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-2); }
.dn-suggestion {
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  max-width: var(--suggestion-max-width);
  height: var(--button-height-md);
  padding: 0 var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-suggestion > span { overflow: hidden; text-overflow: ellipsis; }
.dn-suggestion .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-suggestion:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-suggestion:active { background: var(--fill-selected); color: var(--ink); }
.dn-followups { display: grid; justify-items: start; gap: 2px; margin: var(--space-3) 0 0 calc(var(--space-2) * -1); padding: 0; list-style: none; }
.dn-followup { display: inline-flex; align-items: flex-start; gap: var(--gap-inline); min-height: var(--button-height-md); padding: calc((var(--button-height-md) - var(--type-callout-line)) / 2) var(--space-2); text-align: start; overflow-wrap: anywhere; border: 0; border-radius: var(--button-radius); background: transparent; color: var(--ink-secondary); font: var(--type-callout); cursor: pointer; }
.dn-followup .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-top: calc((var(--type-callout-line) - var(--icon-size-sm)) / 2); color: var(--ink-tertiary); }
@media (hover: hover) { .dn-followup:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-followup:active { background: var(--fill-selected); color: var(--ink); }
```

```html
<div class="dn-home-main">
  <h2 class="dn-home-title">Good afternoon, Lin</h2>
  <div class="dn-composer is-stacked">
    <textarea rows="2" aria-label="Message" placeholder="Describe what you need, or drop files"></textarea>
    <div class="dn-composer-toolbar">
      <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <div class="dn-composer-end"><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
    </div>
  </div>
  <div class="dn-suggestions" role="group" aria-label="Suggestions">
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Summarize a doc</span></button>
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span>Draft an email</span></button>
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg><span>Explain this code</span></button>
  </div>
</div>
```

Follow-up suggestions after a reply:

```html
<div class="dn-message-assistant">
  <p>Annual conversion rose from 3.1% to 4.4%, driven by the first-month discount.</p>
  <ul class="dn-followups" aria-label="Follow-up suggestions">
    <li><button class="dn-followup" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-right"/></svg>Compare with last quarter</button></li>
    <li><button class="dn-followup" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-right"/></svg>Turn into a table</button></li>
  </ul>
</div>
```

## SwiftUI

Home: `VStack` with greeting (`.deernovaDisplay`), Composer, and `FlowLayout` or `ViewThatFits` suggestion buttons (`.buttonStyle(.bordered)` and `.buttonBorderShape(.capsule)` on touch). Follow-ups: `Button` with `Label(title, systemImage: "arrow.right")`, `.buttonStyle(.plain)`, `.foregroundStyle(.inkSecondary)`.

## Don'ts

- Crowd the home with feature tours, large illustrations, thread lists, or marketing slogans.
- Show more than 4 starter suggestions, keep them static, or auto-send prompts that need user input.
- Write vague follow-ups ("Tell me more") or leave them under older replies.
- Style suggestion buttons with colored fills or gradients.

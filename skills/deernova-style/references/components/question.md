# AI Question

When the AI pauses mid-task for a decision only the user can make (approach, scope, account), it renders a question card in the thread. Shares the [Approval](approval.md) card shell: approvals ask "whether", questions ask "how". After submission, the card collapses to a single summary line.

**Required**: one-sentence question ending with `?`, 2–4 options (short label + optional helper line), recommended option, single vs. multi-select, and max 4 questions per card.

## Sizes

<!-- tokens:question -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `question-option-height` | 36 | 48 | 40 | Minimum height per option in question cards (single-line height). |
<!-- /tokens -->

- **Card**: matches Approval (`surface-raised`, 1px `line` border, `card-radius`, `card-padding-y` / `card-padding-x`, no shadow, thread width).
- **Header**: `icon-size-md` question icon, wrappable `headline` question, and `caption` `ink-tertiary` status on the right ("Waiting for answer" for one question; "1 / 3" for multiple). Optional `callout` `ink-secondary` rationale below.
- **Options**: vertical stack (`space-2` below header, 2px gap). Min height `question-option-height`, `space-2` horizontal padding, `radius-sm`, full-row hit target (`fill-hover`, `fill-selected` when checked).
  - Left: [Choice](choice.md) radio/checkbox aligned to line 1.
  - Text: `body` `ink` label + optional `caption` `ink-tertiary` helper line; recommended option first with a default gray "Recommended" [Tag](tag.md).
  - Right: numeric shortcut hint (`1`, `2`, `3`…) in `caption` `ink-tertiary`, hidden on touch.
  - Final option is always "Other": checking reveals a `surface-raised` [Text Field](text-field.md) (no shadow) and focuses it.
- **Actions**: `space-3` below options. Left: plain "Skip". Right: secondary "Back" (from question 2+) and primary "Next" (or "Submit" on the last question).

## Interaction

- **Single-select**: clicking an option selects and advances (or submits on the last question). Choosing "Other" waits for input + Enter or primary button.
- **Multi-select**: toggles options; primary button advances or submits (disabled until ≥1 selected).
- **Multi-question**: show one question at a time with `duration-base` opacity transition and smooth height adaptation; "Back" edits prior answers; submit all together at the end.
- **Keyboard**: do not steal focus on mount. When focused inside, digits select options (disabled while typing in "Other"), arrow keys move, Enter confirms, Esc skips.
- **Direct reply**: users can also type directly in the [Composer](composer.md) (placeholder updates to "Or type your answer directly"), acting as "Other".
- **Skip & waiting**: skipping lets AI use its default and state "Skipped X; proceeding with Y." The running status row shows `waiting` icon + "Waiting for your answer".

## After Answering

- Collapses into a gray summary row matching [Step Row](step-row.md) `.dn-activity`: "Answered: Quick fix" (single), "Answered 3 questions" (expandable to review Q&A), or "Skipped".
- Summary uses `body` `ink-secondary` with a checkmark; expanded list uses `callout` `ink-tertiary` questions and `body` `ink` answers. Answers are read-only once collapsed; follow up in the Composer to change.

## Writing Questions

- Ask only what cannot be inferred from context, files, or settings; use standard defaults when obvious.
- Bundle related questions (max 4) into one card. Keep questions specific ("Quick fix now, or refactor the sync module?") and options 2–12 words, mutually exclusive, with outcome-focused helper copy. Never manually list "Other" or mark more than one option as recommended.

## Web

Use `role="group"` + `aria-labelledby` on the card, native `<input type="radio">` or `checkbox` inside `role="radiogroup"` / `role="group"`, `aria-live="polite"` on mount (without stealing focus), and `aria-keyshortcuts` on inputs. Pair with CSS from [Approval](approval.md), [Choice](choice.md), and [Tag](tag.md):

```css
.dn-question .dn-approval-title { overflow: visible; white-space: normal; }
.dn-question .dn-approval-head { align-items: flex-start; }
.dn-question .dn-approval-head > .dn-icon { margin-top: calc((var(--type-headline-line) - var(--icon-size-md)) / 2); }
.dn-question .dn-approval-status { margin-top: calc((var(--type-headline-line) - var(--type-caption-size)) / 2); font-variant-numeric: tabular-nums; }
.dn-question-options { display: grid; gap: 2px; min-width: 0; margin: var(--space-2) calc(var(--space-2) * -1) 0; }
.dn-question-option {
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  min-height: var(--question-option-height);
  padding: calc((var(--question-option-height) - var(--type-body-line)) / 2) var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--ink);
  font: var(--type-body);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-question-option:hover { background: var(--fill-hover); } }
.dn-question-option:has(> .dn-choice-box > input:checked) { background: var(--fill-selected); }
.dn-question-text { display: grid; flex: 1; gap: 2px; min-width: 0; }
.dn-question-label { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.dn-question-label > .dn-tag { font-weight: var(--weight-regular); }
.dn-question-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-question-key { flex: none; min-width: 1.5ch; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; text-align: center; }
@media (pointer: coarse) { .dn-question-key { display: none; } }
.dn-question-other { margin-top: var(--space-1); background: var(--surface-raised); }
.dn-question-option:not(:has(> .dn-choice-box > input:checked)) .dn-question-other { display: none; }
.dn-activity > summary .dn-approval-done > .dn-icon { transform: none; }
.dn-question-answers { display: grid; gap: var(--space-2); margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); }
.dn-question-answers dt { color: var(--ink-tertiary); font: var(--type-callout); }
.dn-question-answers dd { margin: 0; color: var(--ink); font: var(--type-body); }
```

Single-select question (1 of 3) with "Other" selected:

```html
<div class="dn-stack">
  <div class="dn-approval dn-question" role="group" aria-labelledby="q1">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-question"/></svg><h3 class="dn-approval-title" id="q1">Quick fix for this bug, or refactor the sync module?</h3><span class="dn-approval-status">1 / 3</span></div>
    <div class="dn-question-options" role="radiogroup" aria-labelledby="q1">
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="1"></span><span class="dn-question-text"><span class="dn-question-label">Quick fix<span class="dn-tag">Recommended</span></span><span class="dn-question-help">Touches 3 files; ready to ship today.</span></span><span class="dn-question-key" aria-hidden="true">1</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="2"></span><span class="dn-question-text"><span class="dn-question-label">Refactor sync module</span><span class="dn-question-help">Eliminates duplicate saves cleanly; ~2 days.</span></span><span class="dn-question-key" aria-hidden="true">2</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="radio" name="q1" aria-keyshortcuts="3" checked></span><span class="dn-question-text"><span class="dn-question-label">Other</span><input class="dn-input dn-question-other" type="text" aria-label="Other answer" placeholder="Type your answer" value="Quick fix now, refactor next week"></span><span class="dn-question-key" aria-hidden="true">3</span></label>
    </div>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">Skip</button>
      <button class="dn-button is-primary" type="button">Next</button>
    </div>
  </div>
</div>
```

Multi-select question (3 of 3) and collapsed answered state:

```html
<div class="dn-stack">
  <div class="dn-approval dn-question" role="group" aria-labelledby="q3">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-question"/></svg><h3 class="dn-approval-title" id="q3">Where should this fix be announced?</h3><span class="dn-approval-status">3 / 3</span></div>
    <p class="dn-approval-body">Select all that apply.</p>
    <div class="dn-question-options" role="group" aria-labelledby="q3">
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="1" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">Changelog</span></span><span class="dn-question-key" aria-hidden="true">1</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="2" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">Weekly report</span></span><span class="dn-question-key" aria-hidden="true">2</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="3"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">Team channel</span><span class="dn-question-help">Posts to #client and notifies on-call.</span></span><span class="dn-question-key" aria-hidden="true">3</span></label>
      <label class="dn-question-option"><span class="dn-choice-box"><input type="checkbox" aria-keyshortcuts="4"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-question-text"><span class="dn-question-label">Other</span><input class="dn-input dn-question-other" type="text" aria-label="Other answer" placeholder="Type your answer"></span><span class="dn-question-key" aria-hidden="true">4</span></label>
    </div>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">Skip</button>
      <button class="dn-button" type="button">Back</button>
      <button class="dn-button is-primary" type="button">Submit</button>
    </div>
  </div>
  <details class="dn-activity">
    <summary><span class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Answered 3 questions</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <dl class="dn-question-answers">
      <div><dt>Quick fix for this bug, or refactor the sync module?</dt><dd>Quick fix now, refactor next week</dd></div>
      <div><dt>Include an offline indicator?</dt><dd>Yes</dd></div>
      <div><dt>Where should this fix be announced?</dt><dd>Changelog, Weekly report</dd></div>
    </dl>
  </details>
</div>
```

In production, JavaScript manages step switching, numeric shortcuts, and "Other" autofocus; the collapsed row reuses `.dn-activity` from [Step Row](step-row.md).

## SwiftUI

Render a bordered `VStack` matching Approval. Map options via `ForEach` to `Button` rows (`HStack` with `largecircle.fill.circle`/`circle` or `checkmark.square.fill`/`square`, `VStack(alignment: .leading)` label/help, `.frame(minHeight: Deernova.questionOptionHeight)`, and `.background(.fillSelected, in: .rect(cornerRadius: Deernova.radiusSm))` when selected). Bind digits with `.keyboardShortcut(KeyEquivalent(Character("\(index + 1)")), modifiers: [])`, reveal and `@FocusState`-focus a `TextField` for "Other", and swap questions via index state with `.transition(.opacity)`.

## Don'ts

- Ask things the AI can look up, split one topic across cards, or put >4 questions on a card.
- Write vague prompts ("What do you want to do?"), overlapping options, or manually add "Other".
- Mark multiple options as recommended or place the recommended option in the middle.
- Show all questions at once or require an extra "Confirm" click on single-select.
- Steal focus when the card appears and interrupt typing in the Composer.
- Leave cards expanded after submission, delete them, or color-code options and recommendation tags.

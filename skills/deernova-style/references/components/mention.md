# Mentions & Commands

Typing a trigger inside [Composer](composer.md) opens a suggestion popover at the caret; selecting an item inserts an atomic inline chip. `@` targets files, folders, web pages, people, or sub-agents; `/` runs commands; `#` references notes, docs, or threads. All three share one popover and chip design.

**Provide**: per-trigger items (label, type icon, description, path or shortcut), inserted chip data, and empty-state copy.

## Sizes

<!-- tokens:mention -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `mention-height` | 20 | 24 | 22 | Inline mention chip height; fits within body line height without expanding lines. |
| `mention-padding-x` | 4 | 6 | 6 | Horizontal padding for mention chips. |
| `mention-radius` | 4 | 6 | 6 | Corner radius for mention chips. |

| Token | Value | Usage |
| --- | --- | --- |
| `suggest-width` | `360px` | Width of `@`, `/`, `#` suggestion popover; matches Composer width on narrow screens. |
<!-- /tokens -->

- **Popover**: matches [Menu](menu.md) (`surface-raised`, `line` border, `menu-radius`, `shadow-float`, `menu-padding`, item height `menu-item-height`), width `suggest-width` (matching Composer on narrow viewports).
- **Chip**: sits inline at `mention-height`, `mention-padding-x`, `mention-radius`; `link-soft` fill and `link` text (`fill-selected` + `ink` for `/` commands since they aren't references), leading `icon-size-sm` icon, baseline-aligned with body text.

## Triggers

| Trigger | Scope | Row contents |
| --- | --- | --- |
| `@` | Files, folders, pages, people, sub-agents | Type icon, name, secondary path/detail |
| `/` | Commands: summarize, translate, review, clear | Monospaced command, description, right shortcut |
| `#` | Notes, docs, past threads | Type icon, title, right updated time |

- Trigger only at line start or after whitespace (never mid-email `@` or URL `/`); `/` activates only at paragraph start.
- Ignore triggers during IME composition.
- Single-trigger apps may also pair a Composer "Add context" button that opens the same popover.

## Popover

- **Placement**: opens upward from the caret line (`menu-offset` gap, left-aligned to trigger), flipping below only if cramped above.
- **Keep focus in input**: typing filters live; ↑↓ wrap highlights (`fill-hover`), Enter/Tab inserts, Esc closes without clearing typed `@query` or stopping generation (see [Composer](composer.md#keyboard--ime)). Backspacing past the trigger closes the popover.
- **Filtering & states**: bold matched characters (`weight-semibold`), group under menu headings (`Recent`, `Current project`), show up to 8 rows before scrolling. Remote queries show `Searching` + `spinner`; zero results show `No matching files` (`ink-tertiary`) until deleted or dismissed.

## Chips

- Selecting replaces `@query` with an atomic chip plus a trailing space.
- Cursor cannot enter chips; one Backspace at the trailing edge selects the chip, a second deletes it.
- Hovering shows full path/title/name via [tooltip](tooltip.md). Missing targets render with `ink-tertiary` + strikethrough and warn before sending.
- `/` command chips lock to paragraph start in monospaced type (max one per prompt).
- Sent messages preserve the same chips (file chips open preview on click) and count referenced targets toward context usage.

## Web

Use `contenteditable` or a rich-text editor so chips stay atomic and serialize as structured data (not plain `@name` strings). Keep focus on the `role="combobox"` input and track the highlighted `role="option"` inside `role="listbox"` via `aria-activedescendant`.

```css
.dn-suggest {
  box-sizing: border-box;
  width: min(var(--suggest-width), 100%);
  max-height: calc(var(--menu-item-height) * 8 + var(--menu-padding) * 2);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--menu-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
}
.dn-suggest-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--menu-item-height);
  padding: 0 var(--menu-item-padding-x);
  border-radius: calc(var(--menu-radius) - var(--menu-padding));
  font: var(--weight-regular) var(--menu-font-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
}
.dn-suggest-item[aria-selected="true"] { background: var(--fill-hover); }
.dn-suggest-item > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-suggest-name { flex: none; max-width: 60%; overflow: hidden; text-overflow: ellipsis; }
.dn-suggest-name mark { background: none; color: inherit; font-weight: var(--weight-semibold); }
.dn-suggest-name.is-command { font-family: var(--font-mono); font-size: calc(var(--menu-font-size) - 1px); }
.dn-suggest-detail { flex: 1; min-width: 0; overflow: hidden; color: var(--ink-tertiary); text-overflow: ellipsis; }
.dn-suggest-meta { flex: none; margin-inline-start: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-suggest-heading { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: var(--space-2) var(--menu-item-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-suggest-empty { padding: 0 var(--menu-item-padding-x); color: var(--ink-tertiary); font: var(--weight-regular) var(--menu-font-size)/var(--menu-item-height) var(--font-sans); }
.dn-mention {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: var(--mention-height);
  padding: 0 var(--mention-padding-x);
  border-radius: var(--mention-radius);
  background: var(--link-soft);
  color: var(--link);
  font: inherit;
  line-height: 1;
  white-space: nowrap;
  vertical-align: baseline;
  user-select: all;
  max-width: 100%;
  overflow: hidden; /* prevent long filenames from overflowing Composer */
}
.dn-mention > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-mention > .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); color: inherit; }
.dn-mention.is-command { background: var(--fill-selected); color: var(--ink); font-family: var(--font-mono); font-size: 0.92em; }
.dn-mention.is-missing { color: var(--ink-tertiary); text-decoration: line-through; }
.dn-compose-text { flex: 1; min-width: 0; overflow-wrap: anywhere; padding: calc((var(--button-height-md) - var(--type-body-line)) / 2) var(--space-1); color: var(--ink); font: var(--type-body); outline: none; }
```

```html
<div class="dn-composer-stack">
  <div class="dn-suggest" role="listbox" id="suggest" aria-label="Files">
    <div class="dn-suggest-heading">Recent</div>
    <div class="dn-suggest-item" role="option" aria-selected="true" id="s1"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>week</mark>ly-draft.md</span><span class="dn-suggest-meta">docs/weekly</span></div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>week</mark>ly-sync.md</span><span class="dn-suggest-meta">notes</span></div>
    <div class="dn-suggest-heading">Current project</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-suggest-name"><mark>week</mark>ly-templates</span><span class="dn-suggest-meta">templates</span></div>
  </div>
  <div class="dn-composer">
    <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <div class="dn-compose-text" role="combobox" aria-expanded="true" aria-controls="suggest" aria-activedescendant="s1" aria-label="Message"><span class="dn-mention is-command">/summarize</span> compare <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span>requirements.md</span></span> and @week</div>
    <button class="dn-send" type="button" aria-label="Send"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
</div>
```

Specimen renders statically above Composer; live implementations anchor the popover to the caret.

## SwiftUI

Because `TextField` does not support inline atomic chips, either style ranges in `TextEditor` via `AttributedString` or place selected mentions as context chips in the Composer attachment row while keeping names in text. Present the suggestion list in `.popover` or above Composer using `List(selection:)`.

## Don'ts

- Trigger on `@` inside emails, `/` inside URLs, or during IME composition.
- Insert plain `@filename` strings that delete character-by-character or allow cursor placement inside a chip.
- Cover the input with the popover or steal focus from typing.
- Hide the popover silently when zero items match.
- Color-code chips by type; distinguish types via icons.

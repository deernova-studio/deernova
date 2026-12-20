# Text Field

Single-line text input paired with a label and short help text.

**Provide**: noun label, bound value, optional example placeholder (never repeating the label), help text, and validation error message.

## Sizes

<!-- tokens:text-field -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `field-height` | 32 | 44 | 40 | Height for single-line text fields and select inputs. |
| `field-padding-x` | 10 | 12 | 14 | Horizontal padding inside text fields. |
| `field-font-size` | 14 | 17 | 15 | Input text font size. At least 16 on touch to prevent browser auto-zoom. |
| `field-radius` | 6 | 8 | 8 | Text field corner radius. |
| `field-action-size` | 20 | 32 | 28 | Visual size of trailing icon actions inside fields (clear, reveal password), centered with equal edge insets; expand hit area to `hit-min`. |
<!-- /tokens -->

- Default: `surface-sunken` fill with a 1px (`stroke-line`) `line` border — never darker control lines like `line-control`.
- Focus: no fill, shadow, border, or focus-ring change; the blinking caret is the focus indicator for both pointer and keyboard.
- Error: `danger-soft` fill (kept on focus) and `danger` help text explaining how to fix it; never rely on a red border alone.
- Label above in `callout` medium `ink-secondary` (`space-2` gap); help below in `caption` regular `ink-tertiary` (`space-1` gap, closer to the field).
- Read-only (`readonly`): transparent fill, 1px `line` border, `ink` selectable text, often paired with a copy action.
- Disabled: `opacity-disabled` across the whole field, with the reason in the help text.
- Touch input font stays ≥16px (`field-font-size`) to prevent iOS auto-zoom.
- Select controls match `field-height`, fill, and border; avoid native `<select>` (see [Menu & Select](menu.md)).

For grouping, validation timing, and submission, see [Form](form.md).

## Placeholders

- Give a concrete example or format (`name@example.com`, `2026-11-08`, `Search notes`); never repeat the label or write "Enter...".
- Keep to one short phrase without a period; truncate with ellipsis on overflow.
- Color `ink-tertiary` (≥4.5:1 on `surface-sunken`) with identical font size, weight, and baseline as entered text so typing causes zero shift.
- Placeholders disappear on input; put required formats, length limits, or required hints in the label or help text.
- Unlabeled search fields must state their scope in the placeholder (`Search all notes`) and set `aria-label`.

## Internal Layout

Fixed left-to-right order (omit unused slots):

| Slot | Content | Spec |
| --- | --- | --- |
| Leading icon | Search, link, or calendar icon | `icon-size-md`, `ink-tertiary`, non-interactive |
| Prefix | Fixed text (`https://`, `$`) | `field-font-size`, `ink-tertiary` |
| Input | Value or placeholder | `field-font-size`, `ink` |
| Suffix | Unit (`px`, `days`, `%`) | `field-font-size`, `ink-tertiary` |
| Action buttons | Clear, reveal password, copy | `field-action-size` icon buttons, max 2 |
| Shortcut hint | `⌘K` when search field is empty | `caption`, `ink-tertiary`, hidden once typing |

- Outer horizontal padding is `field-padding-x`; internal gaps are `gap-inline`. With trailing action buttons, match end padding to the button's vertical inset.
- Reserve the clear button's slot (`visibility: hidden` when empty) so toggling it never shifts input text width.
- Make the whole field wrapper focus the input on click.
- Error and disabled states apply to the entire wrapper (icons and affixes included).

## Alignment

- **Vertical**: center contents inside `field-height` with `line-height: 1.2` (not vertical padding); matching font sizes align affixes and text on one baseline.
- **Horizontal**: left-align text; right-align numbers, currency, and percentages with `tabular-nums` and trailing unit suffixes; fixed-length codes may center with `tabular-nums`.
- **External**: align left edges of all inputs within a form; match height (`field-height`) and centerlines when pairing with an inline button.
- **Textarea**: match single-line first-line baseline (`padding-top = (field-height - line-height) / 2`), `line-height: 1.5`, min 3 rows, auto-grow up to 8 rows before scrolling, vertical resize only. Place character counts on the right of the help row (`caption`, `ink-tertiary`, shifting to `warning` near limit and `danger` over).
- **Width**: fill the form column by default (up to `form-max`); narrow only for short fixed values (ZIP codes, quantities), never narrower than the placeholder.
- **Inline setting fields** (`is-inline`): render like neighboring row values (right-aligned `ink-secondary`, transparent border/fill), showing `fill-hover` on hover (`max(hit-min, row-height - space-2 * 2)` tall, `space-1` horizontal padding) and editing in place with no border box.

## Browser Defaults

Override inconsistent native chrome uniformly:

| Control | Handling |
| --- | --- |
| Search (`type="search"`) native `✕` | Hide; use our own clear button |
| Number (`type="number"`) spin buttons | Hide; use `inputmode` and explicit stepper buttons |
| Date/time picker icon | Keep native trigger; dim to match leading icons |
| Browser autofill tint | Override back to `surface-sunken` fill and `ink` text |
| Overflowing value | `text-overflow: ellipsis` when unfocused |

## Web

```css
.dn-field { display: grid; gap: var(--space-2); min-width: 0; }
.dn-field > :is(.dn-field-help, .dn-field-foot) { margin-top: calc(var(--space-1) - var(--space-2)); }
.dn-field-label { color: var(--ink-secondary); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
.dn-input {
  box-sizing: border-box;
  width: 100%;
  height: var(--field-height);
  padding: 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink);
  font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans);
  text-overflow: ellipsis;
}
.dn-input::placeholder { color: var(--ink-tertiary); }
/* Focus keeps the same surface; the blinking caret is the cue. */
.dn-input:focus { outline: none; }
.dn-input[aria-invalid="true"] { background: var(--danger-soft); }
.dn-input:disabled { opacity: var(--opacity-disabled); }
/* Read-only: drop the sunken fill, keep the 1px line. */
.dn-input[readonly], .dn-input-group:has(> input[readonly]) { background: transparent; }
/* Normalize browser chrome: hide search cancel and number spinners, dim date icon, override autofill. */
:is(.dn-input, .dn-input-group > input)::-webkit-search-cancel-button, :is(.dn-input, .dn-input-group > input)::-webkit-search-decoration { appearance: none; }
:is(.dn-input, .dn-input-group > input)[type="number"] { appearance: textfield; }
:is(.dn-input, .dn-input-group > input)::-webkit-inner-spin-button, :is(.dn-input, .dn-input-group > input)::-webkit-outer-spin-button { appearance: none; margin: 0; }
:is(.dn-input, .dn-input-group > input)::-webkit-calendar-picker-indicator { opacity: 0.5; cursor: pointer; }
:is(.dn-input, .dn-input-group > input):autofill { box-shadow: inset 0 0 0 100vmax var(--surface-sunken); -webkit-text-fill-color: var(--ink); caret-color: var(--ink); }
/* Edited in place inside a setting row: reads like the other rows' values; the hover fill is hit-min tall, inside the row,
   and padded by space-1, so the text stays on the values' line. Focus changes nothing, the caret is the cue. */
.dn-input.is-inline { width: auto; min-width: 4em; max-width: 60%; height: max(var(--hit-min), calc(var(--row-height) - var(--space-2) * 2)); padding-inline: var(--space-1); margin-inline: auto calc(-1 * var(--space-1)); border-color: transparent; background: transparent; color: var(--ink-secondary); text-align: end; field-sizing: content; }
@media (hover: hover) { .dn-input.is-inline:hover { background: var(--fill-hover); } }
.dn-field-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-field-help.is-error { color: var(--danger); }
.dn-field-foot { display: flex; gap: var(--space-3); }
.dn-field-foot > .dn-field-help:first-child { flex: 1; min-width: 0; }
.dn-field-count { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-input-group {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--gap-inline);
  width: 100%;
  height: var(--field-height);
  padding: 0 var(--field-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--field-radius);
  background: var(--surface-sunken);
  color: var(--ink-tertiary);
  cursor: text;
}
.dn-input-group:has(.dn-input-action) { padding-inline-end: calc((var(--field-height) - var(--field-action-size)) / 2); }
.dn-input-group > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans); text-overflow: ellipsis; }
.dn-input-group > input::placeholder { color: var(--ink-tertiary); }
.dn-input-group > input:focus { outline: none; box-shadow: none; }
.dn-input-group > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-input-affix { flex: none; font: var(--weight-regular) var(--field-font-size)/1.2 var(--font-sans); white-space: nowrap; }
.dn-input-kbd { flex: none; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-input-group > input:not(:placeholder-shown) ~ .dn-input-kbd { display: none; }
.dn-input-action {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--field-action-size);
  height: var(--field-action-size);
  padding: 0;
  border: 0;
  border-radius: calc(var(--field-radius) - (var(--field-height) - var(--field-action-size)) / 4);
  background: transparent;
  color: var(--ink-tertiary);
  cursor: pointer;
}
.dn-input-action::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-input-action .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-input-action:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-input-action:active { background: var(--fill-selected); color: var(--ink); }
.dn-input-group > input:placeholder-shown ~ .dn-input-action.is-clear { visibility: hidden; }
.dn-input-group:has(> input[aria-invalid="true"]) { background: var(--danger-soft); }
.dn-input-group:has(> input:disabled) { opacity: var(--opacity-disabled); cursor: default; }
.dn-input-group > input.is-number, .dn-input.is-number { text-align: end; font-variant-numeric: tabular-nums; }
textarea.dn-input {
  height: auto;
  min-height: calc(var(--field-font-size) * 1.5 * 3 + var(--field-height) - var(--field-font-size) * 1.5);
  max-height: calc(var(--field-font-size) * 1.5 * 8 + var(--field-height) - var(--field-font-size) * 1.5);
  padding: calc((var(--field-height) - var(--field-font-size) * 1.5) / 2 - var(--stroke-line)) var(--field-padding-x); /* subtract border so first line matches single-line inputs */
  line-height: 1.5;
  resize: vertical;
  field-sizing: content;
}
```

```html
<div class="dn-row is-top">
  <div class="dn-field">
    <label class="dn-field-label" for="email">Email</label>
    <input class="dn-input" id="email" type="email" placeholder="name@example.com" aria-describedby="email-help">
    <p class="dn-field-help" id="email-help">Used for login verification codes.</p>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="name">Display name</label>
    <input class="dn-input" id="name" value="L" aria-invalid="true" aria-describedby="name-help">
    <p class="dn-field-help is-error" id="name-help">Name must be at least 2 characters.</p>
  </div>
</div>
```

Internal slots (leading icon, affixes, clear button, shortcut hint) plus textarea with character count:

```html
<div class="dn-form">
  <div class="dn-input-group">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
    <input type="search" aria-label="Search all notes" placeholder="Search all notes">
    <span class="dn-input-kbd" aria-hidden="true">⌘K</span>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="site">Website</label>
    <div class="dn-input-group">
      <span class="dn-input-affix">https://</span>
      <input id="site" value="deernova.app/notes">
      <button class="dn-input-action is-clear" type="button" aria-label="Clear"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    </div>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="budget">Budget</label>
    <div class="dn-input-group">
      <span class="dn-input-affix">$</span>
      <input id="budget" class="is-number" inputmode="decimal" value="1,280.00">
      <span class="dn-input-affix">/ mo</span>
    </div>
  </div>
  <div class="dn-field">
    <label class="dn-field-label" for="bio">Bio</label>
    <textarea class="dn-input" id="bio" placeholder="One line about you" aria-describedby="bio-help bio-count"></textarea>
    <div class="dn-field-foot">
      <p class="dn-field-help" id="bio-help">Shown on shared pages.</p>
      <span class="dn-field-count" id="bio-count">0 / 120</span>
    </div>
  </div>
</div>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: Deernova.space1) {
    Text("Email").font(.deernovaCallout.weight(.medium)).foregroundStyle(.inkSecondary)
    TextField("name@example.com", text: $email)
        .textFieldStyle(.roundedBorder)          // Mac; on iOS use a custom style matching the spec above
        .textContentType(.emailAddress)
        .keyboardType(.emailAddress)             // iOS
    Text(error ?? "Used for login verification codes.")
        .font(.caption)
        .foregroundStyle(error == nil ? .inkTertiary : .danger)
}
```

In iOS settings forms, place `TextField` directly inside `Form` so it inherits native grouped styling (see [Grouped List](list.md)).

## Don'ts

- Replace labels with placeholders, hide required constraints inside placeholders, or write "Enter...".
- Inflate field height with vertical padding, shift text width when the clear button toggles, or left-align numbers.
- Show errors with only a red border and no message.
- Vary input widths inconsistently in one form (fill the column unless the value is inherently short).
- Make read-only inputs look editable.
- Add focus fills, shadows, outlines, or focus rings.
- Cram multi-line input into a single-line field (use `textarea`, `TextField(axis: .vertical)`, or [Composer](composer.md)).

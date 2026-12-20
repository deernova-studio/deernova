# List & Settings

Two list styles: **grouped lists** (`dn-list`) for settings, details, and forms floating on `canvas`; **flat lists** (`dn-rows`) for inbox, task, notification, and feed rows directly on the content surface (see [Flat List](#flat-list)).

**Provide**: sections with optional headers/footers, and rows with title plus optional icon, trailing value, control, or chevron.

## Sizes

<!-- tokens:list -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `row-icon-size` | 20 | 28 | 24 | Size of the leading icon badge in list rows. |
| `switch-width` | 36 | 51 | 44 | Switch width. |
| `switch-height` | 20 | 31 | 24 | Switch height; knob diameter = height − 4. |
<!-- /tokens -->

Row height/padding inherit `row-height` and `row-padding-x` from [Sidebar](sidebar.md); section radius uses `card-radius` from [Card](card.md).

- **Grouped surface**: `canvas` backdrop, `surface-raised` groups, `gap-group` between sections.
- **Rows**: min height `row-height`, `type-body` `ink` title; trailing value in `ink-secondary` (`tabular-nums`, truncated at max 60% width); chevron in `ink-tertiary`.
- **Leading badge**: `row-icon-size` square, `accent-soft` fill, `ink` icon, `radius-sm`—monochrome across the entire list.
- **Dividers**: `stroke-line` `line`, inset to the text start.
- **Headers & footers**: `footnote` size; headers `ink-secondary`, footers `ink-tertiary` explaining consequences.
- **Switch**: monochrome `accent` track with `on-accent` knob when on (high contrast in both themes; native apps use system switch with `success` track).
- **Navigation rows**: whole row is an `<a>` with `fill-hover` / `fill-selected` (hiding adjacent dividers) and no underline. Switch/radio rows use `<label>` with no hover fill.
- **Setting rows**: title + detail on left ([`dn-item-text`](../foundations/layout.md)), control in `dn-list-control` on right (max 300px, `space-2` vertical breathing room). Inline selects show a borderless right-aligned value + chevron until hovered/opened.
- **Inline text values**: name, email, or URL uses an `is-inline` [text field](text-field.md) rather than a boxed input; switch to [Form](form.md) when boxed inputs are required.
- **Full-row actions** (Sign out, Delete account): `button.dn-list-row.is-action` (add `is-danger` for destructive), grouped last with consequences in the footer.
- **Special rows**:
  - Pick one (`role="option"`): checkmark at the trailing edge.
  - Radio (`role="radiogroup"`): circle aligned with the first text line.
  - Reset: an overridden inherited default shows `dn-list-reset` after the name.
  - Sub-rows: indent to the parent row's text edge.
  - Disabled: whole row at `opacity-disabled`, with the reason in the detail line.
  - Empty section: one `dn-list-empty` line, no illustration or buttons; while loading, use a [skeleton](skeleton.md).

## Flat List

Used for multi-item clickable feeds, tasks, recent edits, and notifications (`dn-rows`) directly on the surface with hairline dividers.

- **Anatomy**: optional leading slot (checkbox, status/file icon, `is-lg` avatar, or `dn-mark`—see [Avatar & Mark](avatar.md)), title (1 line) + up to 2 detail lines (`ink-secondary`), `nowrap` trailing meta (short date/amount), and trailing hover actions.
- **Whole-row hit target**: title link covers the row via `::before`; checkboxes and trailing buttons layer above (`z-index: 1`).
- **States**: `fill-hover` (`row-radius`, hides adjacent dividers) on hover, `fill-selected` on active or `aria-current="true"`. Checked tasks dim title/detail to `ink-tertiary` in place without strikethrough.
- **Alignment**: checkboxes, status icons (`icon-size-md`, or `spinner` when active), and meta align with the title's first line; avatars, marks, and buttons center vertically.
- **Trailing actions**: max 1–2, revealed on hover/focus (always visible on touch) without shifting meta width.
- **Groups**: `footnote` `ink-tertiary` label with bottom hairline (no top margin on first group); empty groups keep the header with a `dn-rows-empty` line.

## Web

See [Choice Controls](choice.md) for switch vs. checkbox vs. radio selection. Always use native `<input type="checkbox" role="switch">` for switches.

```css
.dn-list-section { display: grid; gap: var(--space-2); }
.dn-list-section + .dn-list-section { margin-top: var(--gap-group); }
.dn-list-header, .dn-list-footer { margin: 0; padding: 0 var(--row-padding-x); font: var(--weight-regular) var(--type-footnote-size)/var(--type-footnote-line) var(--font-sans); }
.dn-list-header { color: var(--ink-secondary); }
.dn-list-footer { color: var(--ink-tertiary); }
.dn-list { margin: 0; padding: 0; overflow: hidden; list-style: none; border-radius: var(--card-radius); background: var(--surface-raised); }
.dn-list-row {
  --separator-inset: var(--row-padding-x);
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  box-sizing: border-box;
  width: 100%;
  min-height: var(--row-height);
  margin: 0;
  padding: 0 var(--row-padding-x);
  border: 0;
  background: transparent;
  color: var(--ink);
  font: var(--type-body);
  text-align: start;
  text-decoration: none;
}
.dn-list-row.has-icon { --separator-inset: calc(var(--row-padding-x) + var(--row-icon-size) + var(--space-3)); }
/* Top hairline divider starting at text edge; supports li or nested a/button/label */
.dn-list > * + .dn-list-row::before, .dn-list > * + * > .dn-list-row::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: var(--separator-inset);
  border-top: var(--stroke-line) var(--line-style-divider) var(--line);
}
/* Interactive rows: a for navigation, button for action; hide adjacent dividers on hover/active */
:is(a, button, label).dn-list-row, .dn-list-row.is-option { cursor: pointer; }
:is(a, button).dn-list-row, .dn-list-row.is-option { transition: background-color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) {
  :is(a, button).dn-list-row:hover, .dn-list-row.is-option:hover { background: var(--fill-hover); }
  :is(a, button).dn-list-row:hover::before, .dn-list-row.is-option:hover::before,
  .dn-list > :has(> :is(a, button).dn-list-row:hover) + * > .dn-list-row::before, .dn-list > .dn-list-row.is-option:hover + .dn-list-row::before { border-top-color: transparent; }
}
:is(a, button).dn-list-row:active, .dn-list-row.is-option:active { background: var(--fill-selected); }
:is(a, button).dn-list-row:active::before, .dn-list > :has(> :is(a, button).dn-list-row:active) + * > .dn-list-row::before { border-top-color: transparent; }
/* Full-row action (Sign out, Delete account): left-aligned, grouped last */
.dn-list-row.is-action.is-danger { color: var(--danger); }
.dn-list-icon { display: grid; place-items: center; flex: none; width: var(--row-icon-size); height: var(--row-icon-size); border-radius: var(--radius-sm); background: var(--accent-soft); color: var(--ink); }
.dn-list-icon .dn-icon { width: calc(var(--row-icon-size) * 0.6); height: calc(var(--row-icon-size) * 0.6); }
/* Trailing value: truncated at 60% max width to protect label space */
.dn-list-value { flex: 0 1 auto; min-width: 0; max-width: 60%; margin-left: auto; overflow: hidden; color: var(--ink-secondary); font-variant-numeric: tabular-nums; text-overflow: ellipsis; white-space: nowrap; }
.dn-list-row .dn-chevron { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-left: auto; color: var(--ink-tertiary); }
.dn-list-value + .dn-chevron { margin-left: 0; }
.dn-list-row:has(> .dn-item-text > .dn-item-detail) { padding-block: var(--space-2); }
.dn-list-row > .dn-item-text { flex: 1; min-width: 9em; }
.dn-list-row > :is(.dn-avatar, .dn-mark) { flex: none; }
.dn-list-row.has-lead { --separator-inset: calc(var(--row-padding-x) + var(--button-height-md) + var(--space-3)); }
.dn-list-row.is-sub { --separator-inset: calc(var(--row-padding-x) + var(--button-height-md) + var(--space-3)); padding-left: var(--separator-inset); }
/* Radio circle: center on single-line, align to first line when detail exists */
.dn-list-row:has(> .dn-item-text > .dn-item-detail) > .dn-choice-box { align-self: flex-start; margin-top: calc((var(--type-body-line) - var(--check-size)) / 2); }
/* Checkable option rows: preserve trailing checkmark column across all rows */
.dn-list-check { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-left: auto; color: var(--ink); visibility: hidden; }
.dn-list-row[aria-selected="true"] > .dn-list-check { visibility: visible; }
.dn-list-row.is-disabled { cursor: default; }
.dn-list-row.is-disabled > * { opacity: var(--opacity-disabled); }
/* Trailing control: hug width up to 300px with space-2 vertical clearance */
.dn-list-control { display: flex; flex: 0 1 auto; align-items: center; justify-content: flex-end; gap: var(--space-2); min-width: 0; max-width: 300px; margin-left: auto; padding-block: var(--space-2); }
.dn-list-control > :is(.dn-select, .dn-segmented) { min-width: 0; }
/* Inline select matches is-inline field: borderless right-aligned value + chevron until hovered */
.dn-list-control > .dn-select { margin-inline-end: calc(-1 * var(--space-1)); }
.dn-list-control > .dn-select > button { height: max(var(--hit-min), calc(var(--row-height) - var(--space-2) * 2)); padding-inline: var(--space-1) calc(var(--space-1) + var(--icon-size-sm) + var(--space-1)); border-color: transparent; background: transparent; color: var(--ink-secondary); font: var(--type-body); text-align: end; }
.dn-list-control > .dn-select > .dn-select-chevron { right: var(--space-1); }
.dn-list-control:has(> .dn-select) { padding-block: 0; } /* borderless, no extra vertical padding needed */
@media (hover: hover) { .dn-list-control > .dn-select > button:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-list-control > .dn-select > button[aria-expanded="true"] { background: var(--fill-selected); color: var(--ink); }
.dn-list-control > :is(.dn-switch, .dn-button, .dn-icon-button) { flex: none; margin-left: 0; }
.dn-list-reset { width: var(--button-height-sm); height: var(--button-height-sm); margin-block: calc(-1 * var(--space-1)); color: var(--ink-tertiary); vertical-align: middle; }
.dn-list-reset .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* Empty section: single ink-tertiary line, no illustration */
.dn-list-empty { display: flex; align-items: center; min-height: var(--row-height); padding: var(--space-2) var(--row-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }

.dn-switch {
  position: relative;
  flex: none;
  width: var(--switch-width);
  height: var(--switch-height);
  margin: 0 0 0 auto;
  border-radius: var(--radius-full);
  background: var(--fill-selected);
  appearance: none;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-standard);
}
.dn-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--switch-height) - 4px);
  height: calc(var(--switch-height) - 4px);
  border-radius: var(--radius-full);
  background: var(--knob);
  box-shadow: var(--shadow-control);
  transition: transform var(--duration-base) var(--ease-standard);
}
/* 20px switch expands hit target to hit-min via ::before */
.dn-switch::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-switch:checked { background: var(--accent); }
.dn-switch:checked::after { background: var(--on-accent); }
.dn-switch:checked::after { transform: translateX(calc(var(--switch-width) - var(--switch-height))); }
```

```html
<section class="dn-list-section">
  <h3 class="dn-list-header">Sync</h3>
  <ul class="dn-list">
    <li><a class="dn-list-row has-icon" href="#"><span class="dn-list-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></span>Profile<span class="dn-list-value">Alex Lin</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
    <li><label class="dn-list-row has-icon"><span class="dn-list-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-cloud"/></svg></span>iCloud Sync<input class="dn-switch" type="checkbox" role="switch" checked></label></li>
  </ul>
  <p class="dn-list-footer">When disabled, new notes stay on this device only.</p>
</section>
```

Settings rows (inline field, reset button, inline select, action button, radio group, and bottom actions):

```html
<section class="dn-list-section">
  <h3 class="dn-list-header">Model</h3>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Endpoint</span><span class="dn-item-detail">Provider Base URL</span></span><input class="dn-input is-inline" value="https://api.deepseek.com/v1" aria-label="Endpoint"></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Reasoning effort<button class="dn-icon-button dn-list-reset" type="button" aria-label="Reset to default"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg></button></span><span class="dn-item-detail">Overridden, default is "Low"</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-list-1-options" aria-label="Reasoning effort">Medium</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-list-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Low</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Medium</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">High</span></div></div></span></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Connection</span><span class="dn-item-detail is-success">Connected, 2m ago</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">Test connection</button></span></li>
  </ul>
</section>
<section class="dn-list-section">
  <h3 class="dn-list-header">Default Permissions</h3>
  <div class="dn-list" role="radiogroup" aria-label="Default Permissions">
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="list-level"></span><span class="dn-item-text"><span class="dn-item-title">Always ask</span><span class="dn-item-detail">Confirm before creating, editing, or sending</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="list-level" checked></span><span class="dn-item-text"><span class="dn-item-title">Ask before external actions</span><span class="dn-item-detail">Confirm before sending, paying, or deleting</span></span></label>
  </div>
</section>
<section class="dn-list-section">
  <ul class="dn-list">
    <li><button class="dn-list-row is-action" type="button">Sign out</button></li>
    <li><button class="dn-list-row is-action is-danger" type="button">Delete account…</button></li>
  </ul>
</section>
```

### Flat List

```css
.dn-rows { margin: 0; padding: 0; list-style: none; }
.dn-rows-group { margin: var(--space-5) 0 0; padding: 0 var(--row-padding-x) var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-rows-group:first-child { margin-top: 0; }
.dn-rows-item { position: relative; display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-2) var(--row-padding-x); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink); text-decoration: none; }
/* Hover, active, and selected rows hide adjacent dividers and round corners */
@media (hover: hover) {
  .dn-rows-item:has(> a.dn-rows-text):hover { border-bottom-color: transparent; border-radius: var(--row-radius); background: var(--fill-hover); }
  .dn-rows-item:has(+ .dn-rows-item:hover > a.dn-rows-text) { border-bottom-color: transparent; }
}
.dn-rows-item:has(> a.dn-rows-text:active), .dn-rows-item:has(> [aria-current="true"]) { border-bottom-color: transparent; border-radius: var(--row-radius); background: var(--fill-selected); }
.dn-rows-item:has(+ .dn-rows-item > [aria-current="true"]) { border-bottom-color: transparent; }
.dn-rows-text { display: grid; flex: 1; min-width: 0; color: inherit; text-decoration: none; }
/* Stretch link hit area across the entire row */
a.dn-rows-text::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
/* Interactive controls inside the row sit above the stretched link */
.dn-rows-item > :is(.dn-choice-box, .dn-button, .dn-icon-button, .dn-list-control) { position: relative; z-index: 1; }
.dn-rows-title { overflow: hidden; font: var(--type-body); text-overflow: ellipsis; white-space: nowrap; }
.dn-rows-detail { display: -webkit-box; overflow: hidden; color: var(--ink-secondary); font: var(--type-footnote); overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-rows-item:has(> .dn-choice-box > input:checked) :is(.dn-rows-title, .dn-rows-detail) { color: var(--ink-tertiary); }
.dn-rows-item > :is(.dn-avatar, .dn-mark, .dn-button) { align-self: center; }
.dn-rows-item > :is(.dn-icon, dn-loader) { --loader-size: var(--icon-size-md); flex: none; width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-rows-item > .dn-button { flex: none; }
.dn-rows-meta { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-callout-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-rows-actions { flex: none; margin-block: calc((var(--type-body-line) - var(--button-height-md)) / 2); opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-rows-item:is(:hover, :focus-within) .dn-rows-actions, .dn-rows-actions[aria-expanded="true"] { opacity: 1; }
@media (hover: none) { .dn-rows-actions { opacity: 1; } }
.dn-rows-empty { padding: var(--space-2) var(--row-padding-x); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-callout-size)/var(--type-body-line) var(--font-sans); }
```

```html
<ul class="dn-rows">
  <li class="dn-rows-group">This week</li>
  <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Draft settings interaction spec"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Draft settings interaction spec</span><span class="dn-rows-detail">Settings redesign</span></a><span class="dn-rows-meta">Fri</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
  <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Write weekly update" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Write weekly update</span><span class="dn-rows-detail">Routine</span></a><span class="dn-rows-meta">Mon</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
  <li class="dn-rows-group">Mentions</li>
  <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">M</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Maya mentioned you in "Release checklist"</span><span class="dn-rows-detail">Should rollout start at 5%? @Alex please confirm.</span></a><span class="dn-rows-meta">09:15</span></li>
  <li class="dn-rows-group">In progress</li>
  <li class="dn-rows-empty">No active tasks</li>
</ul>
```

## SwiftUI

```swift
Form {
    Section("Account") {
        NavigationLink { ProfileView() } label: {
            LabeledContent { Text("Alex Lin") } label: { Label("Profile", systemImage: "person") }
        }
    }
    Section {
        Toggle(isOn: $iCloudSync) { Label("iCloud Sync", systemImage: "icloud") }
            .tint(.success)
    } header: {
        Text("Sync")
    } footer: {
        Text("When disabled, new notes stay on this device only.")
    }
}
.scrollContentBackground(.hidden)
.background(.canvas)
.tint(.brandAccent)
```

On macOS settings, use `Form` with `.formStyle(.grouped)`.

## Don'ts

- Color-code icons differently on every row.
- Write multi-sentence paragraphs inside section footers.
- Place primary buttons inside list rows (keep primary actions at the bottom of the page).
- Fill the right half of rows with wide inputs/selects or mix right-aligned values with boxed controls in one section.
- Underline navigation row text or let hover fills overlap dividers.
- Make only the title clickable in flat lists, or wrap trailing checkboxes/meta inside the row link.
- Keep flat-list hover actions permanently visible on pointer devices or let them shift trailing meta.

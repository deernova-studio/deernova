# Selection Controls

Checkboxes, radios, switches, and sliders for fixed choices or continuous ranges.

**Inputs**: concise option labels (no "Whether"), current value, disabled reasons; sliders also need range, step, unit.

## Choosing a Control

| Case | Use |
| --- | --- |
| Instant setting (notifications, dark mode) | Switch ([grouped lists](list.md)) |
| Form-submitted toggle (terms, remember me) | Checkbox |
| Multi-select | Checkbox group |
| 2–5 visible single-select options | Radio group ([segmented](segmented.md) for 2–4 short items) |
| 6+ single-select options | [Select menu](menu.md) |
| Continuous range | Slider + value readout (+ input if exact) |

## Sizes

<!-- tokens:choice -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `check-size` | 16 | 22 | 18 | Side length for checkboxes and radio buttons. |
| `slider-thumb-size` | 16 | 24 | 20 | Slider thumb diameter. |

| Token | Value | Usage |
| --- | --- | --- |
| `slider-track-height` | `4px` | Slider track height. |
<!-- /tokens -->

- **Checkbox**: `check-size` square (`radius-xs`), unchecked `stroke-control` `line-control` (3:1+) on `surface-raised`, checked `accent` + `on-accent` check, indeterminate `accent` + bar.
- **Radio**: `check-size` circle; checked `accent` with inner `surface-raised` dot.
- **Switch**: see [grouped lists](list.md) (Web: `ink`/`on-accent` on, `fill-selected` off; native: `success` track).
- **Slider**: `slider-track-height` (`radius-full`, `accent` / `fill-selected`), `slider-thumb-size` `surface-raised` thumb (`shadow-control`), trailing tabular `callout` value.

## Layout & States

- Left control, right label (`space-2`, aligned to first line, [layout](../foundations/layout.md#vertical-alignment)), clickable row (`min-height: hit-min`). Trailing switches sit at row end.
- Stack vertically (`space-2`) under `callout` `weight-medium` `ink-secondary` legend; `.is-row` (`space-6` gap) for 2–3 short options; `caption` `ink-tertiary` helper text under label.
- **Hover**: border shifts to `ink-secondary`; checked dims to `opacity-solid-hover`. No visual focus ring ([states](../foundations/states.md)).
- **Keyboard**: Tab to selected radio, arrows cycle/select; Space toggles checkbox. **Disabled**: `opacity-disabled` row with reason. **Error**: single `danger` message below group.

## Web

Style native inputs with `appearance: none`, `<fieldset>` + `<legend>` for radio groups, and JS `indeterminate`.

```css
.dn-choice { display: flex; align-items: flex-start; gap: var(--space-2); min-height: var(--hit-min); color: var(--ink); font: var(--type-body); cursor: pointer; }
.dn-choice-box { position: relative; display: grid; place-items: center; flex: none; width: var(--check-size); height: var(--check-size); margin-top: calc((var(--type-body-line) - var(--check-size)) / 2); }
.dn-choice-box > input {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  margin: 0;
  border: var(--stroke-control) solid var(--line-control);
  border-radius: var(--radius-xs);
  background: var(--surface-raised);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), border-color var(--duration-instant) var(--ease-standard);
}
/* Expand hit area to hit-min for standalone checkboxes (flat lists, table columns) */
.dn-choice-box > input::before { content: ""; position: absolute; inset: 50% auto auto 50%; width: max(100%, var(--hit-min)); height: max(100%, var(--hit-min)); transform: translate(-50%, -50%); }
.dn-choice-box > input[type="radio"] { border-radius: var(--radius-full); }
/* Only checkboxes support indeterminate visuals; empty radio groups also match :indeterminate */
.dn-choice-box > input:is(:checked, [type="checkbox"]:indeterminate) { border-color: var(--accent); background: var(--accent); }
.dn-choice-box > input[type="radio"]:checked { box-shadow: inset 0 0 0 calc(var(--check-size) / 4) var(--surface-raised); }
.dn-choice-box > .dn-icon { position: absolute; width: calc(var(--check-size) - 4px); height: calc(var(--check-size) - 4px); color: var(--on-accent); stroke-width: 2.4; opacity: 0; pointer-events: none; }
.dn-choice-box > input:checked + .dn-icon.is-check, .dn-choice-box > input:indeterminate + .dn-icon.is-check + .dn-icon.is-mixed { opacity: 1; }
.dn-choice-box > input:indeterminate + .dn-icon.is-check { opacity: 0; }
@media (hover: hover) {
  .dn-choice:hover .dn-choice-box > input:not(:checked, [type="checkbox"]:indeterminate) { border-color: var(--ink-secondary); }
  .dn-choice:hover .dn-choice-box > input:is(:checked, [type="checkbox"]:indeterminate) { opacity: var(--opacity-solid-hover); }
}
.dn-choice:has(input:disabled) { opacity: var(--opacity-disabled); cursor: default; }
.dn-choice-text { display: grid; gap: 2px; min-width: 0; }
.dn-choice-help { color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-choice-group { display: grid; gap: var(--space-2); margin: 0; padding: 0; border: 0; min-width: 0; }
.dn-choice-group > legend { margin-bottom: var(--space-1); padding: 0; color: var(--ink-secondary); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
/* Horizontal row for 2–3 short options; help and errors stay on their own full row below */
.dn-choice-group.is-row { display: flex; flex-wrap: wrap; column-gap: var(--space-6); row-gap: var(--space-2); }
.dn-choice-group.is-row > :is(.dn-field-help, .dn-choice-help) { flex-basis: 100%; }
.dn-slider-row { display: flex; align-items: center; gap: var(--space-3); min-height: var(--hit-min); }
.dn-slider-value { flex: none; min-width: 4ch; color: var(--ink); font: var(--type-callout); font-variant-numeric: tabular-nums; text-align: end; }
.dn-slider {
  --value: 50%;
  flex: 1;
  min-width: 0;
  height: max(var(--slider-thumb-size), var(--hit-min)); /* Keep draggable hit height >= hit-min */
  margin: 0;
  appearance: none;
  background: transparent;
  cursor: pointer;
}
.dn-slider::-webkit-slider-runnable-track { height: var(--slider-track-height); border-radius: var(--radius-full); background: linear-gradient(to right, var(--accent) var(--value), var(--fill-selected) var(--value)); }
.dn-slider::-moz-range-track { height: var(--slider-track-height); border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-slider::-moz-range-progress { height: var(--slider-track-height); border-radius: var(--radius-full); background: var(--accent); }
.dn-slider::-webkit-slider-thumb { appearance: none; width: var(--slider-thumb-size); height: var(--slider-thumb-size); margin-top: calc((var(--slider-track-height) - var(--slider-thumb-size)) / 2); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control), 0 0 0 var(--stroke-line) var(--line); }
.dn-slider::-moz-range-thumb { width: var(--slider-thumb-size); height: var(--slider-thumb-size); border: 0; border-radius: var(--radius-full); background: var(--surface-raised); box-shadow: var(--shadow-control), 0 0 0 var(--stroke-line) var(--line); }
.dn-slider-row:has(> .dn-slider:disabled) { opacity: var(--opacity-disabled); }
.dn-slider:disabled { cursor: default; }
```

```html
<div class="dn-row is-top">
  <fieldset class="dn-choice-group">
    <legend>Notify me</legend>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Task completes</span><span class="dn-choice-help">Send a notification when a background task finishes.</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Approval needed</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" disabled><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg><svg class="dn-icon is-mixed" aria-hidden="true"><use href="#dn-minus"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Daily digest</span><span class="dn-choice-help">Available on Pro.</span></span></label>
  </fieldset>
  <fieldset class="dn-choice-group">
    <legend>Reply length</legend>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length"></span><span class="dn-choice-text"><span class="dn-choice-label">Concise</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length" checked></span><span class="dn-choice-text"><span class="dn-choice-label">Balanced</span></span></label>
    <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="length"></span><span class="dn-choice-text"><span class="dn-choice-label">Detailed</span></span></label>
  </fieldset>
  <div class="dn-field">
    <label class="dn-field-label" for="temp">Creativity</label>
    <div class="dn-slider-row"><input class="dn-slider" id="temp" type="range" min="0" max="100" value="50" aria-describedby="temp-value"><output class="dn-slider-value" id="temp-value" for="temp">0.5</output></div>
  </div>
</div>
```

Set `--value` (`percent + '%'`) via JS on input for WebKit fill.

## SwiftUI

Native controls with `.tint(.brandAccent)`: `Toggle` (`.checkbox` Mac, switch iOS), `Picker` (`.radioGroup` Mac, `.inline` iOS forms), `Slider` + `Text(value, format:)`.

## Don'ts

- Mix switch vs. checkbox roles, or omit default radio selection (add "None" if optional).
- Limit clicks to the box, misalign from line 1, hide slider values, or use sliders for exact numbers.
- Color-code selections (except native switch `success` tracks).

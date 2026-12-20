# Form

Organizes [text fields](text-field.md), [choices](choice.md), and [select menus](menu.md) into structured sections with clear labeling, validation, and submission flow.

**Provide**: fields and sections, labels and helper text, required flags, validation rules and messages, submit/cancel actions, and post-submit behavior.

## Sizes

<!-- tokens:form -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |

| Token | Value | Usage |
| --- | --- | --- |
| `form-label-width` | `160px` | Label column width in horizontal-label forms. |
<!-- /tokens -->

## Layout

- Single column up to `form-max`, centered or leading-aligned in the content area. Never place unrelated fields side by side; pair only natural couples (city/state, start/end dates) at equal height, collapsing below 360px container width.
- **Top labels (default)**: `callout`, `weight-medium`, `ink-secondary`; helper text below in `caption`, `ink-tertiary`. Only document non-obvious format rules or consequences (see [Writing](../foundations/writing.md)).
- **Horizontal labels (`is-aside`)**: wide settings only. Label column is `form-label-width`, trailing-aligned `space-4` from control, aligned with the control's first line; falls back to top labels below 440px container width.
- Section titles use `headline` with optional `callout`, `ink-secondary` description; long settings forms may pin actions to the bottom with a 1px `line` top border.
- Actions sit at the bottom (`gap-group` below last field): primary trailing, cancel to its left; on full-page touch forms add `is-stack` (full-width, primary on top).

| Relationship | Spacing (Desktop) |
| --- | --- |
| Label → control | `space-2` (8) |
| Control → helper or error | `space-1` (4) |
| Section title → description | `space-1` (4) |
| Section title/description → first field | `space-3` (12) |
| Field → field | `gap-field` (16) |
| Section → section; error banner → content | `gap-field` × 2 (32) |
| Last field → actions | `gap-group` (24) |

## Required & Optional

- Mark the minority: if most fields are required, append ` (optional)` in `ink-tertiary` to optional labels; otherwise mark ` (required)`. Never rely on red asterisks alone.
- Add `required` and `aria-required="true"` to required inputs.

## Validation

- **Timing**: validate on blur, never on the first keystroke; clear an error the moment the input becomes valid. Validate all fields on submit.
- **Error display**: fill field with `danger-soft` and replace helper text with actionable `danger` copy ("Password needs 3 more characters", never "Invalid format").
- **Submit failure**: display a top [banner](banner.md) ("2 fields need attention") linking to offending fields, and move focus to the first invalid field.
- Render server-side field errors under the matching field using the same rules.

## Submit

- Label primary action with a specific verb ("Create project", "Save changes"), never "Submit" or "OK".
- **Submitting**: set `aria-busy="true"` on the primary button with a centered `spinner` while preserving button width ([Button](button.md)); keep form fields readable while blocking duplicate submits.
- **Success**: show a "Saved" [toast](banner.md) when staying on the page; navigate immediately without a toast when advancing.
- Disable "Save changes" until dirty; prompt "Discard changes?" before navigating away with unsaved edits.

## Web

```css
.dn-form { container-type: inline-size; display: grid; gap: var(--gap-field); width: min(100%, var(--form-max)); }
.dn-form-section { display: grid; gap: var(--gap-field); margin: 0; padding: 0; border: 0; min-width: 0; }
/* 2x field gap between sections and after error banner; gap-group before actions */
.dn-form > .dn-form-section + .dn-form-section, .dn-form > .dn-banner + * { margin-top: var(--gap-field); }
.dn-form > .dn-form-actions { margin-top: calc(var(--gap-group) - var(--gap-field)); }
.dn-form-section > legend, .dn-form-title { margin: 0 0 var(--space-3); padding: 0; color: var(--ink); font: var(--type-headline); }
.dn-form-desc { margin: calc(var(--space-1) - var(--space-3)) 0 calc(var(--space-3) - var(--gap-field)); color: var(--ink-secondary); font: var(--type-callout); }
.dn-form-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3); }
.dn-optional { color: var(--ink-tertiary); font-weight: var(--weight-regular); }
.dn-form-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: var(--gap-stack); }
.dn-form-actions.is-stack { flex-direction: column-reverse; align-items: stretch; }
.dn-form.is-aside .dn-field { grid-template-columns: var(--form-label-width) minmax(0, 1fr); column-gap: var(--space-4); align-items: start; }
/* Align label to the control's first line (for textareas and checkbox groups too) */
.dn-form.is-aside .dn-field-label { padding-top: calc((var(--field-height) - var(--type-callout-line)) / 2); text-align: end; }
.dn-form.is-aside :is(.dn-field-help, .dn-field-foot) { grid-column: 2; }
@container (max-width: 360px) {
  .dn-form-pair { grid-template-columns: minmax(0, 1fr); }
}
/* 160px label + >=240px control: collapse to top labels below 440px */
@container (max-width: 440px) {
  .dn-form.is-aside .dn-field { grid-template-columns: minmax(0, 1fr); }
  .dn-form.is-aside .dn-field-label { padding-top: 0; text-align: start; }
  .dn-form.is-aside :is(.dn-field-help, .dn-field-foot) { grid-column: auto; }
}
```

```html
<form class="dn-form" novalidate>
  <div class="dn-banner" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><div class="dn-banner-text"><p class="dn-banner-title">1 field needs attention</p><p class="dn-banner-body">Project name</p></div></div>
  <fieldset class="dn-form-section">
    <legend>New project</legend>
    <div class="dn-field">
      <label class="dn-field-label" for="pname">Project name</label>
      <input class="dn-input" id="pname" value="d" aria-invalid="true" aria-describedby="pname-help" required>
      <p class="dn-field-help is-error" id="pname-help">Name must be at least 2 characters (1 more needed).</p>
    </div>
    <div class="dn-field">
      <label class="dn-field-label" for="pdesc">Description<span class="dn-optional"> (optional)</span></label>
      <input class="dn-input" id="pdesc" placeholder="One line describing what this project does">
    </div>
    <div class="dn-form-pair">
      <div class="dn-field"><label class="dn-field-label" for="pstart">Start date</label><input class="dn-input" id="pstart" value="2026-11-10"></div>
      <div class="dn-field"><label class="dn-field-label" for="pend">End date</label><input class="dn-input" id="pend" value="2026-12-20"></div>
    </div>
  </fieldset>
  <div class="dn-form-actions">
    <button class="dn-button" type="button">Cancel</button>
    <button class="dn-button is-primary" type="submit">Create project</button>
  </div>
</form>
```

## SwiftUI

Use `Form` + `Section` for native grouping and spacing; on macOS, apply `.formStyle(.grouped)` for horizontal settings labels. Place validation errors below the field in `Text` with `.foregroundStyle(.danger)`, and put actions in `.toolbar` (`confirmationAction` / `cancellationAction`).

## Don'ts

- Build multi-column forms or pair unrelated fields side by side.
- Trigger validation errors on the first keystroke, write "Invalid format", or highlight only a border/asterisk.
- Disable every input during submission, let button widths jump, or stay silent on success when remaining on page.
- Crowd section headings into the first field label or space sections the same as fields.
- Label buttons "Submit" or "OK", or place the primary button on the left.

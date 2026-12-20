# Task List

Outlined plan and progress card for AI or batch tasks. Update it in place inside the thread rather than posting a new card per step.

**Provide**: verb-led task items and each item's status (`pending` / `running` / `done` / `failed`).

## Sizes

<!-- tokens:task-list -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `task-row-height` | 28 | 44 | 32 | Row height in task lists. |
| `task-glyph-size` | 16 | 20 | 18 | Diameter of the leading status glyph. |
<!-- /tokens -->

- Card: no background fill, 1px `line` border, `card-radius`, padding `space-3` vertical and `card-padding-x` horizontal.
- Row height `task-row-height`, text `type-body` in `ink`, `space-2` gap; wrapped labels keep the glyph aligned to the first line.
- Status glyph fits a `task-glyph-size` square with uniform ring geometry (`17.5/24` diameter, `1.75/24` stroke, matching the icon set):
  - Pending: dashed `ink-tertiary` circle.
  - Running: `spinner` loader in `brand`, one active item at a time. (Reserve wave loaders for the thread status row.)
  - Done: `success` check circle; label shifts to `ink-secondary` with no strikethrough.
  - Failed: `danger` cross circle plus a short failure note.
- Over 8 items: show the active item with its neighbors and collapse the rest ("5 more").

## Web

Use `role="list"` and set `aria-current="step"` on the active item.

```css
.dn-task-list {
  display: grid;
  margin: 0;
  padding: var(--space-3) var(--card-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  list-style: none;
}
/* Align glyph to the first line on wrap while keeping single-line rows at task-row-height */
.dn-task { display: flex; align-items: flex-start; gap: var(--space-2); padding-block: calc((var(--task-row-height) - var(--type-body-line)) / 2); color: var(--ink); font: var(--type-body); overflow-wrap: anywhere; }
.dn-task-glyph, .dn-task > dn-loader { flex: none; width: var(--task-glyph-size); height: var(--task-glyph-size); margin-top: calc((var(--type-body-line) - var(--task-glyph-size)) / 2); }
span.dn-task-glyph { display: grid; place-items: center; }
span.dn-task-glyph::before { content: ""; box-sizing: border-box; width: calc(var(--task-glyph-size) * 17.5 / 24); height: calc(var(--task-glyph-size) * 17.5 / 24); border: calc(var(--task-glyph-size) * 1.75 / 24) var(--line-style-dropzone) var(--ink-tertiary); border-radius: var(--radius-full); }
.dn-task > dn-loader { --loader-size: var(--task-glyph-size); color: var(--brand); }
.dn-task.is-done { color: var(--ink-secondary); }
.dn-task.is-done .dn-task-glyph { color: var(--success); }
.dn-task.is-done .dn-task-glyph, .dn-task.is-failed .dn-task-glyph { fill: none; stroke: currentColor; stroke-width: var(--icon-stroke); stroke-linecap: var(--line-cap); stroke-linejoin: var(--line-join); }
.dn-task.is-failed .dn-task-glyph { color: var(--danger); }
.dn-task-note { margin-inline-start: auto; padding-inline-start: var(--space-2); color: var(--ink-tertiary); font: var(--type-callout); }
```

```html
<ul class="dn-task-list" aria-label="Tasks">
  <li class="dn-task is-done"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-success"/></svg>Read existing specs and tokens</li>
  <li class="dn-task" aria-current="step"><dn-loader name="spinner"></dn-loader>Update tokens by density</li>
  <li class="dn-task"><span class="dn-task-glyph" aria-hidden="true"></span>Refresh component docs and examples</li>
  <li class="dn-task is-failed"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-error"/></svg>Build Tailwind theme<span class="dn-task-note">npm unreachable</span></li>
</ul>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: 0) {
    ForEach(tasks) { task in
        HStack(spacing: Deernova.space2) {
            TaskGlyph(task.status)            // dashed circle / ProgressView / checkmark.circle / xmark.circle
                .frame(width: Deernova.taskGlyphSize, height: Deernova.taskGlyphSize)
            Text(task.title)
                .foregroundStyle(task.status == .done ? .inkSecondary : .ink)
        }
        .font(.deernovaBody)
        .frame(minHeight: Deernova.taskRowHeight, alignment: .leading)
    }
}
.padding(.vertical, Deernova.space3)
.padding(.horizontal, Deernova.cardPaddingX)
.frame(maxWidth: .infinity, alignment: .leading)
.overlay(RoundedRectangle(cornerRadius: Deernova.cardRadius).strokeBorder(.line, lineWidth: Deernova.strokeLine))
```

## Don'ts

- Post a new task list on every progress update instead of updating in place.
- Differentiate pending and done with colored text, or strike through completed items.
- Mark multiple items as running at the same time.

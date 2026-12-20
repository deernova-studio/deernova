# Buttons

Buttons trigger actions. Max one primary button (`accent`: black on light, white on dark) per view.

**Inputs**: verb-led label, optional icon, action, loading/disabled states.

## Variants

- **Primary** `is-primary`: `accent` fill, `on-accent` text (max one per view).
- **Secondary** (default): `fill-selected` fill, borderless, shadowless, `ink` text.
- **Plain** `is-plain`: transparent, `ink-secondary` text, `fill-hover` on hover (toolbars, cards).
- **Danger** `is-danger`: `danger-soft` + `danger`. Solid `is-primary is-danger` (`danger` + `on-accent`, SwiftUI `role: .destructive`) only in final [destructive sheets](sheet.md).
- **Icon** `dn-icon-button`: borderless `ink-secondary` icon, required `aria-label` + [tooltip](tooltip.md).

## Sizes

<!-- tokens:button -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `button-height-sm` | 28 | 30 | 32 | Visual height for small buttons: inline actions in list rows and card corners. |
| `button-height-md` | 32 | 36 | 36 | Height for default buttons, icon buttons, send buttons, and step rows. |
| `button-height-lg` | 36 | 46 | 44 | Large button: empty states, onboarding; full-width primary page CTA on touch. |
| `button-padding-x-sm` | 8 | 12 | 14 | Horizontal padding for small buttons. Vertical padding is always 0. |
| `button-padding-x-md` | 12 | 16 | 18 | Horizontal padding for default buttons. |
| `button-padding-x-lg` | 16 | 20 | 24 | Horizontal padding for large buttons. |
| `button-font-size-sm` | 12 | 13 | 13 | Font size for small buttons. |
| `button-font-size-md` | 14 | 15 | 14 | Font size for default buttons. |
| `button-font-size-lg` | 14 | 16 | 15 | Font size for large buttons. |
| `button-font-weight` | 500 | 600 | 500 | Button font weight. |
| `button-radius` | 6 | Pill | Pill | Corner radius for default and large buttons: `radius-sm` on desktop, pill on touch and website. |
| `button-radius-sm` | 4 | Pill | Pill | Corner radius for small buttons. |
<!-- /tokens -->

- **Geometry**: zero vertical padding, `line-height: 1`, `min-width: 2 × height`, icon buttons trim `space-1 / 2` horizontal padding, and `::before` expands hit targets to `hit-min` (24 desktop, 44 touch) without scaling visuals.
- **By context**: `is-sm` in list rows/card corners (pair with `dn-icon-button.is-sm`); default (`button-height-md`) in cards/toolbars/topbars (match `field-height` beside inputs); `is-lg` (+ `is-block` on touch CTA) in empty states/onboarding; native or [glass controls](glass-controls.md) in system bars.

See `assets/screens/iphone-button-sizes-light.png` for touch proportions.

## States

- **Hover/Active**: secondary layers `fill-hover` / deepens; plain uses `fill-hover` / `fill-selected`; primary uses `opacity-solid-hover`. No focus rings ([states](../foundations/states.md)).
- **Disabled**: `opacity-disabled` in place, non-interactive.
- **Loading**: `aria-busy="true"` + `<dn-loader name="spinner">` centered in matching text color (`visibility: hidden` keeps width and screen-reader label).
- **Toggled**: `aria-pressed="true"` (`fill-selected`, `ink` icon, no hover change).

## Button Rows

Use `dn-actions` or `dn-icon-group` (`space-4` below content unless overridden; see [composition](../foundations/composition.md#button-rows)):

| Class | Usage |
| --- | --- |
| `dn-actions` | Wrapping row (`gap-stack`) |
| `dn-actions is-end` | Right-aligned (modals, forms) |
| `dn-actions is-center` | Centered (empty states) |
| `dn-actions is-stack` | Touch full-width stack, primary on top (DOM puts Cancel first) |
| `is-apart` on child | Pushes Delete/Discard to opposite edge |
| `dn-icon-group` | Toolbar/message icons (`gap-tight`: 2px desktop, 8px touch) |

Match row heights, allow one primary button, and move >3 actions into "More".

## Web

```css
.dn-button {
  position: relative;
  isolation: isolate; /* Paint ::after fill behind text and above page */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-inline);
  height: var(--button-height-md);
  padding: 0 var(--button-padding-x-md); /* Zero vertical padding: height comes from height token */
  border: 0;
  border-radius: var(--button-radius);
  background: none;
  color: var(--ink);
  font: calc(var(--button-font-weight) + var(--weight-shift)) var(--button-font-size-md)/1 var(--font-sans); /* Line-height 1; dark theme shifts weight -40 */
  min-width: calc(var(--button-height-md) * 2); /* Keep short labels proportioned */
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: color var(--duration-instant) var(--ease-standard), opacity var(--duration-instant) var(--ease-standard);
}
.dn-button:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-md) - var(--space-1) / 2); } /* Trim icon-side visual gap */
.dn-button:disabled, .dn-icon-button:disabled { opacity: var(--opacity-disabled); cursor: default; pointer-events: none; }

.dn-button.is-primary { color: var(--on-accent); }
.dn-button.is-primary::after { background-color: var(--accent); }
@media (hover: hover) { .dn-button.is-primary:hover:not(:disabled) { opacity: var(--opacity-solid-hover); } }
.dn-button.is-primary:active:not(:disabled) { opacity: var(--opacity-solid-hover); }
.dn-button.is-plain { color: var(--ink-secondary); }
.dn-button.is-plain::after { background-color: transparent; }
@media (hover: hover) { .dn-button.is-plain:hover:not(:disabled) { color: var(--ink); } }
.dn-button.is-plain:active:not(:disabled) { color: var(--ink); }
.dn-button.is-danger { color: var(--danger); }
.dn-button.is-danger::after { background-color: var(--danger-soft); }
.dn-button.is-primary.is-danger { color: var(--on-accent); }
.dn-button.is-primary.is-danger::after { background-color: var(--danger); }

.dn-button.is-sm { height: var(--button-height-sm); min-width: calc(var(--button-height-sm) * 2); padding: 0 var(--button-padding-x-sm); border-radius: var(--button-radius-sm); font-size: var(--button-font-size-sm); }
.dn-button.is-sm:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-sm) - var(--space-1) / 2); }
.dn-button.is-lg { height: var(--button-height-lg); min-width: calc(var(--button-height-lg) * 2); padding: 0 var(--button-padding-x-lg); font-size: var(--button-font-size-lg); }
.dn-button.is-lg:has(> .dn-icon) { padding-inline: calc(var(--button-padding-x-lg) - var(--space-1) / 2); }
.dn-button.is-block { width: 100%; }
.dn-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }

/* Loading: preserve button width while centering spinner in current text color */
.dn-button[aria-busy="true"] { pointer-events: none; }
.dn-button[aria-busy="true"]:disabled { opacity: 1; }
.dn-button[aria-busy="true"] > :not(dn-loader) { visibility: hidden; }
.dn-button[aria-busy="true"] > dn-loader { position: absolute; inset: 0; width: var(--icon-size-sm); height: var(--icon-size-sm); margin: auto; color: inherit; }
.dn-button[aria-busy="true"] { -webkit-text-fill-color: transparent; }
.dn-button[aria-busy="true"] > dn-loader { -webkit-text-fill-color: initial; }

.dn-icon-button {
  position: relative;
  isolation: isolate;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--button-height-md);
  height: var(--button-height-md);
  padding: 0;
  border: 0;
  border-radius: var(--button-radius);
  background: none;
  color: var(--ink-secondary);
  cursor: pointer;
  transition: color var(--duration-instant) var(--ease-standard);
}
/* Beside a small button in a table cell or card corner, so the pair shares one height */
.dn-icon-button.is-sm { width: var(--button-height-sm); height: var(--button-height-sm); }
@media (hover: hover) { .dn-icon-button:hover { color: var(--ink); } }
.dn-icon-button:active { color: var(--ink); }
.dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-icon-button[aria-pressed="true"]::after { background-color: var(--fill-selected); }
@media (hover: hover) { .dn-icon-button[aria-pressed="true"]:hover::after { background-color: var(--fill-selected); } }

/* Action rows and icon groups */
.dn-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); }
.dn-actions.is-end { justify-content: flex-end; }
.dn-actions.is-center { justify-content: center; }
.dn-actions > .is-apart { margin-inline-end: auto; }
.dn-actions.is-stack { flex-direction: column-reverse; align-items: stretch; }
.dn-icon-group { display: flex; align-items: center; gap: var(--gap-tight); }

/* Fill layer on ::after: scales on press while text and icons stay still */
.dn-button::after, .dn-icon-button::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background-color: var(--fill-selected);
  transition: background-color var(--duration-instant) var(--ease-standard), transform var(--duration-release) var(--ease-release);
}
.dn-icon-button::after { background-color: transparent; }
@media (hover: hover) {
  .dn-button:hover:not(:disabled)::after { background-image: linear-gradient(var(--fill-hover), var(--fill-hover)); }
  .dn-button.is-primary:hover::after, .dn-button.is-primary.is-danger:hover::after { background-image: none; }
  .dn-button.is-plain:hover:not(:disabled)::after, .dn-icon-button:hover::after { background-color: var(--fill-hover); background-image: none; }
}
.dn-button:active:not(:disabled)::after { background-image: linear-gradient(var(--fill-selected), var(--fill-selected)); }
.dn-button.is-primary:active::after { background-image: none; }
.dn-button.is-plain:active:not(:disabled)::after, .dn-icon-button:active::after { background-color: var(--fill-selected); background-image: none; }
@media (prefers-reduced-motion: no-preference) {
  :is(.dn-button, .dn-icon-button):active:not(:disabled)::after {
    transform: scale(var(--press-scale));
    transition: background-color var(--duration-instant) var(--ease-standard), transform var(--duration-press) var(--ease-standard);
  }
}

/* Hit area expanded to hit-min via ::before without enlarging the visible control */
.dn-button::before, .dn-icon-button::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--hit-min));
  height: max(100%, var(--hit-min));
  transform: translate(-50%, -50%);
}
```

```html
<div class="dn-stack">
<div class="dn-actions">
  <button class="dn-button is-primary" type="button">Save</button>
  <button class="dn-button" type="button">Cancel</button>
  <button class="dn-button is-plain" type="button">Skip</button>
  <button class="dn-button is-danger" type="button">Delete</button>
  <button class="dn-button is-primary" type="button" disabled>Save</button>
  <button class="dn-icon-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
</div>
<div class="dn-actions">
  <button class="dn-button is-sm" type="button">Get</button>
  <button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New Note</button>
  <button class="dn-button is-primary is-lg" type="button">Create Account</button>
</div>
</div>
```

## SwiftUI

macOS uses `.controlSize(.regular)` (24pt); iOS pads hit targets after `.buttonStyle`:

```swift
Button("Save") { save() }
    .buttonStyle(.borderedProminent)       // Primary; tinted by .tint(.brandAccent)
Button("Cancel", role: .cancel) { dismiss() }
    .buttonStyle(.bordered)
Button("Delete", role: .destructive) { delete() }

// iOS default button: 36pt visible, 44pt hit area
Button("Continue") { next() }
    .font(.subheadline.weight(.semibold))
    .buttonStyle(.borderedProminent)
    .buttonBorderShape(.capsule)
    .controlSize(.regular)
    .padding(.vertical, (Deernova.hitMin - Deernova.buttonHeightMd) / 2)
    .contentShape(.rect)

// iOS full-width bottom CTA
Button { start() } label: {
    Text("Create Account").font(.callout.weight(.semibold))
        .frame(maxWidth: .infinity, minHeight: Deernova.buttonHeightLg)
}
.buttonStyle(.borderedProminent)
.buttonBorderShape(.capsule)

// Loading: preserve width
Button { save() } label: {
    ZStack { Text("Save").opacity(isSaving ? 0 : 1); if isSaving { ProgressView() } }
}
```

Use `.glassProminent` / `.glass` on glass ([glass controls](glass-controls.md)); apply `DeernovaPressStyle` only to custom `ButtonStyle` controls:

```swift
struct DeernovaPressStyle: ButtonStyle {
    var fill: Color = .clear              // .fillSelected for secondary, .clear for icon button
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    func makeBody(configuration: Configuration) -> some View {
        let pressed = configuration.isPressed && !reduceMotion
        configuration.label
            .background {
                RoundedRectangle(cornerRadius: Deernova.buttonRadius)
                    .fill(configuration.isPressed ? Color.fillSelected : fill)
                    .scaleEffect(pressed ? Deernova.pressScale : 1)
                    .animation(pressed ? .easeOut(duration: Deernova.durationPress)
                                       : .spring(duration: Deernova.durationRelease, bounce: 0.3),
                               value: pressed)
            }
    }
}
```

## Don'ts

- Size height with vertical padding, inherit line height, or enlarge visuals to 44px.
- Border/shadow secondary buttons, place two primary buttons, or use vague labels ("OK").
- Put marketing pills in apps, hardcode row gaps instead of `dn-actions`/`dn-icon-group`, or swap loading labels.

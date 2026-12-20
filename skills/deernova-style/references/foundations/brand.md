# Integrating a Brand

Deernova is the skeleton; the target brand enters only fixed slots. Surfaces, inks, 1px lines, sizing, and components never change.

## Two Brands

- **Deernova:** Moose, stipple art, lowercase serif `deernova.` with vermilion period; "Acme", "Mountain Studio", `example.com` are placeholders. Replace all—never reuse the moose.
- **Target brand:** Logo, color, mascot, and name go only in the slots below—never swap the whole UI to legacy radii, fonts, colored sidebars, or full-bleed art.

## Non-Negotiable

Unless explicitly overridden ([single-place exception](../../SKILL.md#scope)):

- Page layout & section order (`deernova-page`).
- Primary button: ink (or `accent` under option 2), one per screen.
- Text colors (`ink`, `ink-secondary`, `ink-tertiary`) and sans-serif font.
- Solid app surfaces (`canvas`, `surface`)—no brand fills, gradients, photos, or textures.
- Spacing, radii, heights, strokes, shadows, and spot/status meanings.

## Brand Slots

| Element | Allowed | Forbidden |
| --- | --- | --- |
| Logo & wordmark | Sidebar workspace ([Mark](../components/avatar.md)); sign-in & first-run; site header/footer; shared read-only footer; Settings "About" | Page toolbars; list rows, buttons, loaders; watermarks |
| Brand color | Option 1 or 2 ([Brand Color](#brand-color)) | `brand` (vermilion), `link` (indigo), status colors; large fills, gradients, colored sidebars |
| Mascot & art | Empty states (<= 1/screen, width <= title); sign-in bg ([Sign-in](../../../deernova-page/references/pages/sign-in.md#with-brand-key-visual)); first-run; site hero; full-page errors | Lists, tables, chat, editors; loaders; AI avatar; beside messages |
| Typeface | Site & docs `--font-display` headings | App body, buttons, tables, AI replies |
| Product & AI name | Page titles, sign-in, AI self-reference | Repeating in every button or label |

## Brand Color

Ask before coloring buttons; default to option 1:

1. **Brand slots only (default).** Brand color stays in logo, mascot, and site hero art; UI stays monochrome, primary button stays ink.
2. **Override `accent`.** Only when requested, override `accent` and `on-accent` (primary buttons, active switches, checked boxes). Light/dark values must pass >= 4.5:1 (`on-accent` on `accent`) and >= 3:1 (`accent` on `canvas`)—adjust lightness per theme.

Never put brand color in `brand` (vermilion = "AI is working").

## Steps

1. Inventory supplied assets (logo, hex, mascot, font, name); never draw missing logos/mascots—leave blank and request.
2. Place per table; pick brand color option.
3. Report placements, color option, theme values, and contrast ratios.

## Web

Option 2 overrides only two variables after `tokens.css`:

```css
:root, [data-theme="light"] { --accent: #1f5fd6; --on-accent: #ffffff; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --accent: #7aa7ff; --on-accent: #0d1a33; }
}
[data-theme="dark"] { --accent: #7aa7ff; --on-accent: #0d1a33; }
```

Sidebar workspace logo (`dn-workspace` in [Workspace](../../../deernova-page/references/pages/workspace.md); replace placeholder file):

```html
<button class="dn-workspace" type="button" aria-haspopup="menu">
  <span class="dn-mark is-sm" aria-hidden="true"><img src="assets/logos/app/github.svg" alt=""></span>Acme
</button>
```

```css
.dn-mark > img { width: 100%; height: 100%; border-radius: inherit; object-fit: contain; }
```

## SwiftUI

Never edit `DeernovaTokens.swift`. For option 2, add a light/dark color set (e.g. `ProductAccent`) in Asset Catalog, swap `Color.brandAccent` in primary button and switch styles, and apply `.tint(Color("ProductAccent"))` on the root view. Put logo in Asset Catalog for sidebar top and "About".

```swift
WindowGroup {
    ContentView()
        .tint(Color("ProductAccent"))   // Only when choosing option 2
}
```

## Don'ts

- Reuse Deernova's moose, stipple art, `deernova.`, or placeholder names.
- Restyle UI with old radii, colored sidebars, full-bleed art, or brand body fonts.
- Put brand color into `brand`, links, status colors, large fills, or gradients.
- Put mascots in lists, chat, loaders, or AI avatars, or invent missing logos/mascots.

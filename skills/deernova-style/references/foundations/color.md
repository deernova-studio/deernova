# Color

Monochrome base (black, white, neutral gray) with luminance contrast, two single-purpose spot colors—vermilion `brand` (AI working) and indigo `link` (clickable targets)—and status colors. All tokens have light/dark contrast-verified values ([Tokens](../tokens.md)).

## Three Layers

1. **Primitives** (`gray-96`, `teal-27`…; number = HSL lightness): internal to `tokens.json`; never use in code.
2. **Semantic** (`canvas`, `ink`, `line`…): only layer used in code; resolves per theme.
3. **Component**: semantic pairings (e.g. primary button = `accent` + `on-accent`).

All grays are pure neutral.

## Surfaces

Bottom to top: `canvas` (window, web app content) → `surface` (sidebar, cards) → `surface-raised` (Composer, user bubble, popovers). Plain inputs, code blocks, and expanded details use `surface-sunken` and stay sunken on focus/open ([Text Field](../components/text-field.md)).

- Sidebar (`surface`) is brighter than `canvas`, split by `stroke-line`.
- User bubbles use `surface-raised`; AI replies sit directly on `canvas`.
- Separate adjacent surfaces via luminance and 1px lines, not shadows.
- Surfaces are solid—no grids, dots, noise, grain, or gradients. Brand art belongs only on sign-in and site hero ([Brand](brand.md)).

## Text

- `ink` (body/headings), `ink-secondary` (metadata), `ink-tertiary` (placeholders, timestamps, counts); all >= 4.5:1 across all four surfaces.
- Inline links: `link` + 1px underline (40% `link`, 3px offset), solid on hover. UI navigation (nav, sidebar, menus, breadcrumbs) uses ink without underlines.
- Never fade text with `opacity`; pick the text token.

## Lines

`line` draws decorative dividers and card borders. `line-control` marks control edges, drag handles, and link underlines (>= 3:1). Inputs use light fill + `line` hairline, not dark `line-control` borders.

## Accent

- `accent` equals `ink` for primary buttons and active indicators; text is `on-accent` (black in dark mode—never hardcode white).
- Soft emphasis: `accent-soft` fill + `ink` text.
- Focus never changes color or adds focus rings.

## Spot Colors

**Vermilion `brand`: AI is working.** Not a product brand slot ([Brand](brand.md)).

- Use for active loaders, status lines ("Generating", "Thinking", "Running npm test"), streaming cursors, and Deernova's mark.
- Clears to status color or ink when AI stops.
- Never on buttons, large fills, or user content (`brand-soft` sparingly for AI-edited text).

**Indigo `link`: Clickable targets.**

- Use for inline links and inline references (artifacts, files, `@` mentions: `link` on `link-soft`).
- Never on buttons, active sidebar items, selected rows, or segmented controls (use `fill-selected` and ink).

## Status Colors

`success` (cyan-green), `warning` (amber), `danger` (crimson), `info` (blue), with `-soft` fills, indicate outcomes only:

- Use on status badges, banners, and status icons (`success` check, `danger` cross/triangle, `warning`); never decorative or on plain icons.
- Always pair with icon or text. `success` leans cyan for color-blind distinction from `danger`.
- Web switches: ink track + `on-accent` thumb; native switches: fixed white thumb on `success` track for dark-mode legibility.

## Interactive Fills

`fill-hover` and `fill-selected` are translucent black/white layers valid on any surface for list rows, sidebar items, secondary buttons, and text buttons (`fill-selected` clearly stronger; [States](states.md)).

## Web Only

`glass-fill`, `glass-stroke`, and `shadow-glass` apply only to Marketing & Docs headers. Web apps never use glass; native apps use system glass.

## Don'ts

- Patterns, textures, or gradients on app surfaces, sidebars, or cards.
- Extra colors beyond the two spot colors and status colors; gradients; colored icon tiles; coloring plain icons.
- Vermilion on buttons, backgrounds, or idle UI (except `deernova.` period).
- Indigo on primary buttons, selected items, active sidebar items, or nav links.
- Hardcoded hex values, `opacity` text dimming, or color-only status.

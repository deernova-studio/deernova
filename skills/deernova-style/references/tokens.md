# Design Tokens

Generated from `assets/tokens.json` via `npm run tokens`. Do not edit by hand. The same source generates `assets/tokens.css`, `assets/tailwind.css`, and `assets/DeernovaTokens.swift`. CSS custom properties match token names (`var(--ink)`, `var(--button-height-md)`).

Every token depends only on **theme** (light / dark) and **density** (desktop / touch / comfortable). Token names are platform-neutral; platform differences live in density values.

## Surfaces & Densities

| Surface | Density | Input | How to enable | Reference |
| --- | --- | --- | --- | --- |
| Web App | Desktop (`desktop`) | Pointer | Default in tokens.css | [scenes/web.md](scenes/web.md) |
| Web Touch | Touch (`touch`) | Touch | Automatic via `@media (pointer: coarse)` | [scenes/web.md](scenes/web.md) |
| macOS | Desktop (`desktop`) | Pointer | Native system sizing for controls; `#if os(macOS)` in `DeernovaTokens.swift` for content views | [scenes/macos.md](scenes/macos.md) |
| iOS | Touch (`touch`) | Touch | `#else` branch in `DeernovaTokens.swift` | [scenes/ios.md](scenes/ios.md) |
| iPadOS | Touch (`touch`) | Touch & pointer | Same as iOS; see scene guide for split-view layout | [scenes/ipados.md](scenes/ipados.md) |
| Website & Docs | Comfortable (`comfortable`) | Pointer | Set `data-density="comfortable"` on root | [scenes/web-marketing.md](scenes/web-marketing.md) |

| Density | Description |
| --- | --- |
| Desktop (`desktop`) | Pointer input. Default in tokens.css: body 15/24, controls 32, list and sidebar rows 36. macOS sidebars, toolbars, and menus use native system controls and sizing; custom content views use this tier. |
| Touch (`touch`) | Finger input. Body 17pt, visual button height 36pt, minimum hit target 44pt. |
| Comfortable (`comfortable`) | Reading-first. Larger type and generous whitespace; controls limited to light navigation. |

## Raw Palette

Raw palette. Numbers denote HSL lightness (0 black, 100 white). Referenced only by semantic colors in tokens.json; never use directly in code.

| Token | Value |
| --- | --- |
| `gray-100` | `#ffffff` |
| `gray-98` | `#fafafa` |
| `gray-96` | `#f5f5f5` |
| `gray-95` | `#f2f2f2` |
| `gray-93` | `#ededed` |
| `gray-92` | `#ebebeb` |
| `gray-91` | `#e8e8e8` |
| `gray-89` | `#e3e3e3` |
| `gray-64` | `#a3a3a3` |
| `gray-55` | `#8c8c8c` |
| `gray-54` | `#8a8a8a` |
| `gray-45` | `#737373` |
| `gray-40` | `#666666` |
| `gray-32` | `#525252` |
| `gray-18` | `#2f2f2f` |
| `gray-15` | `#252525` |
| `gray-11` | `#1c1c1c` |
| `gray-9` | `#171717` |
| `gray-7` | `#111111` |
| `teal-90` | `#ddeeec` |
| `teal-59` | `#6cc3b4` |
| `teal-27` | `#1f6b66` |
| `teal-15` | `#183230` |
| `amber-89` | `#f5ead3` |
| `amber-61` | `#e2b054` |
| `amber-29` | `#8a5a0b` |
| `amber-16` | `#3a2e17` |
| `crimson-93` | `#f7e1e4` |
| `crimson-71` | `#f07a8a` |
| `crimson-42` | `#b0283f` |
| `crimson-18` | `#3d2027` |
| `blue-92` | `#e1ebf3` |
| `blue-69` | `#82b4dc` |
| `blue-35` | `#2c5f86` |
| `blue-17` | `#1d2c3a` |
| `vermilion-91` | `#fae6df` |
| `vermilion-67` | `#ec8a6c` |
| `vermilion-41` | `#ab3e26` |
| `vermilion-17` | `#3a221b` |
| `indigo-93` | `#e2e9f5` |
| `indigo-74` | `#8db0ea` |
| `indigo-40` | `#2d5aa0` |
| `indigo-17` | `#1d2739` |

## Semantic Colors

Semantic colors resolved per theme. Use only these names in code.
`= ink` means the token aliases another semantic color.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `canvas` | `gray-95` `#f2f2f2` | `gray-9` `#171717` | Window background, web app content area, grouped list backdrop. Lowest paper surface. |
| `surface` | `gray-98` `#fafafa` | `gray-11` `#1c1c1c` | Cards and sidebars (one step lighter than canvas). |
| `surface-raised` | `gray-100` `#ffffff` | `gray-15` `#252525` | Text fields, Composer, user message bubbles, grouped lists, popovers. Brightest paper surface. |
| `surface-sunken` | `gray-92` `#ebebeb` | `gray-7` `#111111` | Code blocks, expanded step details. Recessed paper surface. |
| `ink` | `gray-9` `#171717` | `gray-93` `#ededed` | Body text and headings; at least 13:1 contrast on all four paper surfaces. |
| `ink-secondary` | `gray-32` `#525252` | `gray-64` `#a3a3a3` | Secondary copy, descriptions, list values, unselected icons; at least 6:1 contrast on all four paper surfaces. |
| `ink-tertiary` | `gray-40` `#666666` | `gray-55` `#8c8c8c` | Placeholders, timestamps, counts, section headers; at least 4.5:1 contrast on all four paper surfaces. |
| `line` | `gray-89` `#e3e3e3` | `gray-18` `#2f2f2f` | Dividers, card strokes, subtle borders on text fields and Composer, button outlines. |
| `line-control` | `gray-54` `#8a8a8a` | `gray-45` `#737373` | Custom controls needing clear boundaries, grabbers, link underlines. At least 3:1 on canvas, surface, and surface-raised; inputs use subtle `line`, not this. |
| `accent` | = `ink` | = `ink` | Emphasis: primary button fill, active indicator. The ink color itself (black in light, white in dark); never used for active or focus rings. |
| `accent-soft` | `gray-91` `#e8e8e8` | `gray-18` `#2f2f2f` | Soft emphasis fill: list icon backing. Pair with `ink` text; never use as an input focus ring. |
| `on-accent` | `gray-100` `#ffffff` | `gray-9` `#171717` | Text and icons on `accent` fill: white in light theme, black in dark theme. |
| `brand` | `vermilion-41` `#ab3e26` | `vermilion-67` `#ec8a6c` | Vermilion, like a seal on paper: reserved solely for "AI is working." Streaming, running tasks, thinking, loaders, and the Deernova mark. Use only for icons, motion, and single-line status text; never for buttons or large fills. |
| `brand-soft` | `vermilion-91` `#fae6df` | `vermilion-17` `#3a221b` | Soft vermilion tint, used sparingly: highlight backing for the paragraph AI is actively writing. Pair with `brand` or `ink` text. |
| `link` | `indigo-40` `#2d5aa0` | `indigo-74` `#8db0ea` | Indigo, like an editor's blue pen: interactive targets. Link text and citations (artifacts, files, @mentions). Never for button fills, selected rows, or focus rings (focus has no visual style). |
| `link-soft` | `indigo-93` `#e2e9f5` | `indigo-17` `#1d2739` | Soft tint for inline chips: artifacts, files, and @mentions in body copy. Pair with `link` text. |
| `success` | `teal-27` `#1f6b66` | `teal-59` `#6cc3b4` | Success, completed, synced. Used as text on paper surfaces and `success-soft`. Unused on web switches (see switch); used as track tint when native switches keep the system knob. |
| `success-soft` | `teal-90` `#ddeeec` | `teal-15` `#183230` | Soft success background (tags, banners). |
| `warning` | `amber-29` `#8a5a0b` | `amber-61` `#e2b054` | Non-blocking caution: quota running low, slow network. |
| `warning-soft` | `amber-89` `#f5ead3` | `amber-16` `#3a2e17` | Soft warning background. |
| `danger` | `crimson-42` `#b0283f` | `crimson-71` `#f07a8a` | Errors, failures, destructive actions. Always pair with an icon or text. |
| `danger-soft` | `crimson-93` `#f7e1e4` | `crimson-18` `#3d2027` | Soft error background and destructive button fill. |
| `info` | `blue-35` `#2c5f86` | `blue-69` `#82b4dc` | Neutral notice. |
| `info-soft` | `blue-92` `#e1ebf3` | `blue-17` `#1d2c3a` | Soft info background. |
| `fill-hover` | `#0000000a` | `#ffffff0f` | Hover fill, layered over any paper surface (list rows, ghost buttons, sidebar items). |
| `fill-selected` | `#00000017` | `#ffffff26` | Selected fill: active sidebar item, segmented control track, secondary buttons, neutral tag backing. Clearly stronger than hover to anchor current location. |
| `knob` | `gray-100` `#ffffff` | `gray-100` `#ffffff` | Switch knob when off; white in both themes. When on, web knob switches to `on-accent` against the ink track. |
| `scrim` | `#00000052` | `#00000080` | Backdrop scrim dimming content behind sheets and modals. |
| `glass-fill` | `#ffffffa6` | `#2a2a2aa6` | Website & Docs header only: approximates glass via `backdrop-filter`. No glass in web apps; native apps use system glass. |
| `glass-stroke` | `#ffffffcc` | `#ffffff24` | Website & Docs header only: specular highlight stroke along glass edge. |

## Typography

Sizes are organized by role, each with size/line-height pairs across three densities. UI copy and AI replies use sans-serif; serif is reserved for `display`, `title`, and long-form `prose`. `display` and `title` use the display stack (falling back to Source Han Serif SC for Chinese), keeping in-app page titles serif as Deernova's primary signature. iOS uses semantic text styles for Dynamic Type.

| Family | CSS Variable | Font Stack |
| --- | --- | --- |
| serif | `--font-serif` | `ui-serif, "New York", "Iowan Old Style", Georgia, "PingFang SC", serif` |
| sans | `--font-sans` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", system-ui, sans-serif` |
| mono | `--font-mono` | `ui-monospace, "SF Mono", Menlo, "PingFang SC", monospace` |
| display | `--font-display` | `ui-serif, "New York", "Iowan Old Style", Georgia, "Noto Serif SC", "Source Han Serif SC", "Songti SC", "PingFang SC", serif` |

### Weights

Light text on dark surfaces reads heavier, so each weight steps down by 40 in dark theme (400 → 360, 500 → 460, 600 → 560). SF Pro is variable and renders intermediate weights; PingFang lacks them and falls back to discrete steps. `--weight-shift` (0 light, -40 dark) is also emitted for component weights: `calc(var(--button-font-weight) + var(--weight-shift))`. SwiftUI has fixed weights only, so native omits this compensation.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `weight-regular` | `400` | `360` | Body copy, descriptions, input text. |
| `weight-medium` | `500` | `460` | Buttons, tags, form labels, and primary names in lists, feeds, and first table columns. |
| `weight-semibold` | `600` | `560` | Headings, section titles, card titles. Never exceed 600. |

### Type Roles

Each role emits `--type-<role>` (`font` shorthand, e.g. `font: var(--type-body)`), `--type-<role>-size`, and `--type-<role>-line`. Values are `size / line-height`.

| Role | Family | Weight | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | SwiftUI (macOS / iOS) | Usage |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `display` | display | 600 | 26 / 32 | 30 / 36 | 44 / 52 | `.system(size: 26, weight: .semibold, design: .serif)` / `.system(.largeTitle, design: .serif).weight(.semibold)` | Empty states, onboarding, primary page titles (serif). At most one per screen. |
| `title` | display | 600 | 20 / 28 | 20 / 25 | 24 / 32 | `.system(size: 18, weight: .semibold, design: .serif)` / `.system(.title3, design: .serif).weight(.semibold)` | Article titles, sheet titles (serif). |
| `headline` | sans | 600 | 15 / 22 | 17 / 22 | 16 / 24 | `.system(size: 15, weight: .semibold)` / `.headline` | Section headers, card titles, banner titles, list row titles. |
| `body` | sans | 400 | 15 / 24 | 17 / 23 | 15 / 24 | `.system(size: 15)` / `.body` | UI body copy, AI replies, user messages, lists, forms. |
| `prose` | serif | 400 | 16 / 26 | 17 / 26 | 17 / 28 | `.system(size: 16, design: .serif)` / `.system(.body, design: .serif)` | Long-form reading such as articles and docs (serif). Not used for AI replies. |
| `callout` | sans | 400 | 14 / 20 | 15 / 20 | 14 / 22 | `.system(size: 14)` / `.callout` | Helper text, sheet body copy, and model, permission, or context metadata in the Composer footer. |
| `footnote` | sans | 400 | 13 / 18 | 13 / 17 | 13 / 20 | `.system(size: 13)` / `.footnote` | Sidebar section headers, grouped list headers/footers, card summaries. |
| `caption` | sans | 400 | 12 / 16 | 12 / 15 | 12 / 16 | `.system(size: 12)` / `.caption` | Timestamps, counts, tags. Smallest text in the interface. |
| `code` | mono | 400 | 13 / 20 | 13 / 18 | 13 / 20 | `.system(size: 13, design: .monospaced)` / `.system(.footnote, design: .monospaced)` | Code blocks, commands, file paths, tabular aligned data. |

## Spacing

4pt grid. Scale tokens are fixed; semantic gaps vary by density. Inter-group spacing is at least 2× intra-group spacing.

| Token | Value | Usage |
| --- | --- | --- |
| `space-1` | `4px` | Between icon and label, or title and summary. |
| `space-2` | `8px` | List item padding, vertical banner padding, card grid gap. |
| `space-3` | `12px` | Card padding, horizontal banner padding. |
| `space-4` | `16px` | Between paragraphs, tool-call rows, and cards in content views. |
| `space-5` | `20px` | Between groups and sections. |
| `space-6` | `24px` | Empty state padding, between major sections. |
| `space-8` | `32px` | Page-level margin and breathing room. |
| `space-10` | `40px` | Onboarding and hero whitespace. |
| `space-12` | `48px` | Section spacing on Website & Docs. |
| `space-16` | `64px` | Vertical hero padding on Website & Docs. |

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `gap-inline` | 6 | 6 | 8 | Inline gap between icon and text, or inside buttons. |
| `gap-tight` | 2 | 8 | 4 | Gap within icon-button groups: toolbars, message actions. On touch, prevents adjacent hit targets from overlapping. |
| `gap-stack` | 8 | 8 | 12 | Adjacent items in a group: paragraphs in a card, side-by-side buttons. |
| `gap-field` | 16 | 20 | 20 | Between form fields (label, input, hint). Form section gaps are 2× this value. |
| `gap-group` | 24 | 20 | 48 | Between groups: settings sections, page blocks. At least 2× `gap-stack`. |
| `page-margin` | 32 | 16 | 32 | Horizontal margin for pages and content areas. |

## Radius

Corner radius scale. See component `*-radius` tokens for assignments. Keep nested corners concentric: inner radius = outer radius − padding.

| Token | Value | Usage |
| --- | --- | --- |
| `radius-xs` | `4px` | Tags, checkboxes, small buttons. |
| `radius-sm` | `6px` | Desktop buttons, text fields, toolbar icon buttons. |
| `radius-md` | `8px` | Selected sidebar rows, code blocks, popup menus. |
| `radius-lg` | `12px` | Cards, user message bubbles, grouped lists, task lists. |
| `radius-xl` | `24px` | Bottom sheets, single-line touch Composer. |
| `radius-full` | `999px` | Pills and circles: touch buttons, glass buttons, status dots. |

## Stroke

Stroke widths.

| Token | Value | Usage |
| --- | --- | --- |
| `stroke-line` | `1px` | Hairlines for dividers, cards, fields, Composer, sidebars, and headers. Use 1pt for custom borders in SwiftUI; keep native dividers as system default. |
| `stroke-control` | `1px` | Stroke for custom controls needing explicit edges, paired with `line-control`; inputs and selects use `stroke-line` with subtle `line` and no dark active border. |

## Line style

Line styles: how strokes are drawn.

| Token | Value | Usage |
| --- | --- | --- |
| `line-style-divider` | `solid` | Dividers, cards, and necessary borders. Default line style across the interface. |
| `line-style-dropzone` | `dashed` | Dropzones and empty add-item placeholders. Reserved exclusively for empty target areas. |
| `line-dash` | `4 4` | `stroke-dasharray` for SVG dashed lines. (Web only) |
| `line-cap` | `round` | Line cap for icons and custom strokes. |
| `line-join` | `round` | Line join for icons and custom strokes. |

## Shadow

Shadows express elevation, not active decoration; text fields never gain shadows on focus.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `shadow-control` | `0 1px 1px rgba(0, 0, 0, 0.05)` | `0 1px 1px rgba(0, 0, 0, 0.30)` | Elevation 1: subtle lift for secondary buttons and active segmented items. |
| `shadow-float` | `0 1px 2px rgba(0, 0, 0, 0.05), 0 6px 20px rgba(0, 0, 0, 0.08)` | `0 1px 2px rgba(0, 0, 0, 0.40), 0 6px 20px rgba(0, 0, 0, 0.45)` | Elevation 2: Composer, popup menus, sheets, floating panels. |
| `shadow-glass` | `0 4px 14px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.70)` | `0 4px 14px rgba(0, 0, 0, 0.40), inset 0 1px 0 rgba(255, 255, 255, 0.10)` | Web only: simulated glass shadow and top highlight. Native apps use system glass elevation. |

## Layer

Stacking order (z-index), aligned 1:1 with elevation layers.

| Token | Value | Usage |
| --- | --- | --- |
| `z-sticky` | `10` | Sticky toolbars and headers. |
| `z-dropdown` | `100` | Popup menus, dropdowns, popovers. |
| `z-overlay` | `1000` | Scrims and modal sheets. |
| `z-toast` | `1100` | Toasts, layered above sheets. |
| `z-tooltip` | `1200` | Tooltips and hover cards, above all other layers. |

## Motion

Motion durations and easings. Enter with `ease-enter`, exit with `ease-exit` one duration step faster, and slide edge panels with `ease-drawer`. SwiftUI defaults to `.smooth` (equivalent to `.spring(response: 0.35, dampingFraction: 0.85)`).

| Token | Value | Usage |
| --- | --- | --- |
| `duration-instant` | `120ms` | Immediate feedback (hover, press, selection); tooltip enter/exit; menu and popover exit. |
| `duration-base` | `200ms` | Menu, popover, and toast entrance; expand/collapse; sheet and drawer exit. |
| `duration-slow` | `320ms` | Sheet, bottom sheet, and drawer entrance; page-level transitions. |
| `duration-press` | `60ms` | Press-down backing scale; must feel immediate. |
| `duration-release` | `450ms` | Release spring-back for backing layer, paired with `ease-release`. |
| `ease-standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | State changes and expand/collapse: color, height, chevron rotation. Fast start, gentle settle. |
| `ease-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrance: menus, popovers, sheets, toasts. Crisp takeoff, soft landing; most travel completes in the first half. |
| `ease-exit` | `cubic-bezier(0.4, 0, 0.2, 1)` | Exit: paired with one step shorter duration than entrance, clean and brisk. |
| `ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Edge-sliding panels: side drawers and bottom sheets, for both enter and exit. |
| `ease-release` | `linear(0, 0.2459, 0.6526, 0.9468, 1.0764, 1.0915, 1.0585, 1.0219, 0.9993, 0.9914, 0.9921, 0.9957, 0.9988, 1.0004, 1)` | Release rebound for button backing: slight overshoot past 1 before settling. `transform` only, paired with `duration-release`. |
| `press-scale` | `0.975` | Scale factor for the backing layer on press. Label and icon stay still; apply to buttons, icon buttons, send buttons, and clickable cards—never list, sidebar, or menu rows. |

## Opacity

Opacity values.

| Token | Value | Usage |
| --- | --- | --- |
| `opacity-disabled` | `0.35` | Disabled controls. Keep in place; never hide. |
| `opacity-solid-hover` | `0.88` | Hover and press state for solid (`accent`-filled) buttons. |

## Glass

Website & Docs header only: approximates Liquid Glass via `backdrop-filter`. Web apps avoid glass; native apps use system glass.

| Token | Value | Usage |
| --- | --- | --- |
| `glass-blur` | `16px` | Backdrop blur radius for website header glass. (Web only) |
| `glass-saturate` | `1.4` | Backdrop saturation boost for website header glass. (Web only) |

## Layout

Layout dimensions. Breakpoints are media-query-only and do not emit CSS custom properties.

| Token | Value | Usage |
| --- | --- | --- |
| `content-max` | `680px` | Max width for chat columns and long-form reading. |
| `form-max` | `640px` | Max width for forms and settings content. |
| `wide-max` | `1120px` | Max width for tables, boards, and website content. |
| `breakpoint-sm` | `760px` | Narrow viewport: sidebar collapses, multi-column stacks to single. |
| `breakpoint-md` | `960px` | Medium viewport: table of contents and secondary panes collapse. |
| `breakpoint-lg` | `1280px` | Wide viewport: content stops growing and centers with side margins. |
| `scrollbar-size` | `10px` | Web scrollbar track width (height for horizontal scrollbars). (Web only) |
| `scrollbar-thumb-size` | `6px` | Scrollbar pill thumb thickness, leaving `(scrollbar-size − thumb) ÷ 2` inset on each side. (Web only) |

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `hit-min` | 24 | 44 | 24 | Minimum hit target. When visual size is smaller, expand with an invisible hit area rather than enlarging the visible control. |
| `sidebar-width` | 288 | 320 | 260 | Default sidebar width. Omitted on iPhone; macOS uses system sidebar (reference only). |
| `sidebar-width-min` | 200 | 260 | 200 | Minimum resizable sidebar width. |
| `sidebar-width-max` | 400 | 400 | 320 | Maximum resizable sidebar width. |
| `pane-width` | 320 | 360 | 320 | Default width for list pane in list-detail views and right inspector pane. |
| `toolbar-height` | 44 | 44 | 52 | Height for web app top bars and side-panel tab headers. macOS uses system toolbar. |
| `grid-gutter` | 24 | 16 | 32 | Column gutter for the 12-column Website & Docs grid. In-app card grids use `card-gap`. |

## Component Sizes

Scaled by density. See each component spec for states, CSS, and SwiftUI.

### Buttons

See [components/button.md](components/button.md).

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

### Toolbars & Side Panels

See [components/toolbar.md](components/toolbar.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `toolbar-title-size` | 15 | 17 | 15 | Toolbar title font size (regular weight). |
| `panel-tab-height` | 28 | 36 | 32 | Tab height inside side-panel tab headers. |

### Glass Controls

See [components/glass-controls.md](components/glass-controls.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `glass-button-size` | 34 | 44 | 36 | Glass button size: macOS 26 toolbar buttons are ~34 (system-rendered; reference for alignment), also used by website header icon buttons; grouped buttons are 8px smaller. Web app toolbars skip glass and use `button-height-md`. |

### Segmented Control

See [components/segmented.md](components/segmented.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `segmented-height` | 28 | 28 | 28 | Segment item height; outer track adds `segmented-padding` top and bottom. |
| `segmented-padding` | 2 | 2 | 2 | Track inset padding. |
| `segmented-padding-x` | 12 | 16 | 16 | Horizontal padding for each segment. |
| `segmented-font-size` | 13 | 14 | 14 | Segment label font size. |
| `segmented-radius` | 6 | Pill | Pill | Track corner radius; segment radius = track radius − `segmented-padding`. |

### Text Fields

See [components/text-field.md](components/text-field.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `field-height` | 32 | 44 | 40 | Height for single-line text fields and select inputs. |
| `field-padding-x` | 10 | 12 | 14 | Horizontal padding inside text fields. |
| `field-font-size` | 14 | 17 | 15 | Input text font size. At least 16 on touch to prevent browser auto-zoom. |
| `field-radius` | 6 | 8 | 8 | Text field corner radius. |
| `field-action-size` | 20 | 32 | 28 | Visual size of trailing icon actions inside fields (clear, reveal password), centered with equal edge insets; expand hit area to `hit-min`. |

### Composer (AI Input)

See [components/composer.md](components/composer.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `composer-radius` | 14 | 24 | 16 | Outer corner radius for Composer. |
| `composer-min-height` | 44 | 44 | 48 | Single-row layout height (plus, input, send inline); grows upward on multiline input. |
| `composer-thumb-size` | 48 | 56 | 56 | Side length for image attachment thumbnails. |

| Token | Value | Usage |
| --- | --- | --- |
| `composer-attachment-max-width` | `240px` | Max width for file attachment chips; middle-truncate overflowing filenames. |

### Mentions & Commands

See [components/mention.md](components/mention.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `mention-height` | 20 | 24 | 22 | Inline mention chip height; fits within body line height without expanding lines. |
| `mention-padding-x` | 4 | 6 | 6 | Horizontal padding for mention chips. |
| `mention-radius` | 4 | 6 | 6 | Corner radius for mention chips. |

| Token | Value | Usage |
| --- | --- | --- |
| `suggest-width` | `360px` | Width of `@`, `/`, `#` suggestion popover; matches Composer width on narrow screens. |

### Sidebars & List Rows

See [components/sidebar.md](components/sidebar.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `row-height` | 36 | 44 | 40 | Minimum height for sidebar items and list rows. |
| `row-padding-x` | 10 | 16 | 12 | Horizontal row padding; inset dividers align here. |
| `row-radius` | 8 | 10 | 8 | Corner radius for hover and selected row fills. |
| `row-gap` | 2 | 0 | 2 | Gap between sidebar items. Touch lists use dividers with zero gap. |

### Grouped Lists & Settings

See [components/list.md](components/list.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `row-icon-size` | 20 | 28 | 24 | Size of the leading icon badge in list rows. |
| `switch-width` | 36 | 51 | 44 | Switch width. |
| `switch-height` | 20 | 31 | 24 | Switch height; knob diameter = height − 4. |

### Cards

See [components/card.md](components/card.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `card-padding-x` | 16 | 16 | 24 | Horizontal card padding. |
| `card-padding-y` | 12 | 14 | 24 | Vertical card padding. |
| `card-radius` | 12 | 12 | 12 | Corner radius for cards, grouped lists, and task lists. |
| `card-gap` | 12 | 12 | 16 | Gap between cards in a grid. |

### Tags

See [components/tag.md](components/tag.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tag-height` | 20 | 22 | 24 | Tag height. |
| `tag-padding-x` | 6 | 8 | 10 | Horizontal tag padding. |
| `tag-font-size` | 12 | 12 | 12 | Tag font size. |
| `tag-radius` | 4 | Pill | Pill | Tag corner radius. |

### Code Blocks

See [components/code-block.md](components/code-block.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `code-header-height` | 32 | 36 | 36 | Code block header height. |

### Task Lists

See [components/task-list.md](components/task-list.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `task-row-height` | 28 | 44 | 32 | Row height in task lists. |
| `task-glyph-size` | 16 | 20 | 18 | Diameter of the leading status glyph. |

### Empty States

See [components/empty-state.md](components/empty-state.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `empty-title-size` | 24 | 20 | 32 | Empty state title (serif) font size. |
| `empty-icon-size` | 32 | 36 | 40 | Empty state icon size. |

### Banners & Toasts

See [components/banner.md](components/banner.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `toast-height` | 36 | 40 | 40 | Toast pill height. |
| `banner-radius` | 10 | 12 | 12 | Corner radius for banners and Composer-attached notice strips. |

| Token | Value | Usage |
| --- | --- | --- |
| `toast-max-width` | `420px` | Max toast width; overflowing text truncates. |

### Menus & Dropdowns

See [components/menu.md](components/menu.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `menu-item-height` | 28 | 44 | 36 | Height for menu items and dropdown options. |
| `menu-item-padding-x` | 8 | 10 | 10 | Horizontal padding for menu items. |
| `menu-font-size` | 14 | 17 | 15 | Menu item font size. |
| `menu-padding` | 4 | 6 | 6 | Menu panel padding and vertical spacing around dividers. |
| `menu-radius` | 8 | 12 | 12 | Corner radius for menus and popovers; item radius = `menu-radius` − `menu-padding`. |
| `menu-offset` | 4 | 8 | 8 | Offset between menu and its trigger control. |
| `menu-min-width` | 160 | 220 | 200 | Minimum menu width; never narrower than its trigger. |

| Token | Value | Usage |
| --- | --- | --- |
| `menu-max-width` | `320px` | Maximum menu width; overflowing text truncates with ellipsis. |

### Sheets, Drawers & Popovers

See [components/sheet.md](components/sheet.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `sheet-width-sm` | 360 | 360 | 400 | Confirmation dialogs and brief one- or two-line prompts. |
| `sheet-width-md` | 480 | 540 | 560 | Default width: short forms, share pickers, and quick tasks. |
| `sheet-width-lg` | 720 | 720 | 800 | Previews, longer settings, or two-column layouts. |
| `sheet-padding` | 20 | 20 | 24 | Sheet padding; header, body, and footer actions align to it. |
| `sheet-margin` | 32 | 8 | 32 | Minimum margin from window edge; edge inset for floating bottom sheets on touch. |
| `sheet-radius` | 12 | 24 | 16 | Corner radius for sheets and bottom sheets. |
| `popover-padding` | 12 | 16 | 16 | Popover padding; uses `menu-radius`, max width `sheet-width-sm`. |

| Token | Value | Usage |
| --- | --- | --- |
| `sheet-grabber-width` | `36px` | Width of the top grabber bar on bottom sheets. |
| `sheet-grabber-height` | `5px` | Grabber bar height. |

### Tooltips & Hover Cards

See [components/tooltip.md](components/tooltip.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tooltip-height` | 24 | 28 | 28 | Single-line tooltip height; expands if wrapped to two lines. |
| `tooltip-padding-x` | 8 | 10 | 10 | Horizontal tooltip padding. |
| `tooltip-font-size` | 12 | 13 | 13 | Tooltip font size. |
| `tooltip-radius` | 6 | 8 | 8 | Tooltip corner radius. |

| Token | Value | Usage |
| --- | --- | --- |
| `tooltip-offset` | `8px` | Offset between tooltip and trigger control. |
| `tooltip-max-width` | `240px` | Max tooltip width; wraps up to two lines. |
| `tooltip-delay` | `500ms` | Hover delay before showing tooltips and hover cards. SwiftUI `.help()` uses system timing. (Web only) |
| `tooltip-skip-window` | `300ms` | Grace window after a tooltip closes during which adjacent tooltips open immediately. (Web only) |

### Messages

See [components/message.md](components/message.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `message-font-size` | 15 | 15 | 15 | User message bubble font size. AI replies use `type-body`, matching UI body text. |
| `message-action-size` | 24 | 32 | 28 | Visual size of action buttons below AI messages. |
| `cite-height` | 16 | 18 | 18 | Height of inline citation badges in body copy. |

### Confirmations & Approvals

See [components/approval.md](components/approval.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `diff-line-height` | 20 | 22 | 22 | Line height in diff views. |

| Token | Value | Usage |
| --- | --- | --- |
| `diff-gutter-width` | `40px` | Line-number gutter width in diff views. |
| `approval-code-max-height` | `160px` | Max height for command and argument blocks in approval cards; scrolls internally. |

### Thinking, Tool Calls & Steps

See [components/step-row.md](components/step-row.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tool-key-width` | 88 | 96 | 96 | Parameter key column width in tool detail previews; truncates on overflow. |

| Token | Value | Usage |
| --- | --- | --- |
| `tool-detail-max-height` | `320px` | Max height for tool details (preview or JSON); scrolls inside the block. |

### AI Questions

See [components/question.md](components/question.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `question-option-height` | 36 | 48 | 40 | Minimum height per option in question cards (single-line height). |

### Notifications

See [components/notification.md](components/notification.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `badge-size` | 16 | 18 | 16 | Height and minimum width for numeric badges. |

| Token | Value | Usage |
| --- | --- | --- |
| `badge-dot-size` | `8px` | Diameter of unread and status indicator dots. |
| `notification-panel-width` | `360px` | Notification center popover width. |
| `notification-panel-max-height` | `480px` | Max height for notification center popover; list scrolls internally. |

### Selection Controls

See [components/choice.md](components/choice.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `check-size` | 16 | 22 | 18 | Side length for checkboxes and radio buttons. |
| `slider-thumb-size` | 16 | 24 | 20 | Slider thumb diameter. |

| Token | Value | Usage |
| --- | --- | --- |
| `slider-track-height` | `4px` | Slider track height. |

### Forms

See [components/form.md](components/form.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |

| Token | Value | Usage |
| --- | --- | --- |
| `form-label-width` | `160px` | Label column width in horizontal-label forms. |

### Tables

See [components/table.md](components/table.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `table-row-height` | 40 | 44 | 40 | Height for table rows, including header. |
| `table-cell-padding-x` | 12 | 16 | 12 | Horizontal table cell padding. |

### Command Palette

See [components/command.md](components/command.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `command-input-height` | 48 | 52 | 52 | Command palette search input height. |

| Token | Value | Usage |
| --- | --- | --- |
| `command-width` | `560px` | Command palette width. |

### Loading States

See [components/skeleton.md](components/skeleton.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `skeleton-line-height` | 12 | 14 | 12 | Height of each skeleton text line. |

| Token | Value | Usage |
| --- | --- | --- |
| `progress-height` | `4px` | Progress bar height. |
| `shimmer-duration` | `1600ms` | Duration of one shimmer sweep across skeletons and text. (Web only) |

### Suggestions & New Chat

See [components/suggestion.md](components/suggestion.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |

| Token | Value | Usage |
| --- | --- | --- |
| `suggestion-max-width` | `260px` | Max width for starter suggestion buttons. |

### Artifacts & Previews

See [components/artifact.md](components/artifact.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `artifact-card-height` | 56 | 64 | 60 | Height of artifact cards inside replies. |
| `artifact-icon-size` | 36 | 40 | 40 | Size of the leading type icon tile in artifact cards. |

### Icons

See [foundations/iconography.md](foundations/iconography.md).

| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `icon-size-sm` | 14 | 17 | 16 | Icons inside buttons and tags. |
| `icon-size-md` | 16 | 20 | 18 | Icons in sidebars, lists, banners, and toolbars. |
| `icon-size-lg` | 20 | 24 | 24 | Icons in glass buttons and tab bars. |

| Token | Value | Usage |
| --- | --- | --- |
| `icon-stroke` | `1.75px` | Stroke width for line icons on a 24×24 viewBox, matching SF Symbols regular weight. (Web only) |

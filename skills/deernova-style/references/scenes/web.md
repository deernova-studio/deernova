# Web App

Browser-based dashboards, tools, editors, and AI chats. Uses **desktop** density on pointer devices and switches automatically to **touch** density on touchscreens. For reading/marketing pages, see [Website & Docs](web-marketing.md).

Follows Claude Desktop proportions: opaque planes, 1px hairlines, 15/24 body. **Never use glass or backdrop blur** in Web apps. No npm package required.

## Wiring Tokens

`assets/tokens.css` provides two themes and three densities:

- **Theme**: light by default; follows system dark mode automatically. Set `data-theme="light"` or `"dark"` on `<html>` (or any subtree) to override.
- **Density**: `desktop` by default; switches to `touch` via `@media (pointer: coarse)`. Override with `data-density="desktop" | "touch" | "comfortable"`.

Choose the integration matching your stack:

- **Plain CSS**: copy `tokens.css` and import once globally (**outside `@layer`**).
- **Tailwind v4**: also copy `assets/tailwind.css` and import `tailwindcss`, `tokens.css`, then `tailwind.css` for utilities like `bg-surface`, `text-ink`, `border-line`, `text-body`, `h-control-md`, `px-button-x-md`, `rounded-button`, `shadow-float`.
- **Tailwind v3**: map CSS variables in `tailwind.config.js`:

  ```js
  export default {
    theme: {
      extend: {
        colors: { canvas: 'var(--canvas)', surface: 'var(--surface)', ink: 'var(--ink)', line: 'var(--line)', accent: 'var(--accent)', 'on-accent': 'var(--on-accent)' /* …same for remaining semantic colors */ },
        spacing: { 'control-sm': 'var(--button-height-sm)', 'control-md': 'var(--button-height-md)', 'control-lg': 'var(--button-height-lg)', field: 'var(--field-height)', row: 'var(--row-height)' },
        borderRadius: { button: 'var(--button-radius)', field: 'var(--field-radius)', card: 'var(--card-radius)' },
        fontFamily: { serif: 'var(--font-serif)', sans: 'var(--font-sans)', mono: 'var(--font-mono)' }
      }
    }
  };
  ```

- **CSS-in-JS / UI library theme**: map semantic names to `var(--name)`—never inline hex colors or pixel literals.

## Control Heights

Tall Web buttons almost always come from vertical padding or inherited line-height. Rules:

1. **Token height**: `height: var(--button-height-md)` (`--field-height` for inputs, `min-height: var(--row-height)` for list rows).
2. **Zero vertical padding**: `padding: 0 var(--button-padding-x-md)`.
3. **Line-height 1**: `font: calc(var(--button-font-weight) + var(--weight-shift)) var(--button-font-size-md)/1 var(--font-sans)` (`--weight-shift` compensates dark-mode weight).
4. **Separate hit targets**: expand clickable bounds to `max(100%, var(--hit-min))` using `::before`—never CSS `padding` (which enlarges the background).
5. **No marketing pills**: never use 44px `comfortable` pills inside apps.

See [Button](../components/button.md). Measured desktop heights: button 32, sidebar/list row 36, input 32, toolbar 44.

## Reference Snippets

Component CSS uses `.dn-*` classes as reference specs—adapt the values and states to your project's own class names (`dn-row` and `dn-stack` are layout helpers).

## App Shell

See [Toolbar & Inspector](../components/toolbar.md) for markup:

- **Sidebar**: `sidebar-width` (288), `surface` fill (one step lighter than canvas), 1px right border ([Sidebar](../components/sidebar.md)).
- **Toolbar**: `toolbar-height` (44), opaque `canvas`, 1px bottom border; title left, 32px icon buttons right.
- **Content**: `canvas` fill; thread width ≤ `content-max`, centered; `space-4` between blocks; AI replies use `type-body` (sans-serif).
- **Bottom**: [Composer](../components/composer.md) floats above content with optional top alert and bottom-right meta row; pad content bottom to clear it.
- **Side panel**: inspector/terminal/preview splits right with a 44px tab header.
- Below `breakpoint-md` (960) the side panel becomes a [Sheet & Drawer](../components/sheet.md); below `breakpoint-sm` (760) the sidebar becomes a drawer with a left menu button. Zero horizontal overflow.
- Scroll panes independently (sidebar, content, side panel), never the outer page. See [Layout & Alignment](../foundations/layout.md) for split-view, settings, and table widths.

## Typography

Use `--font-serif`, `--font-sans`, and `--font-mono` (system stacks, zero webfont downloads) via `--type-*` roles ([Typography](../foundations/typography.md)).

## Controls

- Use semantic HTML (`<button>`, `<a>`, `<input>`, `<dialog>`, `<details>`), except custom-drawn selects. Icon-only buttons require `aria-label` + [Tooltip](../components/tooltip.md) (never `title`).
- **Focus**: zero visual change on focus; reset `:focus, :focus-visible { outline: none; }`. Menu/suggestion arrow-key focus uses `fill-hover` ([States](../foundations/states.md)).
- **Borders**: `border: var(--stroke-line) solid var(--line);`.
- **State attributes**: mark stateful controls with `aria-pressed`, `role="switch"`, or `role="tab"`.
- **Overlays**: `<dialog>.showModal()` for modals (built-in focus trap + Esc) and `popover` for popovers ([Sheet & Drawer](../components/sheet.md)).
- **Menus & selects**: custom `role="combobox"` + `role="listbox"` anchored directly below the trigger ([Menu & Select](../components/menu.md)).
- **Hover**: wrap `:hover` in `@media (hover: hover)` so touch screens never stick ([States](../foundations/states.md)).

## Verification

- Test 375px and desktop widths, light and dark themes, and DevTools touch emulation (`touch` density).
- Measure rendered default button, input, and list row heights against tokens.
- Keyboard-only walkthrough: clean Tab order, visible caret/menu selection, Esc closes overlays, zero focus rings/shadows.
- Test 200% browser zoom, long CJK/English strings, empty states, Reduce Motion, and Reduce Transparency.

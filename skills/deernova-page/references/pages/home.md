# Home

The product site's landing page. Visitors decide in seconds what the product is, why it matters, and where to click next—skip centered-hero templates and open with what is uniquely yours. Uses `comfortable` density and full-page scroll.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Header | Wordmark (home link), 3–4 top links (Docs, Changelog, Pricing), optional theme toggle; floating glass pill over hero | Yes |
| Hero | Left: display serif title (max 2 lines), 1-line lede (max 2 lines), 1 primary + 1 plain button. Right: signature visual bleeding top/right | Yes |
| Product Shot | Unframed UI screenshot below hero, wider than prose, cropped at bottom by next section | Yes |
| Features | Up to 3 sections: heading, short paragraph (max 3 lines), 1 visual | No |
| Proof | Genuine user work or updates—omit if none | No |
| Closing | One line + same primary button as hero, left-aligned | No |
| Footer | Copyright, legal, few links in 1–2 rows aligned to content | Yes |

- **Lead with your own visual.** Deernova uses halftone dot art; other products should use their own artwork or a flat, un-tilted UI screenshot—never generic gradients, glows, or 3D icons.
- **Asymmetric, left-aligned.** Copy occupies the narrower left column; artwork bleeds to the top and right edges.
- **Display serif titles.** Use `--font-display` (`weight-semibold`, `text-wrap: balance`; break Chinese titles manually with `<br>`); keep body and buttons sans-serif.
- **One primary action, varied rhythm.** Use a specific label ("Download for Mac") in both hero and closing. Contrast a spacious hero with tighter feature sections; never alternate left/right identically.

## Web

```css
.dn-site { position: relative; display: flex; flex-direction: column; min-height: 100%; background: var(--canvas); color: var(--ink); }
.dn-site > * { flex-shrink: 0; }
.dn-site-header { position: sticky; top: 0; z-index: var(--z-sticky); display: flex; align-items: center; gap: var(--space-6); height: var(--toolbar-height); padding: 0 var(--page-margin); border-bottom: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-site-header.is-floating { top: var(--space-4); height: var(--toolbar-height); margin: var(--space-4) var(--page-margin) calc(-1 * (var(--toolbar-height) + var(--space-4))); padding: 0 var(--space-3) 0 var(--space-6); border: var(--stroke-line) solid var(--glass-stroke); border-radius: var(--radius-full); background: var(--glass-fill); box-shadow: var(--shadow-glass); -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate)); }
@media (prefers-reduced-transparency: reduce) { .dn-site-header.is-floating { background: var(--surface-raised); -webkit-backdrop-filter: none; backdrop-filter: none; } }
.dn-site-mark { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink); font: var(--weight-semibold) var(--type-headline-size)/1 var(--font-serif); text-decoration: none; }
.dn-site-nav { display: flex; align-items: center; gap: var(--space-5); margin-left: auto; }
.dn-site-nav a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-site-nav a[aria-current="page"] { color: var(--ink); }
@media (hover: hover) { .dn-site-nav a:hover { color: var(--ink); } }
.dn-hero { container-type: inline-size; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); min-height: min(100svh, 760px); }
.dn-hero-copy { display: grid; align-content: center; justify-items: start; gap: var(--space-6); padding: var(--space-16) var(--space-6) var(--space-12) calc(var(--page-margin) + var(--space-5)); }
.dn-hero-title { margin: 0; font: var(--weight-semibold) clamp(var(--type-display-size), 4cqi, calc(var(--type-display-size) * 1.3))/1.2 var(--font-display); letter-spacing: -0.01em; text-wrap: balance; }
.dn-hero-lede { max-width: 24em; margin: 0; color: var(--ink-secondary); font: var(--type-prose); }
.dn-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-top: var(--space-2); }
.dn-hero-art { margin: 0; overflow: hidden; background: var(--canvas); }
.dn-hero-art img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: left top; }
.dn-hero-art .is-dark { display: none; }
[data-theme="dark"] .dn-hero-art .is-light { display: none; }
[data-theme="dark"] .dn-hero-art .is-dark { display: block; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .dn-hero-art .is-light { display: none; } :root:not([data-theme="light"]) .dn-hero-art .is-dark { display: block; } }
.dn-section { width: min(100% - 2 * var(--page-margin), var(--wide-max)); margin: var(--space-16) auto 0; }
.dn-section-title { max-width: 16em; margin: 0 0 var(--space-3); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-section-text { max-width: 30em; margin: 0 0 var(--space-8); color: var(--ink-secondary); font: var(--type-prose); }
.dn-shot { height: clamp(360px, 60svh, 560px); overflow: hidden; border: var(--stroke-line) solid var(--line); border-bottom: 0; border-radius: var(--radius-lg) var(--radius-lg) 0 0; background: var(--surface); }
.dn-shot > .dn-app { height: 100%; }
.dn-site-menu { display: none; }
.dn-closing { display: grid; justify-items: start; gap: var(--space-5); width: min(100% - 2 * var(--page-margin), var(--wide-max)); margin: var(--space-16) auto; }
.dn-site-footer { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-5); margin-top: auto; padding: var(--space-6) max(var(--page-margin), (100% - var(--wide-max)) / 2); border-top: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-site-footer a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: inherit; }
@media (max-width: 960px) { .dn-site-nav a { display: none; } .dn-site-menu { display: inline-flex; margin-right: calc(var(--space-2) * -1); } .dn-hero { grid-template-columns: minmax(0, 1fr); } .dn-hero-art { order: -1; height: 50svh; } .dn-hero-copy { padding-top: var(--space-8); } }
@media (max-width: 760px) { .dn-hero-actions { flex-direction: column; align-items: stretch; justify-self: stretch; } .dn-hero-title { font-size: clamp(var(--type-title-size), 8.4cqi, var(--type-display-size)); } }
```

Hero with floating glass header, left-aligned display serif copy, and full-bleed art:

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header is-floating">
    <a class="dn-site-mark" href="#">acme</a>
    <nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a><a href="#">Changelog</a><a href="#">Pricing</a></nav>
    <button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button>
  </header>
  <section class="dn-hero">
    <div class="dn-hero-copy">
      <h2 class="dn-hero-title">Write the thought down.<br>It shapes itself.</h2>
      <p class="dn-hero-lede">Structure forms as you type, so everything is ready when you look for it.</p>
      <div class="dn-hero-actions"><button class="dn-button is-primary is-lg" type="button">Download for Mac</button><button class="dn-button is-plain is-lg" type="button">Open in browser</button></div>
    </div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div>
```

Product shot, closing CTA, and footer (swap placeholders per [Brand Integration](../../../deernova-style/references/foundations/brand.md); Docs/Blog use solid `dn-site-header`):

```html
<div class="dn-site ex-page is-auto" data-density="comfortable">
  <section class="dn-section">
    <h3 class="dn-section-title">Organized as you write.</h3>
    <p class="dn-section-text">Headings, tasks, and quotes take shape while you type—no folders required.</p>
    <div class="dn-shot" data-density="desktop"><div class="dn-app ex-shot">
      <nav class="dn-sidebar" aria-label="Sidebar"><div class="dn-sidebar-section">
        <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span><span class="dn-sidebar-count">128</span></a>
        <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg><span class="dn-sidebar-label">Starred</span><span class="dn-sidebar-count">24</span></a>
      </div></nav>
      <div class="dn-app-main">
        <header class="dn-toolbar"><h4 class="dn-toolbar-title"><span>Home Redesign: Round 2</span></h4></header>
        <div class="dn-app-content"><article class="dn-doc"><h1>Home Redesign: Round 2</h1><p>Five of seven testers missed Archive. Move it beside Trash at the bottom of the sidebar.</p><ul><li>Five checked the More menu first.</li><li>Three mistook Recent for Starred.</li></ul></article></div>
      </div>
    </div></div>
  </section>
  <section class="dn-closing"><h3 class="dn-section-title">Start with today's first note.</h3><button class="dn-button is-primary is-lg" type="button">Download for Mac</button></section>
  <footer class="dn-site-footer"><span>© 2026 Acme</span><a href="#">Privacy</a><a href="#">Terms</a></footer>
</div>
```

### Narrow Viewports & Mobile Web

Below `breakpoint-md`, art moves above copy at 50% height and nav collapses into a menu button; below `breakpoint-sm`, title scales fluidly, buttons stack full-width, and shots switch to mobile screenshots.

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a></nav><button class="dn-icon-button" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <section class="dn-hero">
    <div class="dn-hero-copy"><h2 class="dn-hero-title">Write the thought down.<br>It shapes itself.</h2><p class="dn-hero-lede">Structure forms as you type, so everything is ready when you look for it.</p><div class="dn-hero-actions"><button class="dn-button is-primary is-lg" type="button">Download for Mac</button><button class="dn-button is-plain is-lg" type="button">Open in browser</button></div></div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div></div></div></div>
```

## States

| Case | Behavior |
| --- | --- |
| Font loading | `font-display: swap` fallback to system sans; subset display fonts to title glyphs (< 200 KB) |
| Art loading | Reserve aspect-ratio box in `canvas`; dark theme swaps to inverted dark art |
| Reduced motion / No proof | Freeze animated art on one frame; omit Proof section if no real content exists |

## Don'ts

- Centered hero stack, generic gradients/3D icons/tilted mockups, eyebrows, buzzwords ("Next-gen"), or fine print below CTAs.
- Fabricated metrics, ratings, or logo walls; identical sections, left/right alternation, 3-column icon grids, or 4+ feature sections.
- Carousels, unmuted autoplay video, scroll effects on every block, vague CTAs ("Learn more"), arrowed links, or install commands in the hero.

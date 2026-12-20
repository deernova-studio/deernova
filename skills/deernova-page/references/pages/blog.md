# Blog

Product blog and team essays, split into an index and single-article view. Readers scan dates and titles on the index, then read one unhurried column on the article page. Uses `comfortable` density and full-page scroll.

## Sections

### Post List

| Section | Contents | Required |
| --- | --- | --- |
| Header | Same as [Home](home.md), with Blog marked current | Yes |
| Heading | Display serif "Blog" with optional 1-line lede | Yes |
| Filter | Inline text links (All, Product, Engineering) when 3+ categories exist; no tag cloud | No |
| Posts | Hairline-divided rows: `tabular-nums` date first, display serif title, custom 1-line summary | Yes |
| Pagination | "Older posts" link with shareable page URLs | When many posts |

- Write dedicated 1-line summaries (never truncated body text); skip cover images unless every post genuinely has one.

### Article

| Section | Contents | Required |
| --- | --- | --- |
| Header Area | Display serif title (`--font-display`) above date and author separated by space | Yes |
| Body | `type-prose` column within `content-max`; wider figures with captions below, sans `headline` for `h2` | Yes |
| End | Previous/next post links, 1-line RSS/email subscribe, optional inline "Copy link" | Yes |

## Web

```css
.dn-blog { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-blog-title { margin: 0 0 var(--space-2); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-blog-lede { margin: 0 0 var(--space-6); color: var(--ink-secondary); font: var(--type-prose); }
.dn-blog-filter { display: flex; flex-wrap: wrap; gap: var(--space-5); margin: 0 0 var(--space-4); }
.dn-blog-filter a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-tertiary); font: var(--type-callout); text-decoration: none; }
.dn-blog-filter a[aria-current="page"] { color: var(--ink); }
.dn-posts { margin: 0; padding: 0; list-style: none; }
.dn-post { display: grid; grid-template-columns: 7em minmax(0, 1fr); gap: var(--space-1) var(--space-5); padding: var(--space-5) 0; border-top: var(--stroke-line) solid var(--line); }
.dn-post time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; line-height: var(--type-title-line); }
.dn-post-title { margin: 0; font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-post-title a { color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-post-title a:hover { text-decoration: underline; text-underline-offset: 0.2em; } }
.dn-post-summary { grid-column: 2; margin: 0; color: var(--ink-secondary); font: var(--type-body); }
.dn-blog-more { display: inline-flex; align-items: center; min-height: var(--hit-min); margin-top: var(--space-6); color: var(--ink); font: var(--type-callout); }
.dn-article { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-article h1 { margin: 0 0 var(--space-3); font: var(--weight-semibold) clamp(28px, 4vw, 44px)/1.25 var(--font-display); letter-spacing: var(--type-display-tracking); text-wrap: balance; }
.dn-article .dn-article-meta { display: flex; flex-wrap: wrap; gap: var(--space-4); margin: 0 0 var(--space-10); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-article p { margin: 0 0 1.2em; font: var(--type-prose); }
.dn-article h2 { margin: var(--space-10) 0 var(--space-3); font: var(--type-headline); }
.dn-article figure { margin: var(--space-8) 0; }
.dn-article figcaption { margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-article-end { display: grid; justify-items: start; gap: var(--space-1); margin-top: var(--space-12); padding-top: var(--space-6); border-top: var(--stroke-line) solid var(--line); font: var(--type-callout); }
.dn-article-end a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink); }
@media (max-width: 760px) { .dn-post { grid-template-columns: minmax(0, 1fr); } .dn-post time { line-height: var(--type-footnote-line); } .dn-post-title { margin-top: var(--space-1); } .dn-post-summary { grid-column: 1; } }
```

Post list with date first, display serif title, custom 1-line summary, and hairline dividers:

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a><a href="#" aria-current="page">Blog</a><a href="#">Changelog</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-blog">
    <h2 class="dn-blog-title">Blog</h2><p class="dn-blog-lede">Ideas behind our changes and what we learned building Acme.</p>
    <nav class="dn-blog-filter" aria-label="Categories"><a href="#" aria-current="page">All</a><a href="#">Product</a><a href="#">Engineering</a></nav>
    <ol class="dn-posts">
      <li class="dn-post"><time datetime="2026-11-12">Nov 12</time><h3 class="dn-post-title"><a href="#">Why we removed the stat cards</a></h3><p class="dn-post-summary">Four fewer numbers on home, three more notes above the fold.</p></li>
      <li class="dn-post"><time datetime="2026-10-28">Oct 28</time><h3 class="dn-post-title"><a href="#">Weight compensation in dark mode</a></h3><p class="dn-post-summary">Weight 400 looks heavier on dark paper, so we stepped down by 40.</p></li>
      <li class="dn-post"><time datetime="2026-10-03">Oct 3</time><h3 class="dn-post-title"><a href="#">Before asking users to resolve sync conflicts</a></h3><p class="dn-post-summary">Ninety percent merge cleanly; here is how we ask about the rest.</p></li>
    </ol>
    <a class="dn-blog-more" href="#">Older posts</a>
  </main>
</div>
```

Single article with display serif title, date/author meta, single prose column, and prev/next footer:

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a><a href="#" aria-current="page">Blog</a><a href="#">Changelog</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <article class="dn-article">
    <h1>Why we removed the stat cards</h1><p class="dn-article-meta"><time datetime="2026-11-12">Nov 12, 2026</time><span>Lin Yi</span></p>
    <p>Opening the app used to show four stat cards taking half the screen when users came to find a note.</p>
    <h2>Where the numbers went</h2><p>Total counts moved into sidebar folder badges; "time saved" was cut because it was guesswork.</p>
    <h2>What replaced them</h2><p>Recent notes filled the space—direct opens rose by half and searches fell by a third.</p>
    <footer class="dn-article-end"><a href="#">Previous: Weight compensation in dark mode</a><a href="#">Subscribe via RSS</a></footer>
  </article>
</div>
```

### Narrow Viewports & Mobile Web

On narrow screens, list dates stack above titles, article titles scale via `clamp()`, wide figures return to `content-max`, and body text stays at `type-prose`.

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-blog"><h2 class="dn-blog-title">Blog</h2><ol class="dn-posts">
    <li class="dn-post"><time datetime="2026-11-12">Nov 12</time><h3 class="dn-post-title"><a href="#">Why we removed the stat cards</a></h3><p class="dn-post-summary">Four fewer numbers on home, three more notes above the fold.</p></li>
    <li class="dn-post"><time datetime="2026-10-28">Oct 28</time><h3 class="dn-post-title"><a href="#">Weight compensation in dark mode</a></h3><p class="dn-post-summary">Weight 400 looks heavier on dark paper.</p></li>
  </ol></main>
</div></div></div></div>
```

## States

| Case | Behavior |
| --- | --- |
| No posts / empty category | Hide Blog nav link until published; omit empty categories from the filter row |
| Missing post / image loading | 404 ("This post isn't here") listing 3 recent posts; reserve image aspect ratio to avoid jump |

## Don'ts

- 3-column card grids with meaningless cover images, or truncated excerpts ending in "Read more →".
- Article sidebars, full-bleed article widths, or body text smaller than `type-prose`.
- Floating share bars, scroll-triggered subscribe popups, word-count/read-time blurbs, `·` metadata strings, or infinite scroll.

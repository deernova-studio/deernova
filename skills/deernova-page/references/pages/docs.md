# Docs

Product documentation, help centers, and developer guides. Readers typically land from search and need instant orientation: where they are, what this page solves, and where to go next. Uses `comfortable` density, full-page scroll, and sans-serif body text.

## Sections

Three columns below a [Home](home.md)-style site header:

| Section | Contents | Required |
| --- | --- | --- |
| Header | Wordmark, search (`⌘K`), version picker (if multi-version), optional theme toggle | Yes |
| Left Nav | Docs tree (max 2 levels), active page marked `fill-selected`; `sidebar-width`, sticky scroll | Yes |
| Title Area | Display serif `h1` (`--font-display`) matching nav label + 1-line summary; no eyebrow | Yes |
| Body | Max width `content-max`; `h2` sections, copyable code, callouts via [Banner](../../../deernova-style/references/components/banner.md) | Yes |
| On-Page TOC | `h2`/`h3` headings tracking scroll; omit if fewer than 3 `h2` headings | No |
| Pager | Titled Previous / Next links + optional last-updated date | Yes |

- Keep left-nav headings icon-free and collapse inactive groups.
- Ignore `#` comments inside code blocks when building the TOC; show hover anchor links on headings and set `scroll-padding-top` for the sticky header.

## Web

```css
.dn-docs-search { width: min(100%, 280px); }
.dn-docs { display: grid; grid-template-columns: var(--sidebar-width) minmax(0, 1fr) 200px; align-items: start; gap: var(--grid-gutter); padding-inline: var(--page-margin); }
.dn-docs-nav { position: sticky; top: var(--toolbar-height); display: flex; flex-direction: column; gap: var(--row-gap); max-height: calc(100dvh - var(--toolbar-height)); overflow-y: auto; padding: var(--space-6) 0; }
.dn-docs-nav .dn-sidebar-heading { cursor: default; }
.dn-docs-main { width: 100%; min-width: 0; max-width: var(--content-max); margin-inline: auto; padding: var(--space-8) 0 var(--space-12); }
.dn-docs-main h1 { margin: 0 0 var(--space-3); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); text-wrap: balance; }
.dn-docs-main > .dn-docs-lede { margin: 0 0 var(--space-8); color: var(--ink-secondary); font: var(--type-body); }
.dn-docs-main h2 { margin: var(--space-10) 0 var(--space-3); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); }
.dn-docs-main > p { margin: 0 0 var(--space-4); font: var(--type-body); }
.dn-docs-main :is(h1, h2) + .dn-code { margin-top: var(--space-4); }
.dn-docs-main h3 { margin: var(--space-6) 0 var(--space-2); font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-docs-main > ul { display: grid; gap: var(--space-1); margin: 0 0 var(--space-4); padding-left: 1.25em; font: var(--type-body); }
.dn-docs-main > .dn-code { margin-bottom: var(--space-4); }
.dn-docs-main > .dn-banner { margin: var(--space-2) 0 var(--space-6); }
.dn-docs-main > p.dn-docs-updated { margin: var(--space-10) 0 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-docs-updated + .dn-docs-pager { margin-top: var(--space-4); }
.dn-docs-menu, .dn-docs-search-button, .dn-docs-toc-fold { display: none; }
.dn-docs-toc-fold { margin: calc(var(--space-5) - var(--space-8)) 0 var(--space-8); }
.dn-docs-toc-fold > div { display: grid; padding-top: var(--space-2); }
.dn-docs-toc-fold a { display: flex; align-items: center; min-height: var(--hit-min); padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-docs-toc-fold a[aria-current="true"] { border-left-color: var(--ink); color: var(--ink); }
.dn-docs-toc { position: sticky; top: var(--toolbar-height); display: grid; gap: 0; padding: var(--space-8) 0; font: var(--type-footnote); }
.dn-docs-toc p { margin: 0 0 var(--space-2); color: var(--ink); }
.dn-docs-toc a { display: flex; align-items: center; min-height: max(var(--hit-min), var(--type-footnote-line) + var(--space-2)); padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); text-decoration: none; }
.dn-docs-toc a.is-sub { padding-left: var(--space-6); }
.dn-docs-toc a[aria-current="true"] { border-left-color: var(--ink); color: var(--ink); }
@media (hover: hover) { .dn-docs-toc a:hover { color: var(--ink); } }
.dn-docs-pager { display: grid; grid-template-columns: 1fr 1fr; gap: var(--card-gap); margin-top: var(--space-12); padding-top: var(--space-6); border-top: var(--stroke-line) solid var(--line); }
.dn-docs-pager a { display: grid; gap: 2px; color: var(--ink); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); text-decoration: none; }
.dn-docs-pager a span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-docs-pager a:last-child { text-align: end; }
@media (max-width: 1120px) { .dn-docs { grid-template-columns: var(--sidebar-width) minmax(0, 1fr); } .dn-docs-toc { display: none; } .dn-docs-toc-fold { display: block; } }
@media (max-width: 960px) { .dn-docs { grid-template-columns: minmax(0, 1fr); } .dn-docs-nav { display: none; } .dn-docs-menu { display: inline-flex; margin-right: calc(var(--space-4) * -1); margin-left: calc(var(--space-2) * -1); } }
@media (max-width: 760px) { .dn-docs-search { display: none; } .dn-docs-search-button { display: inline-flex; margin: 0 calc(var(--space-2) * -1) 0 auto; } .dn-docs-search-button ~ .dn-site-nav { display: none; } .dn-docs-pager { grid-template-columns: minmax(0, 1fr); } .dn-docs-pager a:last-child { text-align: start; } }
```

Three-column docs layout with titled prev/next pager:

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header">
    <button class="dn-icon-button dn-docs-menu" type="button" aria-label="Docs navigation"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button>
    <a class="dn-site-mark" href="#">acme</a>
    <label class="dn-input-group dn-docs-search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search docs" aria-label="Search docs"><kbd class="dn-input-kbd">⌘K</kbd></label>
    <button class="dn-icon-button dn-docs-search-button" type="button" aria-label="Search docs"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
    <nav class="dn-site-nav" aria-label="Primary"><a href="#">Changelog</a><a href="#">GitHub</a></nav>
  </header>
  <div class="dn-docs ex-docs">
    <nav class="dn-docs-nav" aria-label="Docs navigation">
      <p class="dn-sidebar-heading">Getting Started</p><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Installation</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Sync &amp; Backup</span></a>
      <p class="dn-sidebar-heading">Writing</p><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Blocks &amp; Formatting</span></a><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Databases</span></a>
    </nav>
    <article class="dn-docs-main">
      <h1>Sync &amp; Backup</h1><p class="dn-docs-lede">Keep notes consistent across devices and preserve every edit.</p>
      <details class="dn-activity dn-docs-toc-fold"><summary>On this page<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary><div><a href="#ex-turn-on" aria-current="true">Turn on sync</a><a href="#ex-conflict">Resolving conflicts</a><a href="#ex-restore">Restore older versions</a></div></details>
      <h2 id="ex-turn-on">Turn on sync</h2><p>Enable iCloud sync under Settings › Account while you continue editing.</p>
      <div class="dn-code"><div class="dn-code-header">shell<button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg>Copy</button></div><pre><code>deernova sync status</code></pre></div>
      <h2 id="ex-conflict">Resolving conflicts</h2><p>Acme keeps both versions inline when two devices edit the same paragraph.</p>
      <ul><li>Different paragraphs: merged automatically.</li><li>Same paragraph: shown side by side to pick or merge.</li></ul>
      <div class="dn-banner"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg><div class="dn-banner-text"><p class="dn-banner-title">Works offline too</p><p class="dn-banner-body">Changes sync on reconnect without overwriting other edits.</p></div></div>
      <h2 id="ex-restore">Restore older versions</h2><p>Every note keeps 30 days of snapshots under Version History.</p>
      <h3 id="ex-restore-deleted">Recover deleted notes</h3><p>Deleted notes remain in Trash for 30 days.</p>
      <p class="dn-docs-updated">Last updated: Nov 18</p>
      <nav class="dn-docs-pager" aria-label="Pagination"><a href="#"><span>Previous</span>Installation</a><a href="#"><span>Next</span>Shortcuts</a></nav>
    </article>
    <nav class="dn-docs-toc" aria-label="On this page">
      <p>On this page</p><a href="#ex-turn-on" aria-current="true">Turn on sync</a><a href="#ex-conflict">Resolving conflicts</a><a href="#ex-restore">Restore older versions</a><a class="is-sub" href="#ex-restore-deleted">Recover deleted notes</a>
    </nav>
  </div>
</div>
```

### Narrow Viewports & Mobile Web

Below 1120px, the right TOC moves below the title as `.dn-docs-toc-fold`. Below `breakpoint-md`, the left nav moves into a drawer that scrolls the active item into view. Below `breakpoint-sm`, search becomes an icon button, pager links stack, and code blocks scroll horizontally inside themselves.

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><button class="dn-icon-button dn-docs-menu" type="button" aria-label="Docs navigation"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><a class="dn-site-mark" href="#">acme</a><button class="dn-icon-button dn-docs-search-button" type="button" aria-label="Search docs"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button></header>
  <div class="dn-docs"><article class="dn-docs-main">
    <h1>Sync &amp; Backup</h1><p class="dn-docs-lede">Keep notes consistent across devices and preserve every edit.</p>
    <details class="dn-activity dn-docs-toc-fold"><summary>On this page<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary></details>
    <h2>Turn on sync</h2><p>Enable iCloud sync under Settings › Account.</p>
  </article></div>
</div></div></div></div>
```

## States

| Case | Behavior |
| --- | --- |
| Missing page | 404 ("This page isn't here anymore") with search and docs home link, or redirect if moved |
| Empty search | "No results for \"Quarterly budget\"" above 3–5 popular pages |
| Older version / Copy | Top [Banner](../../../deernova-style/references/components/banner.md) linking to latest; copy button briefly flips to "Copied" without toast |

## Don'ts

- Nav deeper than 2 levels, colored nav icons, or bold-only active states.
- Breadcrumbs, tags, reading-time badges, or "Beginner friendly" labels above the title.
- Full-bleed prose width, serif body copy, or an on-page TOC with fewer than 3 `h2` headings.
- Untitled "Previous / Next" links, "Was this helpful?" emoji rows, or dead-end 404 pages.

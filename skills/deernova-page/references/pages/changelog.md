# Changelog

Release-by-release record of what changed. Unlike the [Blog](blog.md), it skips storytelling and orders entries by version so readers can see what shipped or whether a bug is fixed.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Header | Site header with Changelog marked current; same as [Home](home.md) | Yes |
| Heading | Display serif "Changelog" with a plain "Subscribe (RSS)" button on the right | Yes |
| Releases | Newest first; sticky version + date rail on the left, release details on the right | Yes |
| Release | Display serif highlight heading, 1–2 sentences, optional shot; Added / Improved / Fixed lists | Yes |
| Pagination | "Older releases" link at the end with its own URL | When many releases |

- Anchor each release (`#v0.4.0`) from its version number and write user-visible outcomes (linking docs where useful), never internal refactor jargon.
- Omit headings/paragraphs on fix-only patch releases; update this page every time you ship.

## Web

```css
.dn-changelog { width: min(100% - 2 * var(--page-margin), 10em + var(--grid-gutter) + var(--content-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-changelog-head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); margin-bottom: var(--space-8); }
.dn-changelog-head h2 { margin: 0; font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-changelog-head > :last-child { margin-left: auto; }
.dn-changelog-head > .dn-button.is-plain { margin-right: calc(var(--button-padding-x-sm) * -1); }
.dn-release { display: grid; grid-template-columns: 10em minmax(0, var(--content-max)); gap: var(--space-2) var(--grid-gutter); padding: var(--space-8) 0; border-top: var(--stroke-line) solid var(--line); }
.dn-release-meta { position: sticky; top: calc(var(--toolbar-height) + var(--space-4)); align-self: start; display: grid; gap: 2px; }
.dn-release-meta a { color: var(--ink); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); font-variant-numeric: tabular-nums; text-decoration: none; }
.dn-release-meta time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-release h3 { margin: 0 0 var(--space-3); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); text-wrap: balance; }
.dn-release p { margin: 0 0 var(--space-5); color: var(--ink-secondary); font: var(--type-prose); }
.dn-release h4 { margin: var(--space-5) 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-release ul { margin: 0; padding-left: 1.2em; font: var(--type-body); }
.dn-release li + li { margin-top: var(--space-1); }
.dn-release > div > :first-child { margin-top: 0; }
@media (max-width: 960px) { .dn-release { grid-template-columns: minmax(0, 1fr); } .dn-release-meta { position: static; display: flex; gap: var(--space-3); align-items: baseline; } }
```

Sticky version and date rail on the left; highlight heading and categorized lists on the right:

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a><a href="#" aria-current="page">Changelog</a><a href="#">Pricing</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-changelog">
    <div class="dn-changelog-head"><h2>Changelog</h2><button class="dn-button is-plain is-sm" type="button">Subscribe (RSS)</button></div>
    <section class="dn-release" id="ex-v0-4-0">
      <div class="dn-release-meta"><a href="#ex-v0-4-0">0.4.0</a><time datetime="2026-11-14">Nov 14</time></div>
      <div>
        <h3>Buttons now compress softly on press</h3>
        <p>Only the background scales while labels stay crisp, springing back on release. List rows and menus stay still.</p>
        <h4>Added</h4><ul><li>Appearance settings now include a dark-mode contrast control.</li></ul>
        <h4>Improved</h4><ul><li>Text stays crisp in dark mode with weight stepped down by 40.</li></ul>
        <h4>Fixed</h4><ul><li>Chat pane extended 5px past the composer edge on the right.</li></ul>
      </div>
    </section>
    <section class="dn-release" id="ex-v0-3-16">
      <div class="dn-release-meta"><a href="#ex-v0-3-16">0.3.16</a><time datetime="2026-11-09">Nov 9</time></div>
      <div><h4>Fixed</h4><ul><li>Form errors had low contrast in dark mode.</li><li>Long sidebar titles clipped mid-line.</li></ul></div>
    </section>
  </main>
</div>
```

### Narrow Viewports & Mobile Web

Below `breakpoint-md`, version and date unstick inline above each release; screenshots fill the content column.

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a></nav><button class="dn-icon-button" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-changelog">
    <div class="dn-changelog-head"><h2>Changelog</h2><button class="dn-button is-plain is-sm" type="button">Subscribe (RSS)</button></div>
    <section class="dn-release" id="ex-m-v040"><div class="dn-release-meta"><a href="#ex-m-v040">0.4.0</a><time datetime="2026-11-14">Nov 14</time></div><div><h3>Buttons now compress softly on press</h3><p>Only the background scales while labels stay crisp.</p><h4>Fixed</h4><ul><li>Chat pane extended 5px past the composer edge.</li></ul></div></section>
  </main>
</div></div></div></div>
```

## States

| Case | Behavior |
| --- | --- |
| No releases / pulled | Hide page until first release; pulled entries stay with a "Pulled" [Tag](../../../deernova-style/references/components/tag.md), reason, and replacement |
| Security / in-app jump | List security fixes first under Fixed with scope; in-app update links scroll straight to the matching anchor |

## Don'ts

- Blog-style backstories, "We're thrilled to announce" intros, large release art, or colorful `NEW` / `FIX` badges.
- Vague or internal wording ("Performance improvements", "Bug fixes", "Refactored renderer").
- Oldest releases first, missing anchors, or in-app-only notices with no web archive.

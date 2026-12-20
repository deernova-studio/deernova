# Shared Read-Only Page

Public view of a shared note, doc, or board opened by visitors without an account. Lead with the content; push branding to the footer.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Top bar | Leading sharer/space ("Shared by Lin Yi") and one trailing action ("Copy to my notes" or "Open in Acme"); no sidebar or nav | Yes |
| Content | Read-only shared item in `comfortable` layout up to `content-max`; heading in `--font-display` | Yes |
| Updated date | One line below title ("Updated Nov 14") | Yes |
| Footer | Left-aligned line inside the prose column ("Made with Acme") linking home—the only brand placement | Yes |

- **Content above the fold.** Never add top signup banners, mid-read popups, or signed-out comments/likes/outlines.
- Set `og:title`, `og:description`, and `og:image` from the shared item's title and opening lines; revoking the link disables the page immediately.

## Web

```css
.dn-share-bar { display: flex; align-items: center; gap: var(--space-3); height: var(--toolbar-height); padding: 0 var(--page-margin); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-share-bar > :last-child { margin-left: auto; }
.dn-share-avatar { display: grid; place-items: center; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); }
.dn-share-foot { width: min(100% - 2 * var(--page-margin), var(--content-max)); margin: 0 auto; padding: var(--space-8) 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-share-foot a { color: inherit; }
.dn-share-short { display: none; }
@media (max-width: 480px) {
  .dn-share-long { display: none; }
  .dn-share-short { display: inline; }
}
```

Prose uses `.dn-article` from [Blog](blog.md):

```html
<div class="dn-site ex-page is-tall" data-density="comfortable">
  <header class="dn-share-bar"><span class="dn-share-avatar" aria-hidden="true">L</span>Shared by Lin Yi<button class="dn-button is-sm" type="button"><span class="dn-share-long">Copy to my notes</span><span class="dn-share-short">Open</span></button></header>
  <article class="dn-article">
    <h1>A Weekend in Hangzhou</h1>
    <p class="dn-article-meta"><time datetime="2026-11-14">Updated Nov 14</time></p>
    <p>Two unhurried days: one in the hills, one at the museum.</p>
    <h2>Saturday: Longjing to Jiuxi</h2>
    <p>Arrive before nine while the tea terraces are quiet, have lunch in Manjuelong, and walk back along the stream.</p>
  </article>
  <footer class="dn-share-foot"><a href="#">Made with Acme</a></footer>
</div>
```

### Narrow Screens & Mobile Web

- Top bar keeps only the sharer name and "Open"; content keeps `page-margin` gutters with internal horizontal scroll on wide tables/images.

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
      <header class="dn-share-bar"><span class="dn-share-avatar" aria-hidden="true">L</span>Lin Yi<button class="dn-button is-sm" type="button">Open</button></header>
      <article class="dn-article"><h1>A Weekend in Hangzhou</h1><p class="dn-article-meta"><time datetime="2026-11-14">Updated Nov 14</time></p><p>Arrive at Longjing before nine, lunch in Manjuelong, and walk back along Jiuxi.</p></article>
    </div></div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Link disabled | Full-page "This link has been turned off" + "Ask the owner to share it again"; hide title |
| Password required | Single password field + "View" under "Lin Yi shared a protected note" |
| Restricted access | "Sign in to view", returning directly here after auth |
| Deleted | "This note was deleted" with no actions |
| Viewer is author | Top-bar button switches to "Edit" and opens the app |

## Don'ts

- Insert signup banners above content, pop up signup/download prompts mid-read, or show app nav/sidebars.
- Let large brand marks overshadow shared content, render generic link previews ("Acme - Smart Notes"), or redirect revoked links to home.

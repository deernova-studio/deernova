# Feed

Reverse-chronological stream of short posts—text, photos, links—with reply, repost, and like. Built for calm reading, keeping scroll position, and clean stopping points. Full-screen vertical video: [Video Feed](video-feed.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Navigation | Home, Search, Notifications, Messages, Bookmarks, Profile; bottom Compose link unless top compose row is shown | Yes |
| Toolbar | "Home" title and For You / Following source switch | Yes |
| Compose row | Top row: avatar + "Write something", expanding on focus; published post inserts at top | Yes |
| New-posts pill | Floating "12 new posts" pill at top; click inserts posts and scrolls to top | Yes |
| Post | Large [avatar](../../../deernova-style/references/components/avatar.md), name, handle, time, body, media or link card, action row with counts | Yes |
| Aside | Wide screens: Search, Trending, People to follow, footer links | No |

- **Single `content-max` column.** Hairline dividers between posts—never cards.
- **No auto-insertion.** Hold incoming posts behind the top pill; preserve scroll position across refresh, back, and tab switches.
- **Avatars are the sole large graphic.** `weight-medium` `ink` name; `ink-tertiary` handle and time separated by space, never middots.
- **Indigo for links only.** `@mentions`, `#topics`, and URLs use `link`; all else stays monochrome.
- **Quiet action row.** Five evenly spaced `ink-tertiary` controls; liking fills heart in `ink` with no confetti or red fill; abbreviate counts (`12.4k`) with exact numbers in tooltip.
- **Respect media aspect ratios.** Single image caps at 60% viewport height; 2–4 form a grid opening [Gallery](gallery.md); fold text past 8 lines behind "Show more".
- **Reachable footer.** Place About, Help, Privacy in the right aside during infinite scroll.

## Web

Shared avatar and post classes for community pages; narrow/mobile rules follow below.

```css
.dn-feed-page { display: grid; grid-template-columns: minmax(0, var(--content-max)) 240px; justify-content: center; align-items: start; gap: var(--space-8); }
.dn-feed { position: relative; min-width: 0; }
.dn-feed-new { position: sticky; top: var(--space-3); z-index: 1; display: flex; justify-content: center; padding: var(--space-3) 0 0; pointer-events: none; }
.dn-feed-new > .dn-button { box-shadow: var(--shadow-float); pointer-events: auto; }
.dn-feed-compose { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-3); padding: var(--space-3) 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-feed-compose > input { min-width: 0; padding: 0; border: 0; background: transparent; color: var(--ink); font: var(--type-body); outline: none; }
.dn-feed-compose > input::placeholder { color: var(--ink-tertiary); }
.dn-entry { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--space-3); padding: var(--space-4) 0 var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
.dn-entry-avatar { display: grid; place-items: center; width: var(--button-height-md); height: var(--button-height-md); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); }
.dn-entry-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--space-2); }
.dn-entry-name { color: var(--ink); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-entry-meta { color: var(--ink-tertiary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-entry-head > .dn-icon-button { margin-left: auto; }
.dn-entry-text { margin: 2px 0 0; color: var(--ink); font: var(--type-body); }
.dn-entry-text a { color: var(--link); text-decoration: none; }
.dn-entry-media { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; margin-top: var(--space-3); overflow: hidden; border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); }
.dn-entry-media > img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }
.dn-entry-media > img:only-child { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
.dn-entry-link { display: grid; gap: 2px; margin-top: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); color: var(--ink); text-decoration: none; }
.dn-entry-link > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-entry-actions { display: flex; gap: var(--space-10); margin: var(--space-2) calc(var(--space-2) * -1) 0; }
.dn-entry-action.is-end { margin-left: auto; }
.dn-entry-action { display: inline-flex; align-items: center; gap: var(--gap-inline); height: var(--button-height-md); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: transparent; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-footnote-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; cursor: pointer; }
@media (hover: hover) { .dn-entry-action:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-entry-action[aria-pressed="true"] { color: var(--ink); }
.dn-entry-action[aria-pressed="true"] .dn-icon { fill: currentColor; }
.dn-feed-aside { position: sticky; top: var(--space-3); display: grid; gap: var(--space-5); }
.dn-feed-aside h3 { margin: 0 0 var(--space-2); font: var(--type-headline); }
.dn-trends { display: grid; gap: var(--space-3); margin: 0; padding: 0; list-style: none; }
.dn-trends a { display: grid; color: var(--link); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-decoration: none; }
.dn-trends a > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-feed-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--space-3); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-feed-foot > a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: inherit; text-decoration: none; }
/* Narrow-only: bottom destination bar and round compose button. */
.dn-feed-main { position: relative; }
.dn-feed-tabs, .dn-feed-fab { display: none; }
.dn-feed-tabs { flex: none; justify-content: space-around; padding: var(--space-1) var(--page-margin) env(safe-area-inset-bottom); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-feed-tabs > a { position: relative; display: grid; place-items: center; width: var(--hit-min); height: var(--hit-min); color: var(--ink-tertiary); }
.dn-feed-tabs > a[aria-current="page"] { color: var(--ink); }
.dn-feed-tabs .dn-badge { position: absolute; top: 2px; left: calc(50% + 2px); }
.dn-feed-fab { position: absolute; right: var(--page-margin); bottom: calc(var(--hit-min) + var(--space-6) + env(safe-area-inset-bottom)); z-index: var(--z-sticky); place-items: center; width: 52px; height: 52px; border: 0; border-radius: var(--radius-full); background: var(--ink); color: var(--canvas); box-shadow: var(--shadow-float); cursor: pointer; }
@media (max-width: 1120px) {
  .dn-feed-page { grid-template-columns: minmax(0, var(--content-max)); }
  .dn-feed-aside { display: none; }
}
@media (max-width: 760px) {
  .dn-feed-compose { display: none; }
  .dn-entry-actions { gap: var(--gap-stack); margin-inline: calc(var(--space-1) * -1); }
  .dn-entry-action { padding: 0 var(--space-1); }
  .dn-feed-tabs { display: flex; }
  .dn-feed-fab { display: grid; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <nav class="dn-sidebar" aria-label="Navigation">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span><span class="dn-sidebar-count">3</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">Messages</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Profile</span></a>
    </div>
  </nav>
  <div class="dn-app-main dn-feed-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>Home</span></h2>
      <div class="dn-toolbar-actions"><div class="dn-segmented" role="group" aria-label="Source"><button type="button" aria-pressed="true">For You</button><button type="button" aria-pressed="false">Following</button></div></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-feed-page">
        <div class="dn-feed">
          <div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">M</span><input type="text" placeholder="Write something" aria-label="Write something"><button class="dn-button is-primary is-sm" type="button" disabled>Post</button></div>
          <div class="dn-feed-new"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-up"/></svg>12 new posts</button></div>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">A</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">@alexchen</span><span class="dn-entry-meta">12m</span><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">Week two numbers: people missing "Archive" dropped from 5/7 to 1/7 after moving it to the sidebar footer. <a href="#">#designreview</a></p>
              <a class="dn-entry-link" href="#">Changelog: 0.4.0<span>example.com</span></a>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="Repost, 8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="Like, 132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button><button class="dn-entry-action is-end" type="button" aria-label="Bookmark"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">S</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">@sampark</span><span class="dn-entry-meta">1h</span><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">Walked the ridge trail before nine while it was still quiet. Thanks <a href="#">@mayalin</a> for the route.</p>
              <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="Terraced tea fields along the trail"></div>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 6"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>6</button><button class="dn-entry-action" type="button" aria-label="Repost, 2"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>2</button><button class="dn-entry-action" type="button" aria-pressed="false" aria-label="Like, 12.4k"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>12.4k</button><button class="dn-entry-action is-end" type="button" aria-label="Bookmark"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
        </div>
        <aside class="dn-feed-aside" aria-label="Sidebar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search" aria-label="Search"></label>
          <section>
            <h3>Trending</h3>
            <ul class="dn-trends">
              <li><a href="#">#designreview<span>1,284 posts</span></a></li>
              <li><a href="#">#weekendwalk<span>862 posts</span></a></li>
              <li><a href="#">#darkmode<span>311 posts</span></a></li>
            </ul>
          </section>
          <nav class="dn-feed-foot" aria-label="Footer"><a href="#">About</a><a href="#">Help</a><a href="#">Privacy</a><span>© 2026 Acme</span></nav>
        </aside>
      </div>
    </div>
    <button class="dn-feed-fab" type="button" aria-label="New post"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <nav class="dn-feed-tabs" aria-label="Navigation">
      <a href="#" aria-current="page" aria-label="Home"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></a>
      <a href="#" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></a>
      <a href="#" aria-label="Notifications, 3 new"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge" aria-hidden="true">3</span></a>
      <a href="#" aria-label="Messages"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg></a>
      <a href="#" aria-label="Profile"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></a>
    </nav>
  </div>
</div>
```

### Narrow & Mobile Web

- Drop aside; nav becomes `dn-feed-tabs` at bottom, compose becomes `dn-feed-fab` bottom-right.
- Full-width feed with `page-margin` gutters; avatar stays `is-lg`; toolbar collapses on scroll down.

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Two columns: system sidebar + `content-max` centered feed; toolbar segmented picker switches For You / Following (`⌘N` post, `⌘R` reload).
- `J`/`K` step posts, `L` likes, `R` replies; active row highlights with `fill-selected`.

```swift
NavigationSplitView {
    List(selection: $section) { ForEach(Section.allCases) { Label($0.title, systemImage: $0.symbol) } }
} detail: {
    ScrollViewReader { proxy in
        List(feed.posts) { PostRow(post: $0).frame(maxWidth: Deernova.contentMax) }
            .listStyle(.plain)
            .overlay(alignment: .top) { if feed.newCount > 0 { NewPostsButton(count: feed.newCount) { feed.insertNew(); proxy.scrollTo(feed.posts.first?.id) } } }
    }
    .toolbar {
        ToolbarItem(placement: .principal) { Picker("Source", selection: $source) { Text("For You").tag(Source.forYou); Text("Following").tag(Source.following) }.pickerStyle(.segmented) }
        ToolbarItem { Button("Post", systemImage: "square.and.pencil", action: compose).keyboardShortcut("n") }
    }
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Navigation">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span><span class="dn-sidebar-count">3</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">Messages</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Home</span><div class="dn-segmented" role="group" aria-label="Source"><button type="button" aria-pressed="true">For You</button><button type="button" aria-pressed="false">Following</button></div></div>
    <div class="ex-mac-body">
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">A</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">12m</span></div>
          <p class="dn-entry-text">People missing "Archive" dropped from 5/7 to 1/7. <a href="#">#designreview</a></p>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="Repost, 8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="Like, 132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
        </div>
      </article>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">S</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">1h</span></div>
          <p class="dn-entry-text">Walked the ridge trail before nine while it was still quiet. Thanks <a href="#">@mayalin</a>.</p>
          <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="Terraced tea fields along the trail"></div>
        </div>
      </article>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Bottom system tab bar + separate prominent glass compose button; For You / Following also switches by swipe.
- Bars minimize on scroll down; pull-to-refresh only on user pull; long-press for Copy, Not interested, Block, Report.

```swift
TabView {
    Tab("Home", systemImage: "house") {
        NavigationStack {
            List(feed.posts) { PostRow(post: $0) }
                .listStyle(.plain)
                .refreshable { await feed.reload() }
                .safeAreaInset(edge: .top) { SourcePicker(source: $source) }
        }
    }
    Tab("Search", systemImage: "magnifyingglass", role: .search) { SearchView() }
    Tab("Notifications", systemImage: "bell") { NotificationsView() }.badge(3)
    Tab("Profile", systemImage: "person") { ProfileView() }
}
.tabBarMinimizeBehavior(.onScrollDown)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="dn-segmented" role="group" aria-label="Source"><button type="button" aria-pressed="true">For You</button><button type="button" aria-pressed="false">Following</button></div>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">A</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">12m</span></div>
          <p class="dn-entry-text">People missing "Archive" dropped from 5/7 to 1/7. <a href="#">#designreview</a></p>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="Repost, 8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="Like, 132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button></div>
        </div>
      </article>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">S</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">1h</span></div>
          <p class="dn-entry-text">Walked the ridge trail before nine while it was still quiet.</p>
          <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="Terraced tea fields along the trail"></div>
        </div>
      </article>
    </div>
    <div class="ex-ios-dock">
      <div class="dn-glass dn-glass-group" role="group" aria-label="Tab bar">
        <button class="dn-glass-button" type="button" aria-label="Home" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Notifications"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Profile"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></button>
      </div>
      <button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="New post"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg></button>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Empty Following | [Empty state](../../../deernova-style/references/components/empty-state.md) "Follow a few people to see their posts here" + suggested accounts with "Follow" |
| Loading / Error | 2–3 [skeletons](../../../deernova-style/references/components/skeleton.md) at list end; failure shows inline "Couldn't load" + "Retry" |
| New posts | Floating "12 new posts" pill at top; never shift reading position |
| Deleted post | Inline muted "This post was deleted by the author", keeping thread slot |
| Sensitive media | Blurred image with "May be sensitive" + "View"; keep post visible |
| Offline | Top [banner](../../../deernova-style/references/components/banner.md) "Offline — showing cached posts"; queued posts send on reconnect |

## Don'ts

- Auto-inserting new posts at top or resetting scroll on return.
- Wrapping posts in shadowed cards with wide gaps.
- Unabbreviated counts (`12,384`) or red hearts with particle bursts.
- Middot-joined metadata or stacked verification and tier badges.
- Unlabeled ads styled identically to organic posts.
- Infinite scroll pushing footer links out of reach.

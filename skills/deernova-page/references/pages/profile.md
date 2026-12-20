# Profile

A member's community page: identity, posts, and follow status. One layout serves visitors ("Follow") and owners ("Edit Profile").

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Header | Avatar, name, handle, bio, location, link, join date, Following / Followers counts | Yes |
| Primary actions | Visitor: "Follow" ("Following" → hover "Unfollow") + "Message"; Owner: "Edit Profile". Overflow: Share, Block, Report | Yes |
| Relationship | "Follows you" tag beside name; mutuals line ("Followed by Maya Lin, Alex Chen") | Conditional |
| Tabs | Posts, Replies, Videos, Likes (Likes visible to owner only) | Yes |
| Pinned | Single post pinned at top of Posts tab marked "Pinned" | No |
| Content | Posts/replies follow [Feed](feed.md); Videos use a 3-column 9:16 grid with play counts bottom-left | Yes |

- **No poster-style header.** No cover banners, gradients, or badge walls—type scale handles hierarchy.
- **Single `content-max` column.** Matches the feed width so navigating from a stream keeps the eye anchored.
- **Clickable counts.** Semibold numbers with `ink-secondary` labels open follower/following lists.
- **Indigo links only.** Bio links, `@mentions`, and `#topics` use `link`; separate metadata with space, never middots.
- **Same layout for self and visitors.** Owner view only adds "Edit Profile", the private "Likes" tab, and "View as visitor".

## Web

Shared avatar and entry classes follow [Feed](feed.md); narrow rules follow below.

```css
.dn-profile { max-width: var(--content-max); margin-inline: auto; }
.dn-profile-head { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--space-4); align-items: start; padding: var(--space-4) 0; }
.dn-profile-avatar { display: grid; place-items: center; width: calc(var(--button-height-md) * 2); height: calc(var(--button-height-md) * 2); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-semibold) var(--type-title-size)/1 var(--font-sans); }
.dn-profile-name { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin: 0; font: var(--type-title); }
.dn-profile-handle { margin: 0; color: var(--ink-tertiary); font: var(--type-callout); }
.dn-profile-actions { display: flex; gap: var(--gap-stack); }
.dn-profile-bio { grid-column: 1 / -1; margin: 0; color: var(--ink); font: var(--type-body); }
.dn-profile-bio a { color: var(--link); text-decoration: none; }
.dn-profile-meta { display: flex; flex-wrap: wrap; grid-column: 1 / -1; gap: var(--space-1) var(--space-4); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-profile-meta > span { display: inline-flex; align-items: center; gap: var(--space-1); }
.dn-profile-meta .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-profile-meta a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--link); text-decoration: none; }
.dn-profile-stats { display: flex; gap: var(--space-5); grid-column: 1 / -1; margin-block: calc(var(--space-2) * -1); }
.dn-profile-stats a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-profile-stats b { margin-right: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); font-variant-numeric: tabular-nums; }
.dn-profile-mutual { grid-column: 1 / -1; margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-profile .dn-panel-tabs { height: auto; padding: var(--space-2) 0; }
.dn-pinned { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-pinned .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-video-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; margin-top: var(--space-3); }
.dn-video-tile { position: relative; display: block; aspect-ratio: 9 / 16; overflow: hidden; background: var(--surface-sunken); }
.dn-video-tile > img { width: 100%; height: 100%; object-fit: cover; }
.dn-video-tile > span { position: absolute; left: var(--space-2); bottom: var(--space-2); display: inline-flex; align-items: center; gap: 2px; padding: 2px var(--space-1); border-radius: var(--radius-xs); background: var(--scrim); color: var(--knob); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-video-tile .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* Narrow: actions drop below bio; Follow fills the row beside Message and More. */
@media (max-width: 760px) {
  .dn-profile-head { grid-template-columns: auto minmax(0, 1fr); align-items: center; }
  .dn-profile-actions { order: 1; grid-column: 1 / -1; }
  .dn-profile-actions > .dn-button:last-child { order: -1; flex: 1; }
  .dn-profile-actions > .dn-icon-button { order: 1; }
  .dn-profile .dn-panel-tabs { position: sticky; top: calc(var(--space-6) * -1); z-index: var(--z-sticky); background: var(--canvas); }
}
```

Visitor view:

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Home</button></header>
    <div class="dn-app-content">
      <div class="dn-profile">
        <div class="dn-profile-head">
          <span class="dn-profile-avatar" aria-hidden="true">S</span>
          <div><h2 class="dn-profile-name">Sam Park<span class="dn-tag">Follows you</span></h2><p class="dn-profile-handle">@sampark</p></div>
          <div class="dn-profile-actions"><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-button" type="button">Message</button><button class="dn-button is-primary" type="button">Follow</button></div>
          <p class="dn-profile-bio">Wildlife photography and field notes. Spending the winter on <a href="#">#northernridge</a> with <a href="#">@mayalin</a>.</p>
          <div class="dn-profile-meta"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg>Portland</span><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg><a href="#">sampark.photo</a></span><span>Joined Apr 2023</span></div>
          <div class="dn-profile-stats"><a href="#"><b>368</b>Following</a><a href="#"><b>12.4k</b>Followers</a></div>
          <p class="dn-profile-mutual">Followed by Maya Lin and Alex Chen</p>
        </div>
        <div class="dn-panel-tabs" role="tablist" aria-label="Content">
          <button type="button" role="tab" aria-selected="true" id="ex-profile-posts-tab" aria-controls="ex-profile-posts-tab-panel">Posts</button>
          <button type="button" role="tab" aria-selected="false">Replies</button>
          <button type="button" role="tab" aria-selected="false">Videos</button>
        </div>
        <div role="tabpanel" id="ex-profile-posts-tab-panel" aria-labelledby="ex-profile-posts-tab">
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">S</span>
            <div>
              <span class="dn-pinned"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pin"/></svg>Pinned</span>
              <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">Oct 3</span></div>
              <p class="dn-entry-text">Winter plan: wait on the snowfield until an elk turns back. Everything I catch goes here.</p>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 86"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>86</button><button class="dn-entry-action" type="button" aria-label="Repost, 41"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>41</button><button class="dn-entry-action" type="button" aria-label="Like, 2.3k"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>2.3k</button><button class="dn-entry-action is-end" type="button" aria-label="Bookmark"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">S</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">2h</span><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">Six a.m. across the snowfield—it walked twenty minutes before spotting me. Full clip is in Videos.</p>
              <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="Elk standing on a snowy ridge"></div>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 128"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>128</button><button class="dn-entry-action" type="button" aria-label="Repost, 64"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>64</button><button class="dn-entry-action" type="button" aria-label="Like, 8.9k"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>8.9k</button><button class="dn-entry-action is-end" type="button" aria-label="Bookmark"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </div>
</div>
```

Owner view with Edit Profile, private Likes tab, and 3-column video grid:

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Profile</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-profile">
        <div class="dn-profile-head">
          <span class="dn-profile-avatar" aria-hidden="true">M</span>
          <div><h2 class="dn-profile-name">Maya Lin</h2><p class="dn-profile-handle">@mayalin</p></div>
          <div class="dn-profile-actions"><button class="dn-button" type="button">Edit Profile</button></div>
          <p class="dn-profile-bio">Designing at Acme. Weekend ridge hikes logged under <a href="#">#weekendwalk</a>.</p>
          <div class="dn-profile-meta"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg>Portland</span><span>Joined Sep 2022</span></div>
          <div class="dn-profile-stats"><a href="#"><b>212</b>Following</a><a href="#"><b>3,480</b>Followers</a></div>
        </div>
        <div class="dn-panel-tabs" role="tablist" aria-label="Content">
          <button type="button" role="tab" aria-selected="false">Posts</button>
          <button type="button" role="tab" aria-selected="false">Replies</button>
          <button type="button" role="tab" aria-selected="true" id="ex-profile-video-tab" aria-controls="ex-profile-video-tab-panel">Videos</button>
          <button type="button" role="tab" aria-selected="false">Likes</button>
        </div>
        <div role="tabpanel" id="ex-profile-video-tab-panel" aria-labelledby="ex-profile-video-tab" class="dn-video-grid">
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="Elk on snowfield" style="object-position: 30% 20%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>86k</span></a>
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-light.png" alt="Tea field footpath" style="object-position: 60% 40%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>12.4k</span></a>
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="Morning forest" style="object-position: 90% 70%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>3,402</span></a>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Narrow & Mobile Web

- Avatar stays `is-xl`; actions drop below bio with Follow filling the row; tabs stick on scroll; video grid stays 3 columns.

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Pushes into detail pane with toolbar Back; centered `content-max` content; principal segmented picker switches tabs while Follow/Message stay in header.
- Context menu on avatar or name: Copy link, Block, Report.

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space4) {
        ProfileHeader(user: user)
        switch tab {
        case .posts: ForEach(user.posts) { PostRow(post: $0) }
        case .videos: LazyVGrid(columns: Array(repeating: GridItem(spacing: 2), count: 3), spacing: 2) { ForEach(user.videos) { VideoTile(video: $0) } }
        default: EmptyView()
        }
    }
    .frame(maxWidth: Deernova.contentMax).frame(maxWidth: .infinity)
}
.toolbar { ToolbarItem(placement: .principal) { Picker("Content", selection: $tab) { ProfileTabs(isMe: user.isMe) }.pickerStyle(.segmented) } }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Navigation">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Profile</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Maya Lin</span><div class="dn-segmented" role="group" aria-label="Content"><button type="button" aria-pressed="true">Posts</button><button type="button" aria-pressed="false">Videos</button><button type="button" aria-pressed="false">Likes</button></div></div>
    <div class="ex-mac-body dn-profile">
      <div class="dn-profile-head">
        <span class="dn-profile-avatar" aria-hidden="true">M</span>
        <div><h2 class="dn-profile-name">Maya Lin</h2><p class="dn-profile-handle">@mayalin</p></div>
        <div class="dn-profile-actions"><button class="dn-button" type="button">Edit Profile</button></div>
        <p class="dn-profile-bio">Designing notes apps. Weekends in the hills. Writing under <a href="#">#designreview</a> and <a href="#">#darkmode</a>.</p>
        <div class="dn-profile-stats"><a href="#"><b>212</b>Following</a><a href="#"><b>3,480</b>Followers</a></div>
      </div>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">M</span><div><div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-entry-meta">Yesterday</span></div><p class="dn-entry-text">Settings prototype review is Friday—open for sharp feedback.</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">M</span><div><div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-entry-meta">Tue</span></div><p class="dn-entry-text">0.4.0 is out: buttons compress subtly on press and dark-mode contrast is tuned.</p></div></article>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Pushes from feed avatar taps; Back and More in top bar, revealing user name inline on scroll.
- Actions drop below bio (Follow fills remaining width); pinned segmented tabs; tapping video opens [Video Feed](video-feed.md) at that clip.

```swift
ScrollView {
    LazyVStack(alignment: .leading, spacing: Deernova.space4, pinnedViews: .sectionHeaders) {
        ProfileHeader(user: user)
        Section { ProfileContent(user: user, tab: tab) } header: { Picker("Content", selection: $tab) { ProfileTabs(isMe: user.isMe) }.pickerStyle(.segmented).background(.bar) }
    }
    .padding(.horizontal, Deernova.pageMargin)
}
.navigationTitle(user.name).navigationBarTitleDisplayMode(.inline)
.toolbar { Menu("More", systemImage: "ellipsis") { ProfileMenu(user: user) } }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <div class="dn-profile-head">
        <span class="dn-profile-avatar" aria-hidden="true">S</span>
        <div><h2 class="dn-profile-name">Sam Park</h2><p class="dn-profile-handle">@sampark</p></div>
        <span></span>
        <p class="dn-profile-bio">Wildlife photography and field notes. Spending the winter on <a href="#">#northernridge</a>.</p>
        <div class="dn-profile-stats"><a href="#"><b>368</b>Following</a><a href="#"><b>12.4k</b>Followers</a></div>
        <div class="dn-profile-actions ex-profile-actions"><button class="dn-button is-primary" type="button">Follow</button><button class="dn-button" type="button">Message</button></div>
      </div>
      <div class="dn-segmented" role="group" aria-label="Content"><button type="button" aria-pressed="false">Posts</button><button type="button" aria-pressed="true">Videos</button><button type="button" aria-pressed="false">Replies</button></div>
      <div class="dn-video-grid">
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="Elk on snowfield" style="object-position: 30% 20%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>86k</span></a>
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-light.png" alt="Tea field footpath" style="object-position: 60% 40%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>12.4k</span></a>
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="Morning forest" style="object-position: 90% 70%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>3,402</span></a>
      </div>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| No posts | Visitor: muted "Sam Park hasn't posted yet"; Owner: [Empty state](../../../deernova-style/references/components/empty-state.md) "Share your first post" + "Post" |
| Private | Header stays; body shows "This account is private"; action becomes "Request to follow" → "Requested" |
| Blocked by you | Header stays; body shows "You blocked Sam Park" + "Unblock", hiding posts |
| Blocked you | Name and handle only; "You can't view this account's posts", no Follow |
| Missing | Full [Error](error.md) page: "This account doesn't exist" with search field |
| Unfollow | Hovering "Following" reveals "Unfollow"; immediate with "Undo", no confirmation |

## Don'ts

- Cover banners, gradient backdrops, or rows of verification and tier badges.
- Oversized KPI cards for Following, Likes, or Posts.
- Divergent "Me" hub stuffed with settings, wallet, and drafts.
- Middots joining name, location, and join date.
- Confirmation dialogs on unfollow or celebratory toasts on follow.

# Post Detail

Focused single-post view: the post itself, any ancestor chain above it, and replies below, keeping who-replied-to-whom clear in long discussions.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Back button and "Post" title | Yes |
| Ancestors | Parent posts joined by a vertical line; collapse past 3 into "4 more replies" | Conditional |
| Focused post | Name, handle, scaled-up body, media/links, full timestamp, clickable counts, action row | Yes |
| Reply box | Directly under focused post: your avatar + "Reply to Alex Chen", expanding on focus | Yes |
| Sort | "Relevant" or "Latest" | When busy |
| Replies | Styled like [Feed](feed.md); author replies tagged "Author"; show 1 nested level and fold deeper branches ("Show 3 replies") | Yes |
| Hidden replies | Low-quality or sensitive replies collapsed behind trailing "Show more replies" | No |

- **Vertical line shows parent chains.** A 2px `line` connector links avatars down—never creeping nested indentation.
- **Scale up the focused post.** One step above `type-body`, with full timestamp (`Nov 18, 14:02`) shown only here.
- **Clickable counts.** A semibold counts row ("24 Replies", "8 Reposts", "132 Likes", separated by space) opens each list.
- **Highlight the author.** Neutral "Author" tag beside their name; threads with author replies sort first.
- **Land on the focused post.** Scroll ancestors above the viewport on open so readers scroll up only for context.

## Web

Shared avatar, entry, and compose classes follow [Feed](feed.md); narrow rules follow below.

```css
.dn-thread-page { max-width: var(--content-max); margin-inline: auto; }
.dn-entry.is-parent { position: relative; border-bottom: 0; }
.dn-entry.is-parent::before { content: ""; position: absolute; top: calc(var(--space-4) + 44px); bottom: calc(var(--space-2) * -1); left: 19px; width: 2px; border-radius: 1px; background: var(--line); }
.dn-thread-fold { display: flex; align-items: center; gap: var(--space-3); padding: 0 0 var(--space-2); color: var(--link); font: var(--type-callout); text-decoration: none; }
.dn-thread-fold::before { content: ""; width: 40px; height: 2px; }
.dn-focus { padding: var(--space-3) 0; border-bottom: var(--stroke-line) solid var(--line); }
.dn-focus-head { display: flex; align-items: center; gap: var(--space-3); }
.dn-focus-head > div { display: grid; }
.dn-focus-text { margin: var(--space-3) 0 0; color: var(--ink); font: var(--weight-regular) var(--type-headline-size)/1.6 var(--font-sans); }
.dn-focus-text a { color: var(--link); text-decoration: none; }
.dn-focus-time { margin: var(--space-3) 0 0; color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-focus-stats { display: flex; flex-wrap: wrap; gap: 0 var(--space-4); margin-top: var(--space-3); padding: var(--space-1) 0; border-block: var(--stroke-line) solid var(--line); }
.dn-focus-stats a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-focus-stats b { margin-right: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); font-variant-numeric: tabular-nums; }
.dn-replies-bar { display: flex; align-items: center; justify-content: space-between; padding: var(--space-3) 0 var(--space-1); color: var(--ink-secondary); font: var(--type-callout); }
.dn-thread-page .dn-entry .dn-entry-actions { justify-content: flex-start; gap: var(--space-5); }
.dn-focus .dn-entry-actions { justify-content: space-between; gap: 0; }
/* Narrow-only: context folded to one line, and reply box pinned under the page. */
.dn-thread-context-fold, .dn-thread-reply { display: none; }
@media (max-width: 760px) {
  .dn-entry.is-context { display: none; }
  .dn-thread-context-fold { display: flex; }
  .dn-focus-text { font: var(--type-body); }
  .dn-thread-reply { display: grid; flex: none; padding: var(--space-2) var(--page-margin) calc(var(--space-2) + env(safe-area-inset-bottom)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
  .dn-thread-reply > .dn-feed-compose { display: grid; padding: 0; border: 0; }
}
.dn-replies-more { display: block; margin: 0 0 var(--space-2) calc(var(--button-height-md) + var(--space-3)); padding: var(--space-1) 0; color: var(--link); font: var(--type-callout); text-decoration: none; }
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Post</button></header>
    <div class="dn-app-content">
      <div class="dn-thread-page">
        <a class="dn-thread-fold dn-thread-context-fold" href="#">Replying to @mayalin</a>
        <article class="dn-entry is-parent is-context">
          <span class="dn-entry-avatar" aria-hidden="true">M</span>
          <div><div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-entry-meta">@mayalin</span><span class="dn-entry-meta">3h</span></div><p class="dn-entry-text">Settings prototype review is Friday—open for sharp feedback. Groups are Account, Notifications, Appearance, Privacy.</p></div>
        </article>
        <article class="dn-focus">
          <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">A</span><div><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">@alexchen</span></div></div>
          <p class="dn-focus-text">Appearance belongs before Notifications: far more people change themes than alert rules. Click data is here, <a href="#">@mayalin</a>.</p>
          <p class="dn-focus-time">Nov 18, 14:02</p>
          <div class="dn-focus-stats"><a href="#"><b>24</b>Replies</a><a href="#"><b>8</b>Reposts</a><a href="#"><b>132</b>Likes</a></div>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></button><button class="dn-entry-action" type="button" aria-label="Repost"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg></button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="Like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></button><button class="dn-entry-action" type="button" aria-label="Bookmark"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
        </article>
        <div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">M</span><input type="text" placeholder="Reply to Alex Chen" aria-label="Reply to Alex Chen"><button class="dn-button is-primary is-sm" type="button" disabled>Reply</button></div>
        <div class="dn-replies-bar"><span>24 replies</span><div class="dn-segmented" role="group" aria-label="Sort"><button type="button" aria-pressed="true">Relevant</button><button type="button" aria-pressed="false">Latest</button></div></div>
        <article class="dn-entry is-parent">
          <span class="dn-entry-avatar" aria-hidden="true">M</span>
          <div>
            <div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-tag">Author</span><span class="dn-entry-meta">2h</span></div>
            <p class="dn-entry-text">Fair point, I checked the numbers. Let's swap those two groups on Friday.</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 3"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>3</button><button class="dn-entry-action" type="button" aria-label="Like, 18"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>18</button></div>
          </div>
        </article>
        <a class="dn-replies-more" href="#">Show 3 replies</a>
        <article class="dn-entry">
          <span class="dn-entry-avatar" aria-hidden="true">S</span>
          <div>
            <div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">40m</span></div>
            <p class="dn-entry-text">Agreed. Also Notifications has too many toggles—can we start with three?</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply, 1"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>1</button><button class="dn-entry-action" type="button" aria-label="Like, 6"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>6</button></div>
          </div>
        </article>
      </div>
    </div>
    <div class="dn-thread-reply"><div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">M</span><input type="text" placeholder="Reply to Alex Chen" aria-label="Reply to Alex Chen"><button class="dn-button is-primary is-sm" type="button" disabled>Reply</button></div></div>
  </div>
</div>
```

### Narrow & Mobile Web

- Focused post returns to `type-body`; reply box docks at bottom above keyboard; ancestors collapse to "Replying to @mayalin".

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Pushes detail with toolbar Back (double-click opens new window); `ScrollViewReader` scrolls to focused post; `R` opens inline reply; context menu on replies has Copy link, Block, Report.

```swift
ScrollViewReader { proxy in
    ScrollView {
        LazyVStack(alignment: .leading, spacing: 0) {
            ForEach(post.ancestors) { PostRow(post: $0, connectsToNext: true) }
            FocusedPost(post: post).id(post.id)
            ReplyField(replyingTo: post.author)
            ForEach(replies) { ReplyThread(reply: $0, maxDepth: 1) }
        }
        .frame(maxWidth: Deernova.contentMax).frame(maxWidth: .infinity)
    }
    .onAppear { proxy.scrollTo(post.id, anchor: .top) }
}
.navigationTitle("Post")
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Navigation">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-mac-title">Post</span></div>
    <div class="ex-mac-body dn-thread-page">
      <article class="dn-focus">
        <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">A</span><div><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">@alexchen</span></div></div>
        <p class="dn-focus-text">Appearance belongs before Notifications: far more people change themes than alert rules.</p>
        <p class="dn-focus-time">Nov 18, 14:02</p>
        <div class="dn-focus-stats"><a href="#"><b>24</b>Replies</a><a href="#"><b>132</b>Likes</a></div>
      </article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">M</span><div><div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-tag">Author</span><span class="dn-entry-meta">2h</span></div><p class="dn-entry-text">Fair point, I checked the numbers. Let's swap those two groups on Friday.</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">S</span><div><div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">1h</span></div><p class="dn-entry-text">Agreed. Font size under Appearance gets changed often too.</p></div></article>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Pushes from feed; floating bottom composer updates target on reply tap; ancestors fold to "Replying to @mayalin".
- Long-press reply for Copy, Block, Report (+ Delete on own).

```swift
ScrollView {
    LazyVStack(alignment: .leading, spacing: 0) {
        if !post.ancestors.isEmpty { AncestorsDisclosure(posts: post.ancestors) }
        FocusedPost(post: post)
        ForEach(replies) { ReplyThread(reply: $0, maxDepth: 1) }
    }
    .padding(.horizontal, Deernova.pageMargin)
}
.navigationTitle("Post").navigationBarTitleDisplayMode(.inline)
.safeAreaInset(edge: .bottom) { ReplyComposer(replyingTo: replyTarget ?? post.author) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-ios-nav-title">Post</span><span></span></div>
      <a class="dn-thread-fold" href="#">Replying to @mayalin</a>
      <article class="dn-focus">
        <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">A</span><div><span class="dn-entry-name">Alex Chen</span><span class="dn-entry-meta">@alexchen</span></div></div>
        <p class="dn-focus-text">Appearance belongs before Notifications: far more people change themes than alert rules.</p>
        <p class="dn-focus-time">Nov 18, 14:02</p>
        <div class="dn-focus-stats"><a href="#"><b>24</b>Replies</a><a href="#"><b>132</b>Likes</a></div>
      </article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">M</span><div><div class="dn-entry-head"><span class="dn-entry-name">Maya Lin</span><span class="dn-tag">Author</span><span class="dn-entry-meta">2h</span></div><p class="dn-entry-text">Fair point, let's swap the order Friday.</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">S</span><div><div class="dn-entry-head"><span class="dn-entry-name">Sam Park</span><span class="dn-entry-meta">1h</span></div><p class="dn-entry-text">Agreed. Font size under Appearance gets changed often too.</p></div></article>
    </div>
    <div class="ex-ios-dock"><div class="dn-composer"><textarea rows="1" aria-label="Reply to Alex Chen" placeholder="Reply to Alex Chen"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| No replies | Muted line under reply box: "No replies yet"—no illustration |
| Deleted ancestor | Keep slot with "This post was deleted by the author" and vertical line |
| Deleted focus | Full [Error](error.md) page: "This post is no longer available" + Back and author profile |
| Restricted | Replace reply box with "Only people Alex Chen follows can reply" |
| Long thread | Load top 20 relevant replies then paginate; "Latest" floats "5 new replies" at top |
| Hidden replies | Fold low-quality/sensitive replies at end behind "Show more replies" |

## Don'ts

- Deep nested indentation squeezing fourth-level text into a sliver.
- Scrolling to the oldest ancestor on open instead of the focused post.
- Styling the focused post identically to replies.
- Burying the reply box at the bottom below dozens of replies.
- Auto-expanding every nested reply branch into a wall of text.

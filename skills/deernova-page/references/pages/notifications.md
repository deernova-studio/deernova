# Notifications

Community activity directed at you: replies, mentions, reposts, likes, follows. Actionable replies stay individual while volume activity rolls up. System alerts (background jobs, sync failures) belong to [Notification](../../../deernova-style/references/components/notification.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | "Notifications", scope switch (All, Mentions), Notification Settings on right | Yes |
| Groups | Today, This week, Earlier | Yes |
| Grouped activity | Likes, reposts, follows: type icon, up to 3 stacked avatars, summary ("Sam Park and 23 others liked your post"), excerpt, time | Yes |
| Replies & mentions | Individual rows: muted context line, full reply text, Reply and Like actions | Yes |
| New follower | Avatar, name, bio, "Follow back" (or "Mutual") | Yes |
| Unread dot | Leading `ink` dot; clears automatically a few seconds after opening the page | Yes |

- **Individualize replies; roll up counts.** Replies and mentions show full text and inline actions; likes/reposts group per post, follows group by day.
- **Stack up to three avatars.** Summarize the rest as "and 23 others"; click opens the full list.
- **Monochrome type icons.** `ink-secondary` icons in the leading column—never colored circles.
- **Link every row to its source.** Likes open the post, follows open [Profile](profile.md), replies jump straight to that reply.
- **No "Mark all as read".** Opening the page marks everything seen and clears sidebar/tab counts.

## Web

Shared avatar and action classes follow [Feed](feed.md); narrow rules follow below.

```css
.dn-notifs { max-width: var(--content-max); margin-inline: auto; }
.dn-notifs-group { margin: var(--space-5) 0 0; padding-bottom: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-notif { position: relative; display: grid; grid-template-columns: var(--icon-size-md) minmax(0, 1fr) auto; gap: var(--space-3); padding: var(--space-3) 0; border-bottom: var(--stroke-line) solid var(--line); color: var(--ink); text-decoration: none; }
.dn-notif.is-unread::before { content: ""; position: absolute; top: calc(var(--space-3) + (var(--type-body-line) - var(--badge-dot-size)) / 2); left: calc(var(--space-4) * -1); width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-notif-type { width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-notif-text { margin: var(--space-2) 0 0; font: var(--type-body); }
.dn-notif-text:first-child { margin-top: 0; }
.dn-notif-text b { font-weight: var(--weight-medium); }
.dn-notif-text a { color: var(--link); text-decoration: none; }
.dn-notif-quote { margin: 2px 0 0; overflow: hidden; color: var(--ink-tertiary); font: var(--type-callout); text-overflow: ellipsis; white-space: nowrap; }
.dn-notif-time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; line-height: var(--type-body-line); white-space: nowrap; }
.dn-notif-person { display: flex; align-items: center; gap: var(--space-3); }
.dn-notif-person p:not(.dn-notif-text) { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-notif-person .dn-notif-text { margin: 0; }
.dn-notifs-narrow { display: none; }
/* Narrow: time floats over the first line so body keeps full width; settings move into More. */
@media (max-width: 760px) {
  .dn-notif-time { position: absolute; top: var(--space-3); right: 0; }
  .dn-notif > div:not(.dn-notif-person) > :first-child:not(.dn-avatar-stack) { padding-right: calc(var(--space-12) + var(--space-2)); }
  .dn-notifs-wide { display: none; }
  .dn-notifs-narrow { display: inline-flex; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>Notifications</span></h2>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Mentions</button></div>
        <button class="dn-icon-button dn-notifs-wide" type="button" aria-label="Notification settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button>
        <button class="dn-icon-button dn-notifs-narrow" type="button" aria-label="More: Notification settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-notifs">
        <p class="dn-notifs-group">Today</p>
        <div class="dn-notif is-unread">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
          <div>
            <p class="dn-notif-quote">Replied to you: Settings prototype review is Friday—open for sharp feedback.</p>
            <p class="dn-notif-text"><b>Alex Chen</b> I have thoughts on the grouping—<a href="#">@mayalin</a> got ten minutes before review?</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="Reply"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>Reply</button><button class="dn-entry-action" type="button" aria-label="Like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></button></div>
          </div>
          <span class="dn-notif-time">12m</span>
        </div>
        <a class="dn-notif is-unread" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
          <div>
            <div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">S</span><span class="dn-avatar">A</span><span class="dn-avatar">E</span></div>
            <p class="dn-notif-text"><b>Sam Park</b> and 23 others liked your post</p>
            <p class="dn-notif-quote">Settings prototype review is Friday—open for sharp feedback.</p>
          </div>
          <span class="dn-notif-time">1h</span>
        </a>
        <div class="dn-notif">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
          <div class="dn-notif-person"><span class="dn-entry-avatar" aria-hidden="true">E</span><div><p class="dn-notif-text"><b>Evan Cole</b> followed you</p><p>Indie game developer in Portland</p></div></div>
          <button class="dn-button is-sm" type="button">Follow back</button>
        </div>
        <p class="dn-notifs-group">This week</p>
        <a class="dn-notif" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-repost"/></svg>
          <div>
            <div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">M</span><span class="dn-avatar">A</span></div>
            <p class="dn-notif-text"><b>Maya Lin</b> and <b>Alex Chen</b> reposted your post</p>
            <p class="dn-notif-quote">0.4.0 is out: buttons compress subtly on press.</p>
          </div>
          <span class="dn-notif-time">Tue</span>
        </a>
      </div>
    </div>
  </div>
</div>
```

### Narrow & Mobile Web

- Full-width list with unread dot in the left gutter; Notification settings move into top-right More.

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Sidebar shows unread badge; opening clears both sidebar and Dock badges.
- System notifications thread per post (`threadIdentifier`) with inline reply; `List` reply rows expand an inline reply box in place.

```swift
List {
    ForEach(groups) { group in
        Section(group.title) {
            ForEach(group.items) { item in
                switch item.kind {
                case .reply, .mention: ReplyNotificationRow(item: item)
                case .likes, .reposts: GroupedNotificationRow(item: item)
                case .follows: FollowNotificationRow(item: item)
                }
            }
        }
    }
}
.navigationTitle("Notifications")
.toolbar { Picker("Scope", selection: $scope) { Text("All").tag(Scope.all); Text("Mentions").tag(Scope.mentions) }.pickerStyle(.segmented) }
.onAppear { notifications.markSeen() }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Navigation">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span><span class="dn-sidebar-count">3</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Profile</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Notifications</span><div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Mentions</button></div></div>
    <div class="ex-mac-body dn-notifs">
      <p class="dn-notifs-group">Today</p>
      <div class="dn-notif is-unread">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
        <div><p class="dn-notif-quote">Replied to you: Settings prototype review is Friday</p><p class="dn-notif-text"><b>Alex Chen</b> Got ten minutes before review?</p></div>
        <span class="dn-notif-time">12m</span>
      </div>
      <a class="dn-notif is-unread" href="#">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
        <div><div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">S</span><span class="dn-avatar">A</span><span class="dn-avatar">E</span></div><p class="dn-notif-text"><b>Sam Park</b> and 23 others liked your post</p></div>
        <span class="dn-notif-time">1h</span>
      </a>
      <div class="dn-notif">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
        <div><p class="dn-notif-text"><b>Evan Cole</b> followed you</p></div>
        <button class="dn-button is-sm" type="button">Follow back</button>
      </div>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Notifications tab badge shows unread count; All / Mentions picker pins at top; push alerts thread per post with lock-screen reply.
- Swipe left on a row for "Mute this type" (immediate with Undo).

```swift
NavigationStack {
    List { NotificationSections(groups: groups) }
        .listStyle(.plain)
        .navigationTitle("Notifications")
        .safeAreaInset(edge: .top) { Picker("Scope", selection: $scope) { Text("All").tag(Scope.all); Text("Mentions").tag(Scope.mentions) }.pickerStyle(.segmented).padding(.horizontal) }
        .refreshable { await notifications.reload() }
}
.badge(notifications.unseenCount)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="Notification settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button></div>
      <h3 class="ex-ios-large">Notifications</h3>
      <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Mentions</button></div>
      <div class="dn-notifs">
        <p class="dn-notifs-group">Today</p>
        <div class="dn-notif is-unread">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
          <div><p class="dn-notif-quote">Replied to your post</p><p class="dn-notif-text"><b>Alex Chen</b> Got ten minutes before review?</p></div>
          <span class="dn-notif-time">12m</span>
        </div>
        <a class="dn-notif is-unread" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
          <div><div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">S</span><span class="dn-avatar">A</span><span class="dn-avatar">E</span></div><p class="dn-notif-text"><b>Sam Park</b> and 23 others liked your post</p></div>
          <span class="dn-notif-time">1h</span>
        </a>
        <div class="dn-notif">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
          <div><p class="dn-notif-text"><b>Evan Cole</b> followed you</p></div>
          <button class="dn-button is-sm" type="button">Follow back</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Empty | [Empty state](../../../deernova-style/references/components/empty-state.md) "Replies, mentions, and follows appear here"—no button |
| No mentions | Muted line "No mentions yet" |
| Popular post | Update the grouped row in place—bump count, move to top, mark unread |
| Deleted source | Quote becomes "Original post deleted"; row remains |
| Muted type | Top muted line "Likes notifications are off" + "Notification settings" |
| Account security | Route logins/password alerts to top [banner](../../../deernova-style/references/components/banner.md) and system alerts |

## Don'ts

- Giving every like its own row and burying replies.
- Colored circular icon backings or urgent red `99+` badges.
- Requiring a manual "Mark all as read" click.
- Injecting recommendations, promos, or "People you may know".
- Showing "Alex Chen replied to you" without the reply text.

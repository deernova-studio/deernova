# Messages

Direct human-to-human messaging: thread list on the left, active chat on the right. Unlike [AI Chat](chat.md), both sides show avatars and bubbles so speaker, timing, and read state stay clear.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Thread list | Avatar, name, last message, time; unread rows use semibold name + trailing `ink` dot | Yes |
| Message requests | Top row ("3 message requests") for non-followers; read receipts hidden until accepted | Conditional |
| Chat header | Recipient avatar and name linking to [Profile](profile.md); More menu: Mute, Block, Report, Delete | Yes |
| Messages | Incoming left with avatar on burst end; outgoing right; centered timestamp after 15+ min gaps | Yes |
| Shared items | Posts, videos, links as compact cards inside bubbles | No |
| Status & typing | Single muted "Read" or "Delivered" under your last message; "Alex Chen is typing" at end | Yes |
| Composer | Bottom bar: attachment, media, text, send (`Return` sends, `⇧Return` newline) | Yes |

- **Tone separates speakers, not color.** Incoming `surface-raised`, outgoing `fill-selected`, both `ink` text—never colored split palettes.
- **Avatar on the last message of a burst.** Same-sender runs sit `2px` apart; speaker changes open to `space-3`.
- **Timestamps on gaps, not every bubble.** Centered divider after 15+ min pauses; exact time on bubble hover.
- **One trailing read state.** Never stamp checkmarks per bubble; show "Delivered" when receipts are off.
- **Filter strangers into Requests.** Non-followers stay out of the main list until accepted; declining sends no notice.

## Web

Avatars follow [Feed](feed.md); composer follows [Composer](../../../deernova-style/references/components/composer.md); narrow rules follow below.

```css
.dn-dm { display: grid; grid-template-columns: var(--pane-width) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-dm-list { display: flex; flex-direction: column; min-height: 0; overflow-y: auto; padding: var(--space-2); border-right: var(--stroke-line) solid var(--line); }
.dn-dm-row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 2px var(--space-3); padding: var(--space-2); border-radius: var(--radius-sm); color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-dm-row:hover { background: var(--fill-hover); } }
.dn-dm-row[aria-current="true"] { background: var(--fill-selected); }
.dn-dm-row > .dn-entry-avatar { grid-row: span 2; }
.dn-dm-name { overflow: hidden; font: var(--type-body); text-overflow: ellipsis; white-space: nowrap; }
.dn-dm-row.is-unread .dn-dm-name { font-weight: var(--weight-semibold); }
.dn-dm-time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-dm-last { overflow: hidden; color: var(--ink-tertiary); font: var(--type-footnote); text-overflow: ellipsis; white-space: nowrap; }
.dn-dm-row.is-unread .dn-dm-last { color: var(--ink-secondary); }
.dn-dm-row .dn-dot { justify-self: end; }
.dn-dm-requests { display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-2); padding: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-dm-chat { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-dm-head { display: flex; flex: none; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-6); border-bottom: var(--stroke-line) solid var(--line); }
.dn-dm-head > div { display: grid; flex: 1; min-width: 0; }
.dn-dm-head > div > b { font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-dm-head > div > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-dm-scroll { display: flex; flex: 1; flex-direction: column; gap: 2px; min-height: 0; overflow-y: auto; padding: var(--space-4) var(--space-6); }
.dn-dm-when { align-self: center; margin: var(--space-3) 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-msg { display: flex; align-items: flex-end; gap: var(--space-2); max-width: min(75%, 520px); }
.dn-msg.is-mine { align-self: flex-end; flex-direction: row-reverse; }
.dn-msg:not(.is-mine) + .dn-msg.is-mine, .dn-msg.is-mine + .dn-msg:not(.is-mine), .dn-dm-status + .dn-msg { margin-top: var(--space-3); }
.dn-msg > .dn-entry-avatar { width: var(--button-height-sm); height: var(--button-height-sm); font-size: var(--type-caption-size); }
.dn-msg > .is-spacer { flex: none; width: var(--button-height-sm); }
.dn-bubble { padding: var(--space-2) var(--space-3); border-radius: var(--radius-lg); background: var(--surface-raised); color: var(--ink); font: var(--type-body); }
.dn-msg.is-mine .dn-bubble { background: var(--fill-selected); }
.dn-bubble .dn-entry-link { margin-top: var(--space-2); background: var(--canvas); }
.dn-dm-status { align-self: flex-end; margin-top: 2px; color: var(--ink-tertiary); font: var(--type-caption); }
.dn-dm-typing { margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-dm-dock { padding: 0 var(--space-6) var(--space-4); }
@media (max-width: 760px) {
  .dn-dm { grid-template-columns: minmax(0, 1fr); }
  .dn-dm-list { border-right: 0; }
  .dn-dm-chat { display: none; }
  .dn-dm-row[aria-current="true"] { background: none; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Messages</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="New message"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg></button></div></header>
    <div class="dn-dm">
      <nav class="dn-dm-list" aria-label="Conversations">
        <a class="dn-dm-requests" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg>3 message requests</a>
        <a class="dn-dm-row" href="#" aria-current="true"><span class="dn-entry-avatar" aria-hidden="true">A</span><span class="dn-dm-name">Alex Chen</span><span class="dn-dm-time">14:06</span><span class="dn-dm-last">Sounds good, see you Friday</span></a>
        <a class="dn-dm-row is-unread" href="#"><span class="dn-entry-avatar" aria-hidden="true">S</span><span class="dn-dm-name">Sam Park</span><span class="dn-dm-time">11:20</span><span class="dn-dm-last">Sent the raw photos to the shared drive</span><span class="dn-dot" aria-label="Unread"></span></a>
        <a class="dn-dm-row" href="#"><span class="dn-entry-avatar" aria-hidden="true">D</span><span class="dn-dm-name">Design (5)</span><span class="dn-dm-time">Mon</span><span class="dn-dm-last">Evan Cole: Dropped the sidebar mockups in</span></a>
      </nav>
      <section class="dn-dm-chat" aria-label="Chat with Alex Chen">
        <header class="dn-dm-head"><span class="dn-entry-avatar" aria-hidden="true">A</span><div><b>Alex Chen</b><span>@alexchen, you follow each other</span></div><button class="dn-icon-button" type="button" aria-label="Conversation settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></header>
        <div class="dn-dm-scroll">
          <span class="dn-dm-when">Today 13:58</span>
          <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">Got ten minutes before the review?</div></div>
          <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">A</span><div class="dn-bubble">Mostly on grouping—I think Appearance belongs on its own<a class="dn-entry-link" href="#">Settings prototype review is Friday—open for sharp feedback.<span>Maya Lin's post</span></a></div></div>
          <div class="dn-msg is-mine"><div class="dn-bubble">Sure, Friday at 10 a.m.?</div></div>
          <div class="dn-msg is-mine"><div class="dn-bubble">I'll book the room</div></div>
          <span class="dn-dm-status">Read</span>
          <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">A</span><div class="dn-bubble">Sounds good, see you Friday</div></div>
          <p class="dn-dm-typing">Alex Chen is typing</p>
        </div>
        <div class="dn-dm-dock">
          <div class="dn-composer">
            <button class="dn-icon-button" type="button" aria-label="Add image or file"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
            <textarea rows="1" aria-label="Message" placeholder="Message Alex Chen"></textarea>
            <button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
          </div>
        </div>
      </section>
    </div>
  </div>
</div>
```

### Narrow & Mobile Web

- Below `breakpoint-sm`, thread list is root; tapping opens chat with Back; composer rises with keyboard and scrolls to bottom.

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Three-column `NavigationSplitView` (sidebar, thread list, chat); threads tear off into utility windows; system alerts support inline reply.
- `⌘N` new message, `⌘F` search in thread; `Return` sends, `⇧Return` newline.

```swift
NavigationSplitView {
    SidebarView(section: $section)
} content: {
    List(conversations, selection: $selected) { ConversationRow(conversation: $0) }
        .toolbar { Button("New Message", systemImage: "square.and.pencil", action: newMessage).keyboardShortcut("n") }
} detail: {
    ScrollView { LazyVStack(spacing: 2) { ForEach(selected?.messageGroups ?? []) { MessageGroupView(group: $0) } } }
        .defaultScrollAnchor(.bottom)
        .safeAreaInset(edge: .bottom) { MessageComposer(conversation: selected) }
        .navigationTitle(selected?.title ?? "")
}
```

```html
<div class="ex-mac has-list">
  <nav class="ex-mac-sidebar" aria-label="Navigation">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">Home</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">Messages</span><span class="dn-sidebar-count">1</span></a>
  </nav>
  <div class="ex-mac-col">
    <a class="dn-dm-row" href="#" aria-current="true"><span class="dn-entry-avatar" aria-hidden="true">A</span><span class="dn-dm-name">Alex Chen</span><span class="dn-dm-time">14:06</span><span class="dn-dm-last">Sounds good, see you Friday</span></a>
    <a class="dn-dm-row is-unread" href="#"><span class="dn-entry-avatar" aria-hidden="true">S</span><span class="dn-dm-name">Sam Park</span><span class="dn-dm-time">11:20</span><span class="dn-dm-last">Sent the raw photos</span><span class="dn-dot" aria-label="Unread"></span></a>
    <a class="dn-dm-row" href="#"><span class="dn-entry-avatar" aria-hidden="true">D</span><span class="dn-dm-name">Design (5)</span><span class="dn-dm-time">Mon</span><span class="dn-dm-last">Evan Cole: Dropped the sidebar mockups in</span></a>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Alex Chen</span></div>
    <div class="ex-mac-body dn-dm-scroll">
      <span class="dn-dm-when">Today 13:58</span>
      <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">Got ten minutes before the review?</div></div>
      <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">A</span><div class="dn-bubble">Mostly on grouping—I think Appearance belongs on its own<a class="dn-entry-link" href="#">Settings prototype review is Friday—open for sharp feedback.<span>Maya Lin's post</span></a></div></div>
      <div class="dn-msg is-mine"><div class="dn-bubble">Sure, Friday at 10 a.m.?</div></div>
      <span class="dn-dm-status">Read</span>
      <p class="dn-dm-typing">Alex Chen is typing</p>
    </div>
    <div class="ex-mac-dock"><div class="dn-composer"><textarea rows="1" aria-label="Message" placeholder="Message Alex Chen"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Thread list pushes to chat with centered recipient header linking to Profile; composer floats above keyboard.
- Long-press message for heart reaction, Reply, Copy, Unsend; swipe left on thread for Mute/Delete; inline push reply.

```swift
NavigationStack {
    List(conversations) { conversation in
        NavigationLink(value: conversation) { ConversationRow(conversation: conversation) }
            .swipeActions { Button("Mute", systemImage: "bell.slash") { mute(conversation) } }
    }
    .navigationTitle("Messages")
    .navigationDestination(for: Conversation.self) { conversation in
        ScrollView { LazyVStack(spacing: 2) { ForEach(conversation.messageGroups) { MessageGroupView(group: $0) } } }
            .defaultScrollAnchor(.bottom)
            .safeAreaInset(edge: .bottom) { MessageComposer(conversation: conversation) }
            .toolbar { ToolbarItem(placement: .principal) { PersonTitle(person: conversation.other) } }
    }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-ios-nav-title">Alex Chen</span><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <div class="dn-dm-scroll ex-dm-phone">
        <span class="dn-dm-when">Today 13:58</span>
        <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">Got ten minutes before the review?</div></div>
        <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">A</span><div class="dn-bubble">Mostly on grouping—I think Appearance belongs on its own<a class="dn-entry-link" href="#">Settings prototype review is Friday—open for sharp feedback.<span>Maya Lin's post</span></a></div></div>
        <div class="dn-msg is-mine"><div class="dn-bubble">Sure, Friday at 10 a.m.?</div></div>
        <span class="dn-dm-status">Read</span>
        <p class="dn-dm-typing">Alex Chen is typing</p>
      </div>
    </div>
    <div class="ex-ios-dock"><div class="dn-composer"><button class="dn-icon-button" type="button" aria-label="Add"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><textarea rows="1" aria-label="Message" placeholder="Message"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| No messages | [Empty state](../../../deernova-style/references/components/empty-state.md) "Send a message to someone you follow" + "New Message" |
| Sending / Failed | Sending dims one step; failure shows `danger` icon + "Not delivered" + "Retry" |
| Request | Top notice "Alex Chen doesn't follow you"; bottom "Accept", "Delete", "Block" before replying |
| Unsent | Inline muted "You unsent a message" (within 2 minutes) |
| Blocked | Replace composer with "You can't message this account" |
| Group chat | Muted sender name above first bubble of each burst; header "Design (5)" |

## Don'ts

- Colored or gradient outgoing bubbles, or per-message timestamps and checkmarks.
- Mixing message requests from strangers into the main list.
- Bouncing-dots bubble for typing indicators.
- Silent red failure dot with no retry action.
- Conflating Delete, Block, Report, and Mute, or omitting that delete is local-only.

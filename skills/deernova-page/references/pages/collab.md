# Collaboration & Comments

Multiple people editing one document: presence, remote cursors and selections, inline comments, and the comment rail. See [Sharing & Permissions](sharing.md) and [Notifications](notifications.md).

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Presence | Topbar right: up to 3 [Avatars](../../../deernova-style/references/components/avatar.md) (`dn-avatar-stack`, small) + `+2`; click jumps to cursor | When others view |
| Cursors | Thin ink bar + name tag (collapses to bare line when idle) | When others edit |
| Selections | Faint gray fill + bottom hairline, lighter than local selection | When others select |
| Anchors | Indigo underline; active thread adds `link-soft` background | With comments |
| Comment rail | Right column aligned to anchors: author ([Avatar](../../../deernova-style/references/components/avatar.md) `is-lg`, name, time), body, replies, Resolve | With comments |
| Resolved | `Resolved 3` at rail top to review or reopen | When resolved |

- **Silent presence & monochrome cursors.** No join/leave toasts or sounds. All cursors are ink with name tags—never per-user rainbow colors.
- **Link-token anchors tracking scroll.** Anchors share `link`/`link-soft` with `@` mentions; rail scrolls with body and offsets crowded threads with a hairline leader.
- **Select to comment; resolve, don't delete.** Format bar ends with Comment (⌘⌥M); resolving clears the underline and archives under Resolved (authors delete via More); notify only `@` mentions, participants, and doc author.

## Web

```css
.dn-cursor { position: relative; display: inline-block; width: 0; height: 1lh; margin: 0 -1px; border-left: var(--stroke-control) solid var(--ink); vertical-align: top; }
.dn-cursor > span { position: absolute; bottom: 100%; left: -2px; padding: 1px var(--space-1); border-radius: var(--radius-xs) var(--radius-xs) var(--radius-xs) 0; background: var(--ink); color: var(--canvas); font: var(--weight-medium) var(--type-caption-size)/1.3 var(--font-sans); white-space: nowrap; }
.dn-their-selection { background: var(--fill-hover); box-shadow: inset 0 calc(-1 * var(--stroke-line)) var(--ink-tertiary); }
.dn-anchor { border-bottom: var(--stroke-control) solid var(--link); }
.dn-anchor.is-open { background: var(--link-soft); }
.dn-collab { display: grid; grid-template-columns: minmax(0, 1fr) 300px; flex: 1; min-height: 0; overflow-y: auto; }
.dn-collab > .dn-editor-scroll { overflow: visible; }
.dn-rail { position: relative; display: grid; align-content: start; gap: var(--space-3); padding: var(--space-4) var(--space-4) var(--space-8) 0; }
.dn-rail-head { display: flex; justify-content: flex-end; }
.dn-thread-card { display: grid; gap: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); }
.dn-thread-card.is-open { border-color: var(--line-control); box-shadow: var(--shadow-float); }
.dn-thread-card.is-quiet { padding-block: var(--space-2); color: var(--ink-secondary); }
.dn-comment-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px var(--space-2); font: var(--type-callout); }
.dn-comment-row > .dn-avatar { grid-row: span 2; }
.dn-comment-row > b { font-weight: var(--weight-medium); }
.dn-comment-row > b > span { margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-comment-row > p { margin: 0; color: var(--ink); }
.dn-thread-actions { display: flex; align-items: center; gap: var(--gap-stack); }
.dn-thread-actions > .dn-input { flex: 1; min-width: 0; height: var(--button-height-sm); }
/* Narrow-only: a comment count beside an anchored paragraph, the viewer count, a surname-only cursor. */
.dn-comment-count { display: none; float: right; align-items: center; gap: 2px; height: var(--hit-min); margin-left: var(--space-2); padding: 0 var(--space-1); border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; cursor: pointer; }
.dn-comment-count > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-collab-viewers { display: none; color: var(--ink-secondary); font: var(--type-footnote); white-space: nowrap; }
@media (max-width: 960px) {
  .dn-collab { grid-template-columns: minmax(0, 1fr); }
  .dn-rail { display: none; }
  .dn-comment-count { display: inline-flex; }
}
@media (max-width: 760px) {
  .dn-toolbar .dn-avatar-stack > .dn-avatar:not(:first-child) { display: none; }
  .dn-collab-viewers { display: inline; }
  .dn-cursor-rest { display: none; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Launch 2.0</button>
    <div class="dn-toolbar-actions"><div class="dn-avatar-stack" aria-label="Viewers: Sam, Yao, Ming, and 2 others"><span class="dn-avatar" aria-hidden="true">S</span><span class="dn-avatar" aria-hidden="true">Y</span><span class="dn-avatar" aria-hidden="true">X</span><span class="dn-avatar is-more" aria-hidden="true">+2</span></div><span class="dn-collab-viewers" aria-hidden="true">5 viewing</span><button class="dn-icon-button" type="button" aria-label="Comments"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg></button><button class="dn-button" type="button">Share</button></div>
  </header>
  <div class="dn-collab">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>Launch Checklist</h1>
      <p><button class="dn-comment-count" type="button" aria-label="2 comments"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg>2</button>Rollout starts Wednesday at <span class="dn-anchor is-open">5% of new users</span>; monitor crash rates for two days before 30%.</p>
      <p><span class="dn-their-selection">Rollback flips the flag without touching legacy data.</span> Migration ships a week early.<span class="dn-cursor"><span>S<span class="dn-cursor-rest">am</span></span></span></p>
      <h2>External</h2>
      <p><button class="dn-comment-count" type="button" aria-label="1 comment"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg>1</button>Changelog and <span class="dn-anchor">Help Center guide</span> publish together.</p>
    </article></div>
    <aside class="dn-rail" aria-label="Comments">
      <div class="dn-rail-head"><button class="dn-button is-plain is-sm" type="button">Resolved 3</button></div>
      <div class="dn-thread-card is-open">
        <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">Y</span><b>Yao<span>10m ago</span></b><p>Is 5% enough over two days? <span class="dn-mention">@Maya</span></p></div>
        <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">M</span><b>Maya<span>Just now</span></b><p>~4,000 signups/day, so 5% is enough.</p></div>
        <div class="dn-thread-actions"><input class="dn-input" placeholder="Reply" aria-label="Reply"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Resolve</button></div>
      </div>
      <div class="dn-thread-card is-quiet"><div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">S</span><b>Sam<span>Yesterday</span></b><p>Add a screenshot to the guide?</p></div></div>
    </aside>
  </div>
</div></div>
```

### Narrow Screens

- Rail collapses into inline comment-count badges opening bottom sheets; presence shrinks to one avatar + viewer count; cursor tags show initial/surname only.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Rail uses `.inspector` (⌥⌘C), avatars sit in `.toolbar`, Comment uses ⌘⌥M, and `@` mentions send system notifications with inline reply and thread jump.

```swift
EditorView(document: $document, remoteCursors: session.cursors)
    .inspector(isPresented: $showsComments) { CommentList(threads: document.threads, focused: $focusedThread) }
    .toolbar { PresenceAvatars(people: session.viewers) { jump(to: $0) }; Button("Comments", systemImage: "text.bubble") { showsComments.toggle() }.keyboardShortcut("c", modifiers: [.command, .option]) }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Launch Checklist</span><div class="dn-avatar-stack" aria-label="Viewers: Sam, Yao"><span class="dn-avatar" aria-hidden="true">S</span><span class="dn-avatar" aria-hidden="true">Y</span></div></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>Launch Checklist</h1><p>Rollout starts Wednesday at <span class="dn-cursor"><span>S<span class="dn-cursor-rest">am</span></span></span><span class="dn-anchor is-open">5% of new users</span>.</p><p><span class="dn-their-selection">Rollback flips the flag without touching legacy data.</span></p></article></div>
  </div>
  <aside class="ex-mac-inspector dn-rail" aria-label="Comments"><div class="dn-thread-card is-open">
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">Y</span><b>Yao<span>10m ago</span></b><p>Is 5% enough over two days? <span class="dn-mention">@Maya</span></p></div>
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">M</span><b>Maya<span>Just now</span></b><p>~4,000/day, plenty for crash signal.</p></div>
    <div class="dn-thread-actions"><input class="dn-input" placeholder="Reply" aria-label="Reply"></div>
  </div></aside>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Inline badges open `.fraction(0.4)` thread sheets keeping the anchor visible; toolbar Comment lists all threads in order with reply pinned above keyboard.

```swift
EditorView(document: $document).sheet(item: $openThread) { t in ThreadView(thread: t).presentationDetents([.fraction(0.4), .large]).presentationBackgroundInteraction(.enabled(upThrough: .fraction(0.4))) }
    .toolbar { Button("Comments", systemImage: "text.bubble") { showsAllComments = true } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Launch 2.0</button><button class="dn-icon-button" type="button" aria-label="All comments"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg></button></div><article class="dn-doc"><h2>Launch Checklist</h2><p>Rollout starts Wednesday at <span class="dn-anchor is-open">5% of new users</span>.</p></article></div>
  <div class="ex-sheet-panel">
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">Y</span><b>Yao<span>10m ago</span></b><p>Is 5% enough over two days? <span class="dn-mention">@Maya</span></p></div>
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">M</span><b>Maya<span>Just now</span></b><p>~4,000/day, plenty for crash signal.</p></div>
    <div class="dn-thread-actions"><input class="dn-input" placeholder="Reply" aria-label="Reply"><button class="dn-button is-sm" type="button">Resolve</button></div>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| Solo editing | Hides topbar avatar stack and comment rail until comments exist |
| Deleted anchor | Keeps thread in place with muted "Quoted text deleted" + snippet |
| Concurrent / Offline | Merges edits in arrival order (never locks); offline dims avatars with sync notice |
| Comment-only / Scale | Read-only body with Comment on selection; rail virtualizes by viewport + Mentions/Unresolved filter |

## Don'ts

- Assigning rainbow cursor/selection colors per collaborator or firing join/leave toasts.
- Dumping comments into a disconnected list at the bottom of the document.
- Making Resolve delete discussion history.
- Locking paragraphs while peers edit or notifying every reader on every comment.

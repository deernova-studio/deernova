# Video Feed

Full-bleed 9:16 vertical videos switched by vertical swipe. Chrome stays quiet: text sits along the bottom edge, actions stack at the right, and comments open without pausing playback. For multi-post streams, see [Feed](feed.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Video | 9:16 frame, one per screen; swipe, wheel, or arrow keys switch, preloading next | Yes |
| Source | Centered top tabs: Following, For You | Yes |
| Author & caption | Bottom overlay: avatar, name, "Follow"; max 2-line caption (tap expands) with indigo `#`/`@`; audio source | Yes |
| Action rail | Right vertical stack: Like, Comment, Bookmark, Share with counts below | Yes |
| Progress | 2px bottom scrubber; drag expands and shows timestamp | Yes |
| Audio | Muted by default on Web with top-left "Unmute"; persists once enabled | Web |
| Comments | Desktop side column, mobile half-height sheet; playback continues | Yes |

- **Pin to dark theme.** Set `data-theme="dark"` on root so white chrome never competes with video.
- **Minimal legibility scrims.** Top fade and bottom gradient to 88% `canvas` exist solely for contrast.
- **Icons and counts only.** `fill-selected` circles; liking fills heart solid without red or confetti; abbreviate counts (`12.4k`).
- **Comments never pause video.** Player shifts aside cleanly and restores layout when closed.
- **Keyboard and button parity.** On Web: `↑`/`↓` switch, `Space` pauses, `M` mutes, plus adjacent prev/next buttons.
- **Built-in stopping cue.** After 40 minutes of continuous play, insert a break screen ("Continue" / "Take a break").

## Web

Desktop and narrow/mobile layouts; avatar rules follow [Feed](feed.md).

```css
.dn-reels { display: grid; grid-template-columns: minmax(0, 1fr) auto; flex: 1; min-height: 0; gap: var(--space-4); padding: var(--space-4) var(--space-6); background: var(--canvas); color: var(--ink); }
.dn-reels-stage { display: flex; justify-content: center; align-items: flex-end; gap: var(--space-4); height: 100%; min-height: 0; }
.dn-reel { position: relative; height: 100%; aspect-ratio: 9 / 16; overflow: hidden; border-radius: var(--card-radius); background: var(--surface-sunken); }
.dn-reel > :is(img, video) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.dn-reel::before { content: ""; position: absolute; inset: 0 0 auto; z-index: 1; height: 22%; background: linear-gradient(color-mix(in srgb, var(--canvas) 70%, transparent), transparent); pointer-events: none; }
.dn-reel::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, color-mix(in srgb, var(--canvas) 88%, transparent) 75%); pointer-events: none; }
.dn-reel-tabs { position: absolute; top: var(--space-2); left: 0; right: 0; z-index: 2; display: flex; justify-content: center; gap: var(--space-5); font: var(--weight-medium) var(--type-body-size)/1 var(--font-sans); }
.dn-reel-tabs a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); text-decoration: none; }
.dn-reel-tabs a[aria-current="page"] { color: var(--ink); }
.dn-reel-mute { position: absolute; top: var(--space-3); left: var(--space-3); z-index: 1; }
.dn-reel-info { position: absolute; left: var(--space-4); right: var(--space-4); bottom: var(--space-5); z-index: 1; display: grid; gap: var(--space-1); }
.dn-reel-author { display: flex; align-items: center; gap: var(--space-2); font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-reel-caption { display: -webkit-box; margin: 0; overflow: hidden; font: var(--type-callout); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-reel-caption a { color: var(--link); text-decoration: none; white-space: nowrap; }
.dn-reel-sound { display: flex; align-items: center; gap: var(--space-1); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-reel-sound > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-reel-progress { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; height: 2px; background: var(--fill-selected); }
.dn-reel-progress > i { display: block; height: 100%; background: var(--ink); }
.dn-reel-side { display: grid; justify-items: center; gap: var(--space-4); padding-bottom: var(--space-5); }
.dn-reel-action { display: grid; justify-items: center; gap: var(--space-1); padding: 0; border: 0; background: none; color: var(--ink); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; cursor: pointer; }
.dn-reel-action > span { display: grid; place-items: center; width: 44px; height: 44px; border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-reel-action .dn-icon { width: var(--icon-size-lg); height: var(--icon-size-lg); }
.dn-reel-action[aria-pressed="true"] .dn-icon { fill: currentColor; }
.dn-reel > .dn-reel-side { position: absolute; right: var(--space-3); bottom: var(--space-12); z-index: 1; padding: 0; }
.dn-reel > .dn-reel-side ~ .dn-reel-info { right: 72px; }
.dn-reels-nav { display: grid; align-content: center; gap: var(--space-2); }
.dn-reel.is-full { width: 100%; height: 100%; aspect-ratio: auto; border-radius: 0; }
.dn-comments { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-comments-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); font: var(--type-headline); }
.dn-comments ul { flex: 1; min-height: 0; overflow-y: auto; margin: 0; padding: 0; list-style: none; }
.dn-comment { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--space-2); padding: var(--space-3) 0; font: var(--type-callout); }
.dn-comment b { display: block; color: var(--ink-secondary); font: var(--type-footnote); }
.dn-comment-like { display: grid; justify-items: center; color: var(--ink-tertiary); font: var(--type-caption); }
/* Narrow: video fills screen; actions sit bottom-right; source tabs sit top-center. */
.dn-reels-stage > .dn-reel > .dn-reel-tabs { display: none; }
@media (max-width: 760px) {
  .dn-reels { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0; }
  .dn-reels-nav { display: none; }
  .dn-reels-stage { position: relative; display: block; }
  .dn-reels-stage > .dn-reel { width: 100%; aspect-ratio: auto; border-radius: 0; }
  .dn-reels-stage > .dn-reel > .dn-reel-tabs { display: flex; }
  .dn-reels-stage > .dn-reel-side { position: absolute; right: var(--space-3); bottom: var(--space-8); z-index: 1; padding: 0; }
  .dn-reels-stage .dn-reel-info { right: 72px; }
  .dn-reels-stage .dn-reel-mute { left: auto; right: var(--space-3); }
  .dn-reels-stage .dn-reel-tabs { top: var(--space-1); }
}
```

```html
<div class="dn-app ex-page is-tall" data-theme="dark">
  <nav class="dn-sidebar" aria-label="Navigation">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">For You</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Following</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg><span class="dn-sidebar-label">Bookmarks</span></a>
    </div>
  </nav>
  <div class="dn-app-main">
    <div class="dn-reels">
      <div class="dn-reels-stage">
        <div class="dn-reel">
          <img src="assets/examples/halftone-dark.png" alt="An elk walking across snow">
          <nav class="dn-reel-tabs" aria-label="Source"><a href="#" aria-current="page">For You</a><a href="#">Following</a></nav>
          <button class="dn-button is-sm dn-reel-mute" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mute"/></svg>Unmute</button>
          <div class="dn-reel-info">
            <div class="dn-reel-author"><span class="dn-entry-avatar" aria-hidden="true">S</span>Sam Park<button class="dn-button is-sm" type="button">Follow</button></div>
            <p class="dn-reel-caption">Six a.m. across the snowfield—it walked twenty minutes before spotting me. <a href="#">#wildlife</a> <a href="#">#winter</a></p>
            <span class="dn-reel-sound"><svg class="dn-icon" aria-hidden="true"><use href="#dn-volume"/></svg>Original sound: Sam Park</span>
          </div>
          <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
        </div>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="Like, 12.4k"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>12.4k</button>
          <button class="dn-reel-action" type="button" aria-label="Comments, 368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="Bookmark, 905"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></span>905</button>
          <button class="dn-reel-action" type="button" aria-label="Share"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>Share</button>
        </div>
      </div>
      <div class="dn-reels-nav">
        <button class="dn-icon-button" type="button" aria-label="Previous video"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-up"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="Next video"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      </div>
    </div>
    <nav class="dn-feed-tabs" aria-label="Navigation">
      <a href="#" aria-current="page" aria-label="For You"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></a>
      <a href="#" aria-label="Following"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></a>
      <a href="#" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></a>
      <a href="#" aria-label="Bookmarks"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></a>
    </nav>
  </div>
</div>
```

### Narrow & Mobile Web

- Full-bleed video with no corner radius; rail overlays bottom-right, reserving `72` beside caption.
- Source tabs center at top; sidebar swaps to `dn-feed-tabs` ([Feed](feed.md)); first tap unmutes.

## Mac App

Native macOS shell (SwiftUI); layout, tokens, and copy match Web ([macOS](../../../deernova-style/references/scenes/macos.md)).

- Pinned to dark appearance (`.preferredColorScheme(.dark)`); comments open in `.inspector` while video shifts left and keeps playing.
- Trackpad swipe, `↑`/`↓`, `Space`, `M` match Web; fullscreen hides sidebar and toolbar.

```swift
NavigationSplitView {
    List(selection: $section) { ForEach(Section.allCases) { Label($0.title, systemImage: $0.symbol) } }
} detail: {
    ScrollView(.vertical) {
        LazyVStack(spacing: 0) { ForEach(feed.videos) { ReelView(video: $0).containerRelativeFrame(.vertical) } }
            .scrollTargetLayout()
    }
    .scrollTargetBehavior(.paging)
    .inspector(isPresented: $showsComments) { CommentsView(video: feed.current) }
}
.preferredColorScheme(.dark)
```

```html
<div class="ex-mac has-inspector" data-theme="dark">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">For You</span></div>
    <div class="ex-mac-body">
      <div class="dn-reels-stage">
        <div class="dn-reel">
          <img src="assets/examples/halftone-dark.png" alt="An elk walking across snow">
          <div class="dn-reel-info"><div class="dn-reel-author">Sam Park</div><p class="dn-reel-caption">Six a.m. across the snowfield—it walked twenty minutes before spotting me. <a href="#">#wildlife</a></p></div>
          <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
        </div>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="Like, 12.4k"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>12.4k</button>
          <button class="dn-reel-action" type="button" aria-label="Comments, 368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="Share"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>Share</button>
        </div>
      </div>
    </div>
  </div>
  <aside class="ex-mac-inspector dn-comments" aria-label="Comments">
    <div class="dn-comments-head">368 comments</div>
    <ul>
      <li class="dn-comment"><span class="dn-entry-avatar" aria-hidden="true">A</span><span><b>Alex Chen</b>That moment when it turns back is unreal</span><span class="dn-comment-like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>86</span></li>
      <li class="dn-comment"><span class="dn-entry-avatar" aria-hidden="true">S</span><span><b>Sam Park</b>Reply Maya Lin: Northeast ridge, 6 a.m., minus twenty.</span><span class="dn-comment-like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>9</span></li>
    </ul>
  </aside>
</div>
```

## iPhone App

Native iOS shell (SwiftUI); layout, tokens, and copy match Web; iPad uses Mac structure with touch sizing.

- Full-bleed video under status bar; single tap pauses, double-tap likes (single subtle heart), long-press shows speed and "Not interested".
- Comments open in a `.medium`/`.large` bottom sheet; Reduce Motion pauses on poster + play button instead of auto-advancing.

```swift
ScrollView(.vertical) {
    LazyVStack(spacing: 0) {
        ForEach(feed.videos) { ReelView(video: $0).containerRelativeFrame([.horizontal, .vertical]).onTapGesture(count: 2) { like($0) } }
    }
    .scrollTargetLayout()
}
.scrollTargetBehavior(.paging)
.ignoresSafeArea()
.sheet(isPresented: $showsComments) { CommentsView(video: feed.current).presentationDetents([.medium, .large]) }
.preferredColorScheme(.dark)
```

```html
<div class="ex-device">
  <div class="ex-phone is-media" data-density="touch" data-theme="dark">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="dn-reel is-full">
        <img src="assets/examples/halftone-dark.png" alt="An elk walking across snow">
        <nav class="dn-reel-tabs" aria-label="Source"><a href="#">Following</a><a href="#" aria-current="page">For You</a></nav>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="Like, 12.4k"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>12.4k</button>
          <button class="dn-reel-action" type="button" aria-label="Comments, 368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="Bookmark, 905"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></span>905</button>
          <button class="dn-reel-action" type="button" aria-label="Share"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>Share</button>
        </div>
        <div class="dn-reel-info">
          <div class="dn-reel-author">Sam Park<button class="dn-button is-sm" type="button">Follow</button></div>
          <p class="dn-reel-caption">Six a.m. across the snowfield—it walked twenty minutes before spotting me. <a href="#">#wildlife</a> <a href="#">#winter</a></p>
          <span class="dn-reel-sound"><svg class="dn-icon" aria-hidden="true"><use href="#dn-volume"/></svg>Original sound: Sam Park</span>
        </div>
        <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
      </div>
    </div>
    <div class="ex-ios-dock">
      <div class="dn-glass dn-glass-group" role="group" aria-label="Tab bar">
        <button class="dn-glass-button" type="button" aria-label="Home" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Messages"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="Profile"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></button>
      </div>
      <button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="Record"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Buffering next | Poster frame + centered small `spinner`—never a black frame |
| Slow network | Auto-drop quality with transient top-left "Switched to smooth playback" |
| Deleted / unavailable | "This video was deleted by the author", advancing after 1s |
| Sensitive | Blurred poster + "May be sensitive" and "Watch anyway" |
| Extended watch | After 40 min, insert "You've watched 40 minutes" with "Continue" and "Take a break" |
| Empty Following | "No new videos from people you follow" + "Browse For You" |

## Don'ts

- Playing audio unmuted on Web load or re-muting each clip.
- Colored rail buttons, red hearts with floating confetti, or sticker/countdown overlays.
- Pausing or obscuring the video when comments open.
- Unbounded caption lines or heavy dark gradient blocks.
- Gesture-only Web switching without keyboard and button controls.
- Endless auto-play with no stopping prompt.

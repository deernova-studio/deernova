# Loading & Skeletons

Feedback while waiting: loaders, skeletons, and progress bars. Show what is happening and roughly how long it will take without shifting layout when content arrives.

**Required**: approximate content shape (lines, cards, table), whether progress is known, and expected duration.

## Picking the Right Style

| Situation | Use | Placement |
| --- | --- | --- |
| Short button action (<2s) | `spinner` inside button, fixed width | Inside [Button](button.md) |
| Initial content load with known shape | Skeleton | In place of content |
| AI thinking, searching, file I/O, tool run | Matching curve loader + status line | End of thread, see [Step Row](step-row.md) |
| Active list or sidebar item | `spinner` loader | Item's icon slot |
| Long task with known progress | Determinate progress bar + % or ETA | Task container |
| Unknown-duration wait (paging, refresh) | Thin indeterminate bar | Top of region |

## Sizes

<!-- tokens:skeleton -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `skeleton-line-height` | 12 | 14 | 12 | Height of each skeleton text line. |

| Token | Value | Usage |
| --- | --- | --- |
| `progress-height` | `4px` | Progress bar height. |
| `shimmer-duration` | `1600ms` | Duration of one shimmer sweep across skeletons and text. (Web only) |
<!-- /tokens -->

- **Skeleton**: `fill-selected` shapes matching final layout (`skeleton-line-height`, `radius-xs`, 60% last line; circles for avatars/icons; card outlines) with a `shimmer-duration` sweep.
- **Text shimmer**: `ink-tertiary` text swept by `ink-secondary` over `shimmer-duration`. Use only where a loader icon won't fit (e.g., an active sidebar title); never pair with a running curve loader.
- **Progress bar**: height `progress-height`, `radius-full`, `fill-selected` track, `accent` fill, paired with `caption` tabular percentage or ETA (or a 30% oscillating bar when indeterminate).

## Loaders

Loader definitions, stop behavior, and Web/SwiftUI usage live in [Loaders](../../../deernova-material/references/loaders.md) (`deernova-material`). In UI:

- **AI running states**: `thinking`, `deep-thinking`, `searching`, `reading`, `writing`, `working`—only in the thread's trailing status line, max one per screen.
- **All other loading**: `spinner` (buttons, list/sidebar items, active steps and tasks).
- **Awaiting user**: replace animation with static `waiting` icon.
- **Size & color**: `icon-size-md` default (`icon-size-sm` in buttons, status-circle size in task lists) via `--loader-size`. Inherits text color (`ink-secondary` in status row, `ink` in active steps).

## Rules

- Skip loading UI if resolved within 300ms; once shown, hold for at least 500ms to prevent flicker.
- Size skeletons to real content so nothing jumps; cap at one viewport; omit button text and fine details.
- Use one indicator per region (never stack a spinner on a skeleton; one page-level loader at a time).
- After 10s, add a brief note ("Large file, taking a moment") and a Cancel button if cancellable. On failure, swap in-place to reason + Retry without modals.
- Under reduced motion, freeze shimmers and indeterminate bars (show numeric progress only), slow `spinner` to 2.4s/turn, and render curves statically (handled by `deernova-material`).

## Web

Render loaders with `<dn-loader name="thinking">` per `deernova-material` ([Loaders](../../../deernova-material/references/loaders.md)); the CSS below handles component sizing. Mark skeletons with `aria-busy="true"` and an accessible loading label, then clear on load; use `<progress>` or `role="progressbar"` with `aria-valuenow`.

```css
dn-loader { display: inline-grid; flex: none; place-items: center; }
dn-loader > .dn-loader { width: var(--loader-size, var(--icon-size-md)); height: var(--loader-size, var(--icon-size-md)); }
.dn-button dn-loader { --loader-size: var(--icon-size-sm); }
.dn-skeleton { display: grid; gap: var(--space-2); }
.dn-skeleton-line, .dn-skeleton-block, .dn-skeleton-dot {
  background: var(--fill-selected) linear-gradient(90deg, transparent 0%, var(--fill-hover) 40%, var(--fill-selected) 50%, var(--fill-hover) 60%, transparent 100%) no-repeat;
  background-size: 200% 100%;
  animation: dn-shimmer var(--shimmer-duration) linear infinite;
}
.dn-skeleton-line { height: var(--skeleton-line-height); border-radius: var(--radius-xs); }
.dn-skeleton-line:last-child { width: 60%; }
.dn-skeleton-block { border-radius: var(--card-radius); }
.dn-skeleton-dot { flex: none; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); }
.dn-skeleton-row { display: flex; align-items: center; gap: var(--space-3); }
.dn-skeleton-row > .dn-skeleton { flex: 1; }
@keyframes dn-shimmer { from { background-position: 150% 0; } to { background-position: -50% 0; } }
.dn-shimmer-text {
  background: linear-gradient(90deg, var(--ink-tertiary) 0%, var(--ink-tertiary) 40%, var(--ink-secondary) 50%, var(--ink-tertiary) 60%, var(--ink-tertiary) 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: dn-shimmer var(--shimmer-duration) linear infinite;
}
.dn-progress { display: flex; align-items: center; gap: var(--space-3); }
.dn-progress-track { position: relative; flex: 1; height: var(--progress-height); overflow: hidden; border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-progress-bar { --value: 40%; width: var(--value); height: 100%; border-radius: inherit; background: var(--accent); transition: width var(--duration-base) var(--ease-standard); }
.dn-progress-track.is-indeterminate .dn-progress-bar { position: absolute; width: 30%; animation: dn-progress var(--shimmer-duration) var(--ease-standard) infinite alternate; }
@keyframes dn-progress { from { left: 0; } to { left: 70%; } }
.dn-progress-label { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) {
  .dn-skeleton-line, .dn-skeleton-block, .dn-skeleton-dot, .dn-shimmer-text, .dn-progress-track.is-indeterminate .dn-progress-bar { animation: none; }
  .dn-shimmer-text { color: var(--ink-tertiary); background: none; }
}
```

```html
<div class="dn-stack">
  <div class="dn-skeleton-row" aria-busy="true" aria-label="Loading">
    <span class="dn-skeleton-dot"></span>
    <div class="dn-skeleton"><span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span></div>
  </div>
  <div class="dn-skeleton" aria-busy="true" aria-label="Loading">
    <span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span><span class="dn-skeleton-line"></span>
  </div>
  <div class="dn-running" role="status"><dn-loader name="thinking"></dn-loader>Thinking<span class="dn-running-time">8s</span></div>
  <div class="dn-running" role="status"><dn-loader name="working"></dn-loader>Running command<span class="dn-running-time">npm test</span></div>
  <div class="dn-row"><button class="dn-button is-primary" type="button" aria-busy="true"><dn-loader name="spinner"></dn-loader>Save</button><span class="dn-running"><dn-loader name="spinner"></dn-loader>Searching</span></div>
  <div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Upload progress"><div class="dn-progress-bar"></div></div><span class="dn-progress-label">40%, ~2 min left</span></div>
  <div class="dn-progress"><div class="dn-progress-track is-indeterminate" role="progressbar" aria-label="Refreshing"><div class="dn-progress-bar"></div></div></div>
</div>
```

Update `--value` dynamically from JS for determinate progress.

## SwiftUI

Use system `ProgressView()` for standard spinners and `ProgressView(value:)` with `.tint(.brandAccent)` for progress bars; see `deernova-material` ([Loaders](../../../deernova-material/references/loaders.md)) for curve loaders. Build skeletons by applying `.redacted(reason: .placeholder)` to real views (with an optional moving gradient mask disabled under Reduce Motion).

## Don'ts

- Hand-roll CSS border spinners, rotating `@keyframes`, GIFs, or third-party spinners—always use `<dn-loader>`.
- Show a blank screen with a centered spinner, over-detail skeletons, or flash loaders for <300ms actions.
- Stack a spinner on a skeleton, run multiple spinners or >1 curve loader on screen, or use AI curve loaders for buttons/lists.
- Keep animating while waiting for user input, or use colored progress bars and shimmers.

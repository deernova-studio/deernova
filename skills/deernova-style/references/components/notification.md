# Notifications

Events that occur while the user isn't looking: completed background tasks, pending AI approvals, mentions, or sync failures. Three escalating tiers: **badges** (dots or counts on sidebar items and icons), **notification center** (bell popover in the top bar), and **OS notifications**. For events in the user's current view, use a [Banner or Toast](banner.md) or inline feedback; see [Feedback & Notifications](../foundations/feedback.md).

**Required**: type (done / needs you / failed / mention), title (who or what), one-line body (what happened and what's next), timestamp, target destination, and an optional quick action.

## Sizes

<!-- tokens:notification -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `badge-size` | 16 | 18 | 16 | Height and minimum width for numeric badges. |

| Token | Value | Usage |
| --- | --- | --- |
| `badge-dot-size` | `8px` | Diameter of unread and status indicator dots. |
| `notification-panel-width` | `360px` | Notification center popover width. |
| `notification-panel-max-height` | `480px` | Max height for notification center popover; list scrolls internally. |
<!-- /tokens -->

## What to Notify

| Type | Examples | Badge | Notification Center | OS Notification |
| --- | --- | --- | --- | --- |
| Needs you | AI awaiting approval, review request | `ink` dot | Yes | When window is unfocused |
| Failed | Background job or sync failure | `danger` dot | Yes | When window is unfocused |
| Done | Long task (>1 min) or export finished | `ink` dot (clears on view) | Yes | Only if "notify on completion" is on |
| Mention | Comment `@mention`, shared doc | Count | Yes | Per user settings |

- **Never notify** for the user's own immediate actions, marketing, or release notes.
- Deduplicate: if a retried task fails again, update the existing item instead of sending another.
- Batch similar bursts ("3 tasks completed"); expand details on click.

## Badges

- **Dot**: `badge-dot-size` diameter, `radius-full`. Default `ink` (new/waiting); `danger` for failures. Placed before sidebar items or at the top-right of icon buttons.
- **Count**: use only when quantity matters (unread mentions, pending approvals). Height and min-width `badge-size`, 4px horizontal padding, `radius-full`, `accent` fill, `on-accent` text, `caption` semibold proportional figures; cap at `99+`.
- Add a 2px background-colored ring when overlapping an icon. Clear immediately once viewed; max one badge per target; never use color for non-type distinctions.

## Notification Center

- **Trigger**: bell icon button on the right of the top bar with an unread dot (or count for mentions); shortcut optional.
- **Popover**: opens below the bell using [Popover](sheet.md) styling, width `notification-panel-width`, max height `notification-panel-max-height`, internally scrolling list.
- **Header**: "Notifications" (`headline`) on the left, "Mark all read" plain button on the right.
- **Groups**: "Today" and "Earlier" in `caption` `ink-tertiary`.
- **Rows**:
  - Left: `icon-size-lg` circle (`fill-selected`) with `icon-size-sm` type icon (check for done, `danger` close for failure, pause for waiting, avatar for mention).
  - First line: single-line truncated title (`callout` semibold `ink` when unread, regular when read) + right-aligned time (`caption` `ink-tertiary`) + `badge-dot-size` `ink` dot when unread.
  - Body: `callout` `ink-secondary`, max 2 lines. Whole row is clickable (`fill-hover`) to navigate and mark read.
  - Optional single small secondary quick action (e.g., "View changes"); never place destructive or approval actions here.
- **Empty & retention**: center "No new notifications" in `callout` `ink-tertiary` without illustration. Retain for 30 days; keep read items visible.

## OS Notifications

- Deliver only when the app is in the background, unfocused, or viewing another thread.
- Request permission only when first needed (e.g., starting a long task) with a one-line explanation—never at launch.
- Title = thread or doc name (fallback: app name). Body = one clear sentence ("3 files ready to write — needs approval", "Export complete, 128 pages", "Sync failed: offline"). Clicking jumps straight to the item.
- At most two safe actions ("View", "Remind later"); never approve destructive operations from OS notifications. Group toggles in Settings (Needs you & Failed on by default).
- Web: prefix tab title with count `(2) Weekly draft` and dot the favicon; send browser notifications only while hidden.

## Web

Give the bell button `aria-label="Notifications, 2 unread"` (update dynamically), use `role="dialog"` with a heading for the panel, and mark unread items for screen readers inside a `<ul>`.

```css
.dn-dot { display: inline-block; flex: none; width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-dot.is-danger { background: var(--danger); }
.dn-badge {
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  min-width: var(--badge-size);
  height: var(--badge-size);
  padding: 0 4px;
  border-radius: var(--radius-full);
  background: var(--accent);
  color: var(--on-accent);
  font: var(--weight-semibold) var(--type-caption-size)/1 var(--font-sans);
  font-variant-numeric: proportional-nums;
}
.dn-icon-button > .dn-dot, .dn-icon-button > .dn-badge { position: absolute; box-shadow: 0 0 0 2px var(--badge-ring, var(--canvas)); }
.dn-icon-button > .dn-dot { top: 5px; right: 5px; }
.dn-icon-button > .dn-badge { top: 0; left: 55%; }

.dn-notifications { display: flex; flex-direction: column; width: min(var(--notification-panel-width), 100vw - 2 * var(--space-2)); max-height: var(--notification-panel-max-height); padding: 0; overflow: hidden; }
.dn-notifications-head { display: flex; flex: none; align-items: center; justify-content: space-between; gap: var(--space-2); padding: var(--space-2) var(--space-2) var(--space-1) var(--space-4); }
.dn-notifications-title { min-width: 0; margin: 0; font: var(--type-headline); overflow-wrap: anywhere; }
.dn-notifications-head > .dn-button { flex: none; }
.dn-notifications-list { margin: 0; padding: 0 var(--space-1) var(--space-1); overflow: auto; overscroll-behavior: contain; list-style: none; }
.dn-notifications-group { padding: var(--space-2) var(--space-3) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-notification {
  position: relative;
  display: grid;
  grid-template-columns: var(--icon-size-lg) minmax(0, 1fr);
  gap: 2px var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--menu-radius);
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard);
}
@media (hover: hover) { .dn-notification:hover { background: var(--fill-hover); } }
.dn-notification:active { background: var(--fill-selected); }
.dn-notification-icon { display: grid; grid-row: span 3; place-items: center; width: var(--icon-size-lg); height: var(--icon-size-lg); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink-secondary); }
.dn-notification-icon > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-notification-icon.is-success { color: var(--success); }
.dn-notification-icon.is-danger { color: var(--danger); }
.dn-notification-icon.is-waiting { color: var(--ink); }
.dn-notification-head { display: flex; align-items: baseline; gap: var(--space-2); min-width: 0; }
.dn-notification-title { min-width: 0; margin: 0; overflow: hidden; color: var(--ink); font: var(--weight-regular) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-notification-time { flex: none; margin-left: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-notification-body { display: -webkit-box; margin: 0; overflow: hidden; color: var(--ink-secondary); font: var(--type-callout); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-notification > .dn-button { grid-column: 2; justify-self: start; margin-top: var(--space-1); }
.dn-notification.is-unread .dn-notification-title { font-weight: var(--weight-semibold); }
.dn-notification.is-unread .dn-notification-head::after { content: ""; flex: none; align-self: center; width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-notifications-empty { margin: 0; padding: var(--space-6) var(--space-4); color: var(--ink-tertiary); font: var(--type-callout); text-align: center; }
```

```html
<div class="dn-stack">
  <div class="dn-row">
    <button class="dn-icon-button" type="button" aria-label="Notifications, unread"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-dot"></span></button>
    <button class="dn-icon-button" type="button" aria-label="Notifications, 3 unread"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge">3</span></button>
    <button class="dn-icon-button" type="button" aria-label="Notifications, 120 unread"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge">99+</span></button>
  </div>
  <div class="dn-popover dn-notifications" role="dialog" aria-labelledby="nt">
    <div class="dn-notifications-head"><h3 class="dn-notifications-title" id="nt">Notifications</h3><button class="dn-button is-plain is-sm" type="button">Mark all read</button></div>
    <ul class="dn-notifications-list">
      <li class="dn-notifications-group">Today</li>
      <li class="dn-notification is-unread"><span class="dn-notification-icon is-waiting"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pause"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">Weekly draft</p><span class="dn-notification-time">2m ago</span></div><p class="dn-notification-body">3 files ready to write — needs approval.</p></li>
      <li class="dn-notification is-unread"><span class="dn-notification-icon is-danger"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">Sync failed</p><span class="dn-notification-time">18m ago</span></div><p class="dn-notification-body">Network offline. 3 notes queued and will retry automatically.</p><button class="dn-button is-sm" type="button">Retry now</button></li>
      <li class="dn-notifications-group">Earlier</li>
      <li class="dn-notification"><span class="dn-notification-icon is-success"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span><div class="dn-notification-head"><p class="dn-notification-title">Export complete</p><span class="dn-notification-time">Yesterday 14:20</span></div><p class="dn-notification-body">Annual-Summary.pdf, 128 pages.</p></li>
    </ul>
  </div>
</div>
```

`--badge-ring` defaults to `canvas`; override `--badge-ring` on the wrapper when an icon sits on another surface.

## SwiftUI

- **Badges**: use `.badge(count)` on tabs/lists, or `.overlay(alignment: .topTrailing)` with `Circle().fill(.ink).frame(width: 8, height: 8)` for dots. Set the app icon badge via `UNUserNotificationCenter.current().setBadgeCount(_:)` counting only "needs you" and "mentions".
- **Notification center**: a toolbar `Button` opening a `.popover` with a `List` of `HStack` rows (circle icon slot + `VStack(alignment: .leading)` with title, `.lineLimit(2)` body, timestamp).
- **OS notifications**: send via `UNUserNotificationCenter` with `threadIdentifier` set to the thread ID and up to two safe `UNNotificationCategory` actions; call `requestAuthorization` only when first needed.

## Don'ts

- Notify users about their own immediate actions or marketing updates.
- Repeat identical alerts or spam unbatched bursts.
- Send OS notifications for items currently in view, or ask for permission at app launch.
- Write vague copy ("You have a new notification") or link clicks only to the home screen.
- Allow approving destructive actions from OS notifications or the notification list.
- Overuse numeric badges or use color to code categories beyond failure/status.

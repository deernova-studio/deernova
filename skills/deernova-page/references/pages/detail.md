# Detail

Open one record to read and edit in full: a task, order, contact, or project. Unlike the preview pane in [list](list.md), this dedicated page gives room for body, properties, and activity.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Destination back button (list name, no center title), Share and More on right | Yes |
| Title | Editable title; one status [tag](../../../deernova-style/references/components/tag.md) below | Yes |
| Body | Description, checklist, attachments, capped at `content-max` | Yes |
| Properties | Right pane (`pane-width`) for inline-editable fields (label left, value right) | When present |
| Activity | Below body: chronological changes (muted lines) and comments (avatar, name, time), input last | No |

- **Body left, properties right (`pane-width`)**: Independent scroll so metadata never pushes body below the fold.
- **Auto-save on blur/toggle**: No Save button; show inline errors while keeping input (batch submits use [form](../../../deernova-style/references/components/form.md)).
- **Whole-record actions in More**: Deleting returns to the named list ("‹ My Tasks", or default list via direct link) with an Undo [banner](../../../deernova-style/references/components/banner.md).

## Web

```css
.dn-detail { display: grid; grid-template-columns: minmax(0, 1fr) var(--pane-width); flex: 1; min-height: 0; }
.dn-detail-main { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-8) var(--page-margin) var(--space-12); }
.dn-detail-main > * { max-width: var(--content-max); margin-inline: auto; }
.dn-detail-title { margin: 0 0 var(--space-2); color: var(--ink); font: var(--type-title); }
.dn-detail-status { margin-bottom: var(--space-6); }
.dn-detail-main p { margin: 0 0 var(--space-3); font: var(--type-body); }
.dn-detail-aside { min-height: 0; overflow-y: auto; padding: var(--space-6) var(--space-4); border-left: var(--stroke-line) solid var(--line); }
.dn-props { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--space-1) var(--space-4); margin: 0; }
.dn-props dt { color: var(--ink-tertiary); font: var(--type-callout); }
.dn-props dd { display: flex; align-items: center; min-height: var(--row-height); margin: 0; padding: 0 var(--space-2); border-radius: var(--row-radius); color: var(--ink); font: var(--type-callout); }
@media (hover: hover) { .dn-props dd:hover { background: var(--fill-hover); } }
.dn-props dd > .dn-avatar { margin-right: var(--space-2); }
.dn-detail-summary { display: none; }
.dn-detail-section { margin-top: var(--space-8); }
.dn-detail-heading { display: flex; align-items: baseline; gap: var(--space-2); margin: 0 0 var(--space-2); color: var(--ink); font: var(--type-headline); }
.dn-detail-heading > span { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-activity-log { display: grid; gap: var(--space-4); margin: var(--space-3) 0 var(--space-5); padding: 0; list-style: none; }
.dn-activity-log time { margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-activity-change { display: grid; padding-left: calc(var(--icon-size-lg) + var(--space-3)); color: var(--ink-secondary); font: var(--type-callout); }
.dn-activity-comment { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px var(--space-3); }
.dn-activity-comment > .dn-avatar { grid-row: span 2; }
.dn-activity-comment > b { color: var(--ink); font: var(--type-callout); font-weight: var(--weight-medium); }
.dn-detail-main .dn-activity-comment > p { justify-self: start; margin: 0; }
.dn-detail-section > .dn-rows { margin-inline: calc(-1 * var(--row-padding-x)); }
.dn-comment-box { display: flex; align-items: center; gap: var(--space-3); }
/* Narrow: collapse aside into 2-line summary + "All properties"; stick comment box to bottom on mobile */
@media (max-width: 960px) {
  .dn-detail { grid-template-columns: minmax(0, 1fr); }
  .dn-detail-aside { display: none; }
  .dn-detail-status { margin-bottom: var(--space-3); }
  .dn-detail-summary { display: grid; justify-items: start; gap: var(--space-1); margin-bottom: var(--space-6); }
  .dn-detail-summary > .dn-props { justify-self: stretch; }
}
@media (max-width: 760px) {
  .dn-detail-main { padding-bottom: 0; }
  .dn-comment-box { position: sticky; bottom: 0; margin-inline: calc(-1 * var(--page-margin)); padding: var(--space-2) var(--page-margin) calc(var(--space-2) + env(safe-area-inset-bottom)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>My Tasks</button>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-detail">
      <article class="dn-detail-main">
        <div>
          <h2 class="dn-detail-title">Draft settings interaction spec</h2>
          <div class="dn-detail-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>Due today 18:00</span></div>
          <div class="dn-detail-summary">
            <dl class="dn-props"><dt>Owner</dt><dd><span class="dn-avatar is-sm" aria-hidden="true">M</span>Maya Lin</dd><dt>Due</dt><dd>Today 18:00</dd></dl>
            <button class="dn-button is-plain is-sm" type="button" aria-expanded="false">All properties<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          </div>
          <p>Cover Account, Notifications, and Appearance. Explain iCloud Sync off behavior; omit obvious notes.</p>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">Checklist<span>1 / 2</span></h3>
            <ul class="dn-rows">
              <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Inventory current settings options" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">Inventory current settings options</span></span></li>
              <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Document iCloud Sync off behavior"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">Document iCloud Sync off behavior</span></span></li>
            </ul>
          </section>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">Attachments</h3>
            <ul class="dn-rows">
              <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">settings-structure.pdf</span></a><span class="dn-rows-meta">2.4 MB</span></li>
            </ul>
          </section>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">Activity</h3>
            <ol class="dn-activity-log">
              <li class="dn-activity-change"><span>Maya Lin moved due date from Dec 4 to today<time>Yesterday</time></span></li>
              <li class="dn-activity-comment"><span class="dn-avatar is-sm" aria-hidden="true">A</span><b>Alex Chen<time>Today 10:12</time></b><p>Should Sign Out live in the Account group?</p></li>
            </ol>
            <div class="dn-comment-box"><span class="dn-avatar is-sm" aria-hidden="true">M</span><input class="dn-input" type="text" placeholder="Write a comment, @ to mention" aria-label="Write a comment"></div>
          </section>
        </div>
      </article>
      <aside class="dn-detail-aside" aria-label="Properties">
        <dl class="dn-props">
          <dt>Owner</dt><dd><span class="dn-avatar is-sm" aria-hidden="true">M</span>Maya Lin</dd>
          <dt>Due</dt><dd>Today 18:00</dd>
          <dt>Project</dt><dd>Settings Redesign</dd>
        </dl>
      </aside>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Below `breakpoint-md`: hide aside; show `.dn-detail-summary` (2–3 properties + "All properties") under title.
- Below `breakpoint-sm`: sticky bottom `.dn-comment-box` with safe-area padding; truncate long back list names.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Properties in `.inspector` (`⌥⌘I`); no back button inside split view (stand-alone windows show parent list); More in toolbar, context menu, and menu bar.

```swift
TaskDetail(task: task)
    .inspector(isPresented: $showsProperties) {
        Form { LabeledContent("Owner", value: task.owner); LabeledContent("Due", value: task.due, format: .dateTime.month().day()) }
    }
    .toolbar { ShareLink(item: task.url); Menu("More", systemImage: "ellipsis") { TaskActions(task: task) } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><div class="dn-glass dn-glass-group"><button class="dn-glass-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-glass-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></div>
    <div class="ex-mac-body dn-detail-main">
      <div>
        <h3 class="dn-detail-title">Draft settings interaction spec</h3>
        <div class="dn-detail-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>Due today 18:00</span></div>
        <p>Cover Account, Notifications, and Appearance. Explain iCloud Sync off behavior.</p>
        <section class="dn-detail-section">
          <h3 class="dn-detail-heading">Checklist<span>1 / 2</span></h3>
          <ul class="dn-rows">
            <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Inventory current settings options" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">Inventory current settings options</span></span></li>
            <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="Complete: Document iCloud Sync off behavior"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">Document iCloud Sync off behavior</span></span></li>
          </ul>
        </section>
      </div>
    </div>
  </div>
  <aside class="ex-mac-inspector" aria-label="Properties">
    <dl class="dn-props"><dt>Owner</dt><dd>Maya Lin</dd><dt>Due</dt><dd>Today 18:00</dd><dt>Project</dt><dd>Settings Redesign</dd></dl>
  </aside>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Show 2–3 key properties below title + "All properties" push link; More menu holds destructive Delete (returns with Undo toast, no confirmation); comment input pins above keyboard.

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space3) {
        Text(task.title).font(.deernovaTitle); PropertySummary(task: task)
        NavigationLink("All properties") { TaskProperties(task: task) }; Text(task.body)
    }.padding(.horizontal, Deernova.pageMargin)
}
.navigationBarTitleDisplayMode(.inline)
.toolbar { Menu("More", systemImage: "ellipsis.circle") { TaskActions(task: task) } }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>My Tasks</button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <h3 class="dn-detail-title">Draft settings interaction spec</h3>
      <div><span class="dn-tag is-warning"><span class="dn-dot"></span>Due today 18:00</span></div>
      <ul class="dn-list">
        <li class="dn-list-row">Owner<span class="dn-list-value">Maya Lin</span></li>
        <li class="dn-list-row">Due<span class="dn-list-value">Today 18:00</span></li>
        <li class="dn-list-row">All properties<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <p>Cover Account, Notifications, and Appearance. Explain iCloud Sync off behavior.</p>
    </div>
  </div>
</div>
```

## States

| State | Presentation |
| --- | --- |
| Missing or deleted | "This task was deleted" + "Back to All Tasks" (+ "Restore from Trash" if applicable) |
| No permission | "This task belongs to Design" + "Request access"; show title if readable |
| Read-only | Plain text fields (no disabled inputs); note "Read-only" in properties (no top banner) |
| Concurrent edit | Show collaborator avatar beside edited field; preserve both copies on conflict |
| Loading | [Skeletons](../../../deernova-style/references/components/skeleton.md) matching title, body, and properties |

## Don'ts

- Repeating title in toolbar and body, or adding a "Task Detail" subtitle.
- Stacking dozens of properties above the body.
- Per-field Edit buttons or bottom Save/Cancel bars on auto-saving records.
- Persistent Delete buttons, confirmation modals instead of Undo, or grayed-out read-only inputs.
- Generic "Back" labels or missing back targets on shared links.

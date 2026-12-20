# Version History

A document's past snapshots: who changed what and when, with full-page restore or selective text recovery. Opens from More › Version History over the document pane.

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Topbar | "Viewing Nov 18, 14:02", Show changes toggle, Restore this version, Close | Yes |
| Body | Read-only snapshot; Show changes marks additions and deletions inline | Yes |
| Version list | Right rail grouped by day; timestamp, editors, named versions bolded first | Yes |
| Summary | Muted line under each row: "Edited 3 paragraphs, added 1 image" | Yes |

- **Session-grouped & named milestones.** Continuous writing merges into hourly versions (listing concurrent editors); named milestones stay bolded, never expire, and filter via "Named only".
- **Accessible diffs & safe restore.** Additions use `success-soft` + underline; deletions use `danger` + strikethrough. Restoring duplicates the snapshot as latest without losing the prior draft (toast "Restored to Nov 18, 14:02" + Undo, no confirmation).
- **Read-only recovery.** Select text to Copy or Copy as new page; clicking body notes "Historical version — restore to edit."

## Web

```css
.dn-history { display: grid; grid-template-columns: minmax(0, 1fr) 260px; flex: 1; min-height: 0; }
.dn-history > .dn-editor-scroll { background: var(--surface-sunken); }
.dn-history .dn-doc { padding: var(--space-8) var(--space-10); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); background: var(--canvas); }
.dn-history-toggle { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--ink-secondary); font: var(--type-callout); white-space: nowrap; }
.dn-history-toggle > .dn-switch { margin: 0; }
.dn-doc ins { background: var(--success-soft); color: var(--ink); text-decoration: underline; text-decoration-color: var(--success); text-underline-offset: 3px; }
.dn-doc del { color: var(--danger); text-decoration: line-through; }
.dn-versions { display: flex; flex-direction: column; gap: var(--row-gap); min-height: 0; overflow-y: auto; margin: 0; padding: var(--space-3) var(--space-2) var(--space-6); border-left: var(--stroke-line) solid var(--line); list-style: none; }
.dn-versions > .dn-version-day { padding: var(--space-4) var(--row-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-versions > .dn-version-day:first-child { padding-top: 0; }
.dn-version { display: grid; gap: 2px; padding: var(--space-2) var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-version:hover { background: var(--fill-hover); } }
.dn-version[aria-current="true"] { background: var(--fill-selected); }
.dn-version > b { font: var(--weight-semibold) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
.dn-version > span { font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-version > small { color: var(--ink-tertiary); font: var(--type-footnote); }
/* Narrow: this is the version's own page; the list is the page before it. */
.dn-history-narrow { display: none; }
@media (max-width: 760px) {
  .dn-history { grid-template-columns: minmax(0, 1fr); }
  .dn-history > .dn-editor-scroll { padding-top: var(--space-6); background: var(--canvas); }
  .dn-history .dn-doc { padding: 0; border: 0; background: none; }
  .dn-history .dn-versions, .dn-history-wide { display: none; }
  .dn-history-narrow { display: inline-flex; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-icon-button dn-history-wide" type="button" aria-label="Close version history"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    <button class="dn-icon-button dn-history-narrow" type="button" aria-label="Back to versions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <h2 class="dn-toolbar-title"><span><span class="dn-history-wide">Viewing </span>Nov 18, 14:02<span class="dn-history-wide"> version</span></span></h2>
    <div class="dn-toolbar-actions"><label class="dn-history-toggle dn-history-wide"><input class="dn-switch" type="checkbox" role="switch" checked>Show changes</label><button class="dn-icon-button dn-history-narrow" type="button" aria-label="More: show changes"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-button is-primary" type="button"><span class="dn-history-wide">Restore this version</span><span class="dn-history-narrow">Restore</span></button></div>
  </header>
  <div class="dn-history">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>Launch Checklist</h1>
      <p>Rollout starts <del>Tuesday</del><ins>Wednesday</ins> at 5% of new users; monitor crash<ins> and sync</ins> rates before 30%.</p>
      <p>Rollback flips the flag without touching legacy data. <del>Migration ships with client.</del></p>
      <h2>Pre-launch</h2><ul><li>Run full migration dry-run</li><li><del>Send internal memo Monday</del></li></ul>
    </article></div>
    <ul class="dn-versions" aria-label="Versions">
      <li class="dn-version-day">Today</li>
      <li><a class="dn-version" href="#"><span>10:30 to now</span><small>Maya, Sam  Edited 2 paragraphs</small></a></li>
      <li class="dn-version-day">Nov 18</li>
      <li><a class="dn-version" href="#" aria-current="true"><span>14:02</span><small>Yao  5 edits, 2 deleted</small></a></li>
      <li><a class="dn-version" href="#"><b>Pre-launch final</b><span>11:20</span><small>Maya</small></a></li>
    </ul>
  </div>
</div></div>
```

### Narrow Screens

- Opens as the full-screen version list; tapping pushes the snapshot with Back, Restore, and Show changes (default on) in More.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Local docs use File › Revert To › Browse All Versions; cloud docs use a window-sized sheet with Left/Right stepping, `.defaultAction` Restore, and Esc close.

```swift
.sheet(isPresented: $showsHistory) {
    HStack(spacing: 0) { VersionPreview(version: selectedVersion, showsChanges: showsChanges); Divider(); List(versions, selection: $selectedVersion) { VersionRow(version: $0) }.frame(width: 260) }
        .frame(minWidth: 820, minHeight: 560)
        .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Done") { showsHistory = false } }; ToolbarItem { Toggle("Show changes", isOn: $showsChanges) }; ToolbarItem(placement: .confirmationAction) { Button("Restore this version", action: restore).keyboardShortcut(.defaultAction) } }
}
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Nov 18, 14:02</span><button class="dn-button is-primary is-sm" type="button">Restore this version</button></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>Launch Checklist</h1><p>Rollout starts <del>Tuesday</del><ins>Wednesday</ins> at 5% of new users; monitor crash<ins> and sync</ins> rates.</p><h2>Pre-launch</h2><ul><li>Run full migration dry-run</li><li><del>Send internal memo Monday</del></li></ul></article></div>
  </div>
  <ul class="dn-versions ex-mac-inspector" aria-label="Versions">
    <li class="dn-version-day">Today</li><li><a class="dn-version" href="#"><span>10:30 to now</span><small>Maya, Sam</small></a></li>
    <li class="dn-version-day">Nov 18</li><li><a class="dn-version" href="#" aria-current="true"><span>14:02</span><small>Yao</small></a></li>
    <li><a class="dn-version" href="#"><b>Pre-launch final</b><span>11:20</span><small>Maya</small></a></li>
  </ul>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Day-grouped list pushes the snapshot with top-right Restore; swipe left to name a version.

```swift
List { ForEach(versionsByDay) { day in Section(day.title) { ForEach(day.versions) { v in NavigationLink(value: v) { VersionRow(version: v) }.swipeActions { Button("Name") { rename(v) } } } } } }
    .navigationTitle("Version History").navigationDestination(for: Version.self) { VersionPreview(version: $0).toolbar { Button("Restore") { restore($0) } } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button></div>
  <h3 class="ex-ios-large">Version History</h3>
  <section class="dn-list-section"><p class="dn-list-header">Today</p><ul class="dn-list"><li class="dn-list-row">10:30 to now<span class="dn-list-value">Maya, Sam</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
  <section class="dn-list-section"><p class="dn-list-header">Nov 18</p><ul class="dn-list"><li class="dn-list-row">14:02<span class="dn-list-value">Yao</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row"><b>Pre-launch final</b><span class="dn-list-value">11:20</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
</div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| New doc | Single "Created" row; Restore disabled |
| Heavy diff | Marks changed paragraphs with a left bar; click to inspect word-level diff |
| Past retention | Free keeps 30 days; footer row "Older versions require Team plan" without locking the list |
| Restore failed / Deleted child | Banner ("Network disconnected, not restored" + Retry); deleted subpages are labeled "(deleted)" and stay in Trash |

## Don'ts

- Saving a new version per keystroke or showing timestamps without editor names and summaries.
- Marking diffs with red/green color alone, omitting underline and strikethrough.
- Prompting "Current content will be lost" before a non-destructive restore, or allowing edits in history.

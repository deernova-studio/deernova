# AI Task

Autonomous multi-minute work where AI edits code, organizes files, or compiles research while the user steps away and returns to review outputs and approve risky actions.

## Sections

Tasks share components with [AI Chat](chat.md), but invert the focus:

| | AI Chat | AI Task |
| --- | --- | --- |
| Focus | The conversation | Outputs: diffs, files, previews |
| User flow | Back-and-forth turns | Delegate, leave, return to decide |
| Concurrency | One thread at a time | Parallel runs from task list |
| Layout | Centered thread; preview on demand | Narrow left log; wide workspace always open |

The table below covers **one-off tasks**. For recurring scheduled agents, see [Long-Running Agents](#long-running-agents).

| Section | Contents | Required |
| --- | --- | --- |
| New Task | Top composer (project + model below) for one-line tasks; toolbar "New" [sheet](../../../deernova-style/references/components/sheet.md) for multi-field config | Yes |
| Task List | [Single-column list](list.md) grouped by Needs Attention, Running, Done; status icon, title, step/outcome | Yes |
| Toolbar | Title, concrete progress ("Step 3 of 4, 2m 14s elapsed"), and always-visible "Stop" button while running | Yes |
| Log Pane | Left resizable pane (`clamp(300px, 30%, 440px)`): prompt, [plan](../../../deernova-style/references/components/task-list.md), collapsible [steps](../../../deernova-style/references/components/step-row.md) | Yes |
| Approval | Inline [approval card](../../../deernova-style/references/components/approval.md) at log bottom showing exact command | When needed |
| Follow-up | Bottom composer in log; mid-run notes apply on the next step | Yes |
| Workspace | Remaining width: Changes (files + diff), Preview, Terminal, "Undo all". Text-only reports align flush left next to log (`content-max`) | Yes |

- **Keep workspace primary and plan visible.** Outputs take most of the width; pin the plan atop the log before acting.
- **Color follows status only; state progress concretely.** Vermilion loader for running, `warning` for waiting, `success` for done; show step counts and elapsed time.
- **Stop only for real risk.** Gate mutations, deletions, sends, payments, and pushes (never reads/tests); show raw command with "Allow once" and "Always allow".
- **Run in background and keep outputs reversible.** Waiting tasks float to top + trigger [notification](../../../deernova-style/references/components/notification.md); support per-file diffs and "Undo all".
- **Persist user-resized log width** (`clamp(300px, 30%, 440px)`, drag/double-click reset/16px arrow keys) and **preserve existing product modals, filters, and bulk actions**.

### Long-Running Agents

Recurring scheduled agents keep the two-layer structure with these differences:

| | One-off Task | Long-Running Agent |
| --- | --- | --- |
| Creation | Top composer | Toolbar "New goal" [sheet](../../../deernova-style/references/components/sheet.md) |
| Groups | Waiting, Running, Done | Real product states: Needs Attention, Running, Scheduled, Paused, Archived (never "Done"; Scheduled ≠ Running) |
| Group order | Fixed | Needs Attention first; collapsible headers ("Archived" collapsed); hide empty groups |
| Row detail | Current step/outcome | Last outcome + next run ("Last run 09:00 found 2 issues; next run tomorrow 09:00") |
| Log pane | Prompt, plan, steps | Omit long static prompt; collapsible per-run headers (time + outcome) |
| Goal info | Top of log | Workspace "Goal info" tab (prompt, cadence, model, permissions, workspace) + "Edit" |
| Toolbar | Progress + Stop | Status + next run, "Run now", "Pause", "More" |
| Workspace | Changes, Preview, Terminal | Usually text reports, capped at `content-max` and left-aligned next to log |

- **Match product states and always show next run** (or "Paused, won't auto-run").

## Web

Layout CSS, JS resizer, and HTML for desktop and mobile browsers; responsive rules follow below.

```css
.dn-agent-home { max-width: var(--content-max); margin-inline: auto; }
.dn-agent-home > .dn-composer-stack { margin-bottom: var(--space-4); }
.dn-agent-state { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-tertiary); }
.dn-agent-state.is-waiting { color: var(--warning); }
.dn-agent-state.is-done { color: var(--success); }
dn-loader.dn-agent-state { --loader-size: var(--icon-size-md); color: var(--brand); }
.dn-agent-progress { display: flex; align-items: baseline; gap: var(--space-2); margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; white-space: nowrap; }
/* Log column width scales with viewport (300–440px); resizer script updates grid-template-columns */
.dn-agent { display: grid; grid-template-columns: clamp(300px, 30%, 440px) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-agent-log { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-right: var(--stroke-line) solid var(--line); }
/* Wider hit target around the 1px divider */
.dn-agent-resizer { position: absolute; inset-block: 0; right: calc(var(--space-1) * -1); z-index: 1; width: var(--space-2); cursor: col-resize; touch-action: none; }
.dn-agent-resizer::after { content: ""; position: absolute; inset-block: 0; left: calc(50% - var(--stroke-line) / 2); width: var(--stroke-line); transition: background-color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) { .dn-agent-resizer:hover::after { background: var(--line-control); } }
.dn-agent-resizer:active::after { background: var(--line-control); }
.dn-agent-scroll { display: flex; flex-direction: column; flex: 1; gap: var(--space-3); min-height: 0; overflow-y: auto; padding: var(--space-4); }
.dn-agent-dock { padding: 0 var(--space-4) var(--space-4); }
.dn-agent-work { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-agent-work-body { flex: 1; min-height: 0; overflow: auto; padding: var(--space-3) var(--space-4); }
.dn-agent-work-body > .dn-changes { margin: 0 0 var(--space-3); }
/* Text-only workspace: capped at content-max and aligned flush left next to the log */
.dn-agent-work-body.is-text { padding: var(--space-5) var(--space-6); }
.dn-agent-work-body.is-text > * { max-width: var(--content-max); margin-inline: 0 auto; }
/* Long-running agents: collapsible status groups */
.dn-agent-group + .dn-agent-group { margin-top: var(--space-5); }
.dn-agent-group > summary { display: flex; align-items: center; gap: var(--space-1); margin: 0; list-style: none; cursor: pointer; }
.dn-agent-group > summary::-webkit-details-marker { display: none; }
.dn-agent-group > summary > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-agent-group:not([open]) > summary > .dn-icon { transform: rotate(-90deg); }
.dn-agent-group > summary > .dn-agent-count { margin-left: auto; font-variant-numeric: tabular-nums; }
.dn-agent-state.is-idle { color: var(--ink-tertiary); }
/* Collapsible per-run log entry */
.dn-agent-run > summary { display: flex; align-items: baseline; gap: var(--space-2); padding: var(--space-1) 0; color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); list-style: none; cursor: pointer; }
.dn-agent-run > summary::-webkit-details-marker { display: none; }
.dn-agent-run > summary > span { color: var(--ink-tertiary); font-weight: var(--weight-regular); font-variant-numeric: tabular-nums; }
.dn-change[aria-current="true"] { background: var(--fill-selected); }
/* Shown on narrow viewports to open the collapsed workspace */
.dn-agent-open-work { display: none; }
@media (max-width: 960px) {
  .dn-agent { grid-template-columns: minmax(0, 1fr); }
  .dn-agent-resizer, .dn-agent-work, .dn-agent-progress { display: none; }
  .dn-agent-open-work { display: inline-flex; }
  .dn-agent-log .dn-approval-actions { flex-direction: column; align-items: stretch; }
  .dn-agent-log .dn-approval-actions > :first-child { margin-right: 0; }
}
```

Task list (top composer + status groups):

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Tasks</span></h2></header>
  <div class="dn-app-content"><div class="dn-agent-home">
    <div class="dn-composer-stack">
      <div class="dn-composer"><textarea rows="2" aria-label="New task" placeholder="Delegate a task, e.g. replace hardcoded colors in settings"></textarea><button class="dn-send" type="button" aria-label="Start" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
      <div class="dn-composer-meta"><button class="dn-meta-button" type="button" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><b>deernova</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><button class="dn-meta-button" type="button" aria-haspopup="menu"><b>DeepSeek V3</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button></div>
    </div>
    <ul class="dn-rows">
      <li class="dn-rows-group">Needs Attention</li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="Waiting"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Add dark theme to settings</span><span class="dn-rows-detail">Approval needed: npm install --save-dev stylelint</span></a><span class="dn-rows-meta">2m ago</span></li>
      <li class="dn-rows-group">Running</li>
      <li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="Running"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">Compare competitor pricing</span><span class="dn-rows-detail">Step 2 of 5: Reading pricing pages</span></a><span class="dn-rows-meta">6m elapsed</span></li>
      <li class="dn-rows-group">Done</li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-done" aria-label="Done"><use href="#dn-success"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Fix checkout timeout</span><span class="dn-rows-detail">Edited 3 files, all tests passed</span></a><span class="dn-rows-meta">10:42</span></li>
    </ul>
  </div></div>
</div></div>
```

Task detail (left log paused at approval card; right workspace showing files and diff):

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Tasks</button>
    <h2 class="dn-toolbar-title"><span>Add dark theme to settings</span></h2>
    <span class="dn-agent-progress">Step 3 of 4, 2m 14s elapsed</span>
    <div class="dn-toolbar-actions"><button class="dn-button is-plain dn-agent-open-work" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg>Changes 2</button><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg>Stop</button></div>
  </header>
  <div class="dn-agent">
    <div class="dn-agent-log">
      <div class="dn-agent-scroll">
        <div class="dn-message-user">Add dark theme to settings using design tokens, then run tests</div>
        <ul class="dn-task-list" aria-label="Plan">
          <li class="dn-task is-done"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-success"/></svg>Find hardcoded colors</li>
          <li class="dn-task" aria-current="step"><dn-loader name="spinner"></dn-loader>Add color lint check</li>
          <li class="dn-task"><span class="dn-task-glyph" aria-hidden="true"></span>Run test suite</li>
        </ul>
        <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Edit</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
        <div class="dn-approval" role="group" aria-labelledby="ex-agent-ap">
          <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-agent-ap">Run command</h3><span class="dn-approval-status">Waiting for approval</span></div>
          <p class="dn-approval-body">Updates package-lock.json.</p>
          <pre class="dn-approval-code">npm install --save-dev stylelint</pre>
          <div class="dn-approval-actions"><button class="dn-button is-plain" type="button">Deny</button><button class="dn-button" type="button">Always allow <span class="dn-approval-scope">This project</span></button><button class="dn-button is-primary" type="button">Allow once</button></div>
        </div>
      </div>
      <div class="dn-agent-dock"><div class="dn-composer"><textarea rows="1" aria-label="Follow-up" placeholder="Add note for next step"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
      <div class="dn-agent-resizer" role="separator" aria-orientation="vertical" aria-label="Resize log pane" aria-valuemin="300" aria-valuemax="640" tabindex="0"></div>
    </div>
    <section class="dn-agent-work" aria-label="Workspace">
      <div class="dn-panel-tabs">
        <div class="dn-panel-tablist" role="tablist" aria-label="Workspace"><button type="button" role="tab" aria-selected="true" id="ex-task-changes-tab" aria-controls="ex-task-changes-tab-panel">Changes 2</button><button type="button" role="tab" aria-selected="false">Preview</button><button type="button" role="tab" aria-selected="false">Terminal</button></div>
        <div class="dn-panel-actions"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg>Undo all</button></div>
      </div>
      <div role="tabpanel" id="ex-task-changes-tab-panel" aria-labelledby="ex-task-changes-tab" class="dn-agent-work-body">
        <ul class="dn-changes"><li class="dn-change" aria-current="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/settings/settings.css</span><span class="dn-approval-total"><span class="dn-diff-add">+18</span><span class="dn-diff-del">−12</span></span></li><li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/styles/tokens.css</span><span class="dn-approval-total"><span class="dn-diff-add">+4</span></span></li></ul>
        <div class="dn-diff">
          <div class="dn-diff-line"><span>24</span><span> </span><span>.settings-row {</span></div>
          <div class="dn-diff-line is-del"><span>25</span><span>−</span><span>  background: #ffffff;</span></div>
          <div class="dn-diff-line is-add"><span>25</span><span>+</span><span>  background: var(--surface);</span></div>
          <div class="dn-diff-fold">Show 40 unchanged lines</div>
        </div>
      </div>
    </section>
  </div>
</div></div>
```

Log divider behavior (drag, double-click reset, arrow keys, `localStorage` persistence capped at 50% width):

```js
const agent = document.querySelector('.dn-agent'), handle = agent.querySelector('.dn-agent-resizer'), KEY = 'agent-log-width';
const save = w => { try { localStorage.setItem(KEY, String(w)); } catch {} };
const setWidth = w => { const v = Math.round(Math.min(Math.max(w, 300), Math.max(300, agent.clientWidth / 2))); agent.style.gridTemplateColumns = `${v}px minmax(0, 1fr)`; handle.setAttribute('aria-valuenow', v); return v; };
const reset = () => { agent.style.removeProperty('grid-template-columns'); handle.removeAttribute('aria-valuenow'); try { localStorage.removeItem(KEY); } catch {} };
try { const saved = Number(localStorage.getItem(KEY)); if (saved) setWidth(saved); } catch {}
handle.addEventListener('pointerdown', down => {
  handle.setPointerCapture(down.pointerId);
  const left = agent.getBoundingClientRect().left, move = e => save(setWidth(e.clientX - left));
  handle.addEventListener('pointermove', move);
  handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move), { once: true });
});
handle.addEventListener('dblclick', reset);
handle.addEventListener('keydown', e => {
  const now = handle.parentElement.offsetWidth;
  if (e.key === 'ArrowLeft') save(setWidth(now - 16));
  else if (e.key === 'ArrowRight') save(setWidth(now + 16));
  else if (e.key === 'Home') reset();
  else return;
  e.preventDefault();
});
```

Long-running agents list (toolbar creation, collapsible status groups):

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Goals</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button" aria-haspopup="dialog"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New goal</button></div></header>
  <div class="dn-app-content"><div class="dn-agent-home">
    <details class="dn-agent-group" open><summary class="dn-rows-group">Needs Attention<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="Waiting"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Daily production error check</span><span class="dn-rows-detail">Approval needed: restart 2 payment-worker instances</span></a><span class="dn-rows-meta">09:04</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">Running<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="Running"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">Track Q1 hiring goal</span><span class="dn-rows-detail">Reading interview notes</span></a><span class="dn-rows-meta">3m elapsed</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">Scheduled<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="Scheduled"><use href="#dn-history"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Monday weekly digest</span><span class="dn-rows-detail">Last Mon 10:00 wrote 3 pages; next run Mon 10:00</span></a><span class="dn-rows-meta">Mon</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">Paused<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="Paused"><use href="#dn-pause"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Sync support tickets</span><span class="dn-rows-detail">Paused, won't auto-run: authorization expired</span></a><span class="dn-rows-meta">Nov 30</span></li></ul></details>
    <details class="dn-agent-group"><summary class="dn-rows-group">Archived<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">6</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="Archived"><use href="#dn-folder"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Holiday on-call monitor</span><span class="dn-rows-detail">Archived Nov 12</span></a></li></ul></details>
  </div></div>
</div></div>
```

Long-running agent detail (per-run collapsible log, left-aligned text report in workspace):

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Goals</button>
    <h2 class="dn-toolbar-title"><span>Daily production error check</span></h2>
    <span class="dn-agent-progress">Scheduled for tomorrow 09:00</span>
    <div class="dn-toolbar-actions"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>Run now</button><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pause"/></svg>Pause</button><button class="dn-icon-button" type="button" aria-label="More" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </header>
  <div class="dn-agent">
    <div class="dn-agent-log">
      <div class="dn-agent-scroll">
        <details class="dn-agent-run" open><summary>Today 09:00<span>2 issues found</span></summary><div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Read</span><span class="dn-step-summary">Last 24h error logs</span><span class="dn-step-meta">2.1s</span></div></div></details>
        <details class="dn-agent-run"><summary>Yesterday 09:00<span>No new issues</span></summary></details>
      </div>
      <div class="dn-agent-dock"><div class="dn-composer"><textarea rows="1" aria-label="Follow-up" placeholder="Add note for next run"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
      <div class="dn-agent-resizer" role="separator" aria-orientation="vertical" aria-label="Resize log pane" aria-valuemin="300" aria-valuemax="640" tabindex="0"></div>
    </div>
    <section class="dn-agent-work" aria-label="Workspace">
      <div class="dn-panel-tabs"><div class="dn-panel-tablist" role="tablist" aria-label="Workspace"><button type="button" role="tab" aria-selected="true" id="ex-goal-report-tab" aria-controls="ex-goal-report-panel">Today's report</button><button type="button" role="tab" aria-selected="false">Goal info</button></div></div>
      <div role="tabpanel" id="ex-goal-report-panel" aria-labelledby="ex-goal-report-tab" class="dn-agent-work-body is-text"><div class="dn-message-assistant"><p><strong>payment-worker memory leak.</strong> Both instances climbed to 1.8 GB after 03:00, matching last night's deploy. Recommend restarting both and reverting.</p></div></div>
    </section>
  </div>
</div></div>
```

### Narrow & Mobile Web

- List keeps top composer ("New goal" opens bottom sheet). Below `breakpoint-md`: workspace collapses behind toolbar "Changes N", progress hides if crowded, approval buttons stack vertically with primary at bottom.

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Three-column `NavigationSplitView`: sidebar task list, middle log (`.navigationSplitViewColumnWidth(min: 300, ideal: 360, max: 440)`), workspace with toolbar segmented picker and Stop (⌘.).
- Waiting approvals trigger notifications and Dock badges; long-running agents use `Section(isExpanded:)` in sidebar ("Archived" collapsed) and `.sheet` `Form` for creation.

```swift
NavigationSplitView {
    List(tasks, selection: $selected) { TaskRow(task: $0) }
        .toolbar { Button("New Task", systemImage: "plus", action: newTask) }
} content: {
    TaskLog(task: selected).safeAreaInset(edge: .bottom) { Composer(prompt: "Add note for next step") }
} detail: {
    Workspace(task: selected, tab: tab).toolbar {
        Picker("Workspace", selection: $tab) { Text("Changes").tag(WorkspaceTab.changes); Text("Preview").tag(WorkspaceTab.preview); Text("Terminal").tag(WorkspaceTab.terminal) }.pickerStyle(.segmented)
        Button("Stop", systemImage: "stop.circle", action: selected.stop).keyboardShortcut(".")
    }
}
```

```html
<div class="ex-mac has-list has-log">
  <nav class="ex-mac-sidebar" aria-label="Tasks">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">Needs Attention</p><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-waiting"/></svg><span class="dn-sidebar-label">Add dark theme</span></a>
    <p class="dn-sidebar-heading">Running</p><a class="dn-sidebar-item" href="#"><dn-loader class="dn-agent-state" name="spinner"></dn-loader><span class="dn-sidebar-label">Compare pricing</span></a>
    <p class="dn-sidebar-heading">Done</p><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-sidebar-label">Fix timeout</span></a>
  </nav>
  <div class="ex-mac-col">
    <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Edit</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
    <div class="dn-approval" role="group" aria-labelledby="ex-mac-ap"><div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-mac-ap">Run command</h3></div><pre class="dn-approval-code">npm install -D stylelint</pre><div class="dn-approval-actions"><button class="dn-button is-plain" type="button">Deny</button><button class="dn-button is-primary" type="button">Allow once</button></div></div>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Add dark theme to settings</span><div class="dn-segmented" role="group" aria-label="Workspace"><button type="button" aria-pressed="true">Changes</button><button type="button" aria-pressed="false">Preview</button><button type="button" aria-pressed="false">Terminal</button></div><button class="dn-glass dn-glass-button" type="button" aria-label="Stop"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg></button></div>
    <div class="ex-mac-body">
      <ul class="dn-changes"><li class="dn-change" aria-current="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">settings.css</span><span class="dn-approval-total"><span class="dn-diff-add">+18</span><span class="dn-diff-del">−12</span></span></li></ul>
      <div class="dn-diff"><div class="dn-diff-line is-del"><span>25</span><span>−</span><span>  background: #ffffff;</span></div><div class="dn-diff-line is-add"><span>25</span><span>+</span><span>  background: var(--surface);</span></div></div>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- Root grouped list puts Needs Attention first with bottom composer; detail switches Log / Changes via segmented picker and opens directly to pending approvals with stacked buttons (primary at bottom).
- Background runs update via notifications and Live Activities; long-running agents use collapsible groups, top-right sheet, and Log / Goal info detail.

```swift
NavigationStack {
    List { Section("Needs Attention") { ForEach(waiting) { TaskRow(task: $0) } }; Section("Running") { ForEach(running) { TaskRow(task: $0) } }; Section("Done") { ForEach(done) { TaskRow(task: $0) } } }
        .navigationTitle("Tasks").safeAreaInset(edge: .bottom) { Composer(prompt: "Delegate a task") }
        .navigationDestination(for: AgentTask.self) { task in TaskDetail(task: task).toolbar { Button("Stop", systemImage: "stop.circle", action: task.stop) } }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"></div><h3 class="ex-ios-large">Tasks</h3>
    <ul class="dn-rows">
      <li class="dn-rows-group">Needs Attention</li><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="Waiting"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Add dark theme to settings</span><span class="dn-rows-detail">Approval needed: install stylelint</span></a></li>
      <li class="dn-rows-group">Running</li><li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="Running"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">Compare competitor pricing</span><span class="dn-rows-detail">Step 2 of 5</span></a></li>
      <li class="dn-rows-group">Done</li><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-done" aria-label="Done"><use href="#dn-success"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">Fix checkout timeout</span><span class="dn-rows-detail">Edited 3 files, all tests passed</span></a></li>
    </ul>
  </div>
  <div class="ex-ios-dock"><div class="dn-composer"><textarea rows="1" aria-label="New task" placeholder="Delegate a task"></textarea><button class="dn-send" type="button" aria-label="Start" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
</div></div>
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Tasks</button><button class="dn-icon-button" type="button" aria-label="Stop"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg></button></div>
    <div class="dn-segmented" role="group" aria-label="View"><button type="button" aria-pressed="true">Log</button><button type="button" aria-pressed="false">Changes 2</button></div>
    <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Edit</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
    <div class="dn-approval" role="group" aria-labelledby="ex-ios-ap"><div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-ios-ap">Run command</h3><span class="dn-approval-status">Waiting for approval</span></div><pre class="dn-approval-code">npm install --save-dev stylelint</pre><div class="dn-approval-actions ex-stack-actions"><button class="dn-button is-plain" type="button">Deny</button><button class="dn-button" type="button">Always allow <span class="dn-approval-scope">This project</span></button><button class="dn-button is-primary" type="button">Allow once</button></div></div>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| Running | Active plan step spins; log tail shows current command + elapsed time |
| Waiting approval | Card pins at log bottom; task moves to Needs Attention with pending action |
| Step failed | Step shows reason; AI logs skip or retry without aborting |
| User stopped | Stops at current step; keeps edits, offers "Resume" and "Undo changes" |
| Completed | Summary of results/gaps; plan checked; workspace on Changes; moves to Done |
| Goal scheduled | Moves to Scheduled with gray icon, last result + next run; toolbar shows next run |
| Goal paused | Moves to Paused with pause reason + "won't auto-run"; "Pause" swaps to "Resume" |
| Goal archived | Moves to collapsed Archived group; detail read-only with "Restore" and "Delete" |

## Don'ts

- Center the log like chat or hide outputs behind an optional drawer.
- Show only a spinner with "Working..." instead of concrete step progress.
- Prompt for file reads or test runs, or hide raw commands behind generic text.
- Bury Stop in menus, or finish with "Done!" without diffs and undo.
- Pause or drop tasks when navigating away, or strip existing modals/filters/bulk actions to fit a template.
- Group long-running agents under "Done", lump Scheduled/Paused into Running, put static prompts atop the log, or center 680px prose in a wide workspace.
- Lock the log pane to a rigid narrow column without a resize handle.

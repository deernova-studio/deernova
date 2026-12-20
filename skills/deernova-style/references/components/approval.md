# Confirmations & Approvals

Inline card when AI pauses for user sign-off: **permission request** (command, write, network), **plan approval**, or **change review**. Collapses to one line after decision.

**Inputs**: action (`verb + object`), payload (command, files, URL, plan, or diff), impact, optional "Always allow" scope, and post-decision summary.

## Sizes

<!-- tokens:approval -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `diff-line-height` | 20 | 22 | 22 | Line height in diff views. |

| Token | Value | Usage |
| --- | --- | --- |
| `diff-gutter-width` | `40px` | Line-number gutter width in diff views. |
| `approval-code-max-height` | `160px` | Max height for command and argument blocks in approval cards; scrolls internally. |
<!-- /tokens -->

- Card: `surface-raised`, `stroke-line` `line` border, `card-radius`, padding `card-padding-y` × `card-padding-x`, no shadow, width `<= content-max`.
- Header: `icon-size-md` icon (`ink`), `headline` action title, trailing `caption` "Waiting for confirmation" (`ink-tertiary`).
- Body: `callout` (`ink-secondary`) impact line (`space-1` below header); `surface-sunken` `radius-sm` monospace block (max `approval-code-max-height`, internal scroll) for commands/URLs, numbered list for plans, file list for changes.
- Actions (`space-3` below body, default [button](button.md)): "Decline" (`is-plain`, left), "Always allow" + `ink-secondary` scope, primary "Allow once" (right).

## Permission Requests

- State action, target, and location; show raw commands verbatim.
- Offer "Always allow" only for safe repeatable actions with revocable scope (session, project, command).
- **Destructive** (delete, force-push, payment, external send, outside workspace): `danger` icon + warning, `is-primary is-danger` action button, no "Always allow".
- Declining lets AI adapt or stop; sending a new prompt in Composer also declines and redirects.

## Plan Approval

- Title "Plan", numbered verb-led steps matching [task lists](task-list.md); converts in place to a task list upon approval. Collapse >5 steps to "4 more steps".
- Actions: "Edit" (`is-plain`, loads into Composer) and primary "Start".

## Change Review

- Title states count ("Modified 3 files"); trailing tabular totals `+42` (`success`) `−8` (`danger`).
- File rows (`button-height-md`): icon, middle-truncated monospace path, line counts, chevron; tag "New" / "Deleted".
- Diff (`diff-gutter-width` gutter, `diff-line-height` rows): `+` on `success-soft`, `−` on `danger-soft`, fold long unchanged blocks ("Show 24 unchanged lines"). Never use color without `+`/`−`.
- Actions match state: "Decline / Apply" before write, "Revert / Keep" after write (optional per-file controls).

## After Decision

- Collapse (`duration-base` height) to an expandable [step-row](step-row.md) summary (`ink-secondary`); never delete decided cards. Timeout/stop collapses to "Unresolved, run stopped" (`ink-tertiary`).

## Pending Behavior

- Show one pending card at thread bottom; add "2 more" on the right when queued.
- Auto-scroll only when at thread bottom; otherwise show "1 pending confirmation" on scroll-to-bottom.
- Status switches to "Waiting for confirmation" (`waiting` icon); Composer Stop declines all and stops.
- Background threads show an `ink` dot in sidebar and notify when permitted.
- Keyboard: Tab through actions (primary last); empty Composer maps ⌘-Return to primary and Esc to decline (after overlays, see [Composer](composer.md#keyboard-and-ime)). No countdowns.

## Web

`role="group"` + `aria-labelledby` on title; announce via `aria-live="assertive"` without stealing focus.

```css
.dn-approval {
  box-sizing: border-box;
  display: grid;
  gap: var(--space-1);
  width: 100%;
  min-width: 0;
  max-width: var(--content-max);
  padding: var(--card-padding-y) var(--card-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  background: var(--surface-raised);
  color: var(--ink);
}
.dn-approval-head { display: flex; align-items: center; gap: var(--space-2); min-width: 0; }
.dn-approval-head > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-approval-title { margin: 0; overflow: hidden; font: var(--type-headline); text-overflow: ellipsis; white-space: nowrap; }
.dn-approval-status { flex: none; margin-left: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-approval-body { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-approval-code { margin: var(--space-2) 0 0; max-height: var(--approval-code-max-height); overflow: auto; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink); font: var(--type-code); white-space: pre-wrap; overflow-wrap: anywhere; }
.dn-approval-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-top: var(--space-3); }
.dn-approval-actions > :first-child { margin-right: auto; }
.dn-approval-scope { color: var(--ink-secondary); }
.dn-approval.is-danger .dn-approval-head > .dn-icon, .dn-approval-warning { color: var(--danger); }
.dn-approval-warning { margin: 0; font: var(--type-callout); }
.dn-approval-plan { margin: var(--space-2) 0 0; padding-left: 1.4em; color: var(--ink); font: var(--type-body); }
.dn-approval-plan li + li { margin-top: var(--space-1); }
.dn-approval-total { display: inline-flex; gap: var(--space-2); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); font-variant-numeric: tabular-nums; }
.dn-diff-add { color: var(--success); }
.dn-diff-del { color: var(--danger); }
.dn-changes { margin: var(--space-2) 0 0; padding: 0; list-style: none; }
.dn-change { display: flex; align-items: center; gap: var(--space-2); height: var(--button-height-md); padding: 0 var(--space-2); border-radius: var(--radius-sm); font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans); }
@media (hover: hover) { .dn-change:hover { background: var(--fill-hover); } }
.dn-change > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-change-path { min-width: 0; overflow: hidden; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); text-overflow: ellipsis; white-space: nowrap; }
.dn-change-tag { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); }
.dn-change .dn-approval-total { margin-left: auto; }
.dn-diff { margin: var(--space-1) 0 var(--space-2); overflow-x: auto; border-radius: var(--radius-sm); background: var(--surface-sunken); font: var(--weight-regular) var(--type-code-size)/var(--diff-line-height) var(--font-mono); }
.dn-diff-line { display: grid; grid-template-columns: var(--diff-gutter-width) 1.2em max-content; min-height: var(--diff-line-height); color: var(--ink); white-space: pre; }
.dn-diff-line > span:first-child { padding-right: var(--space-2); color: var(--ink-tertiary); text-align: right; font-variant-numeric: tabular-nums; }
.dn-diff-line.is-add { background: var(--success-soft); }
.dn-diff-line.is-del { background: var(--danger-soft); }
.dn-diff-line.is-add > span:nth-child(2) { color: var(--success); }
.dn-diff-line.is-del > span:nth-child(2) { color: var(--danger); }
.dn-diff-fold { padding: 0 var(--space-2) 0 calc(var(--diff-gutter-width) + 1.2em); color: var(--ink-tertiary); font-family: var(--font-sans); font-size: var(--type-caption-size); }
.dn-approval-done { display: flex; align-items: center; gap: var(--space-1); min-height: var(--button-height-md); color: var(--ink-secondary); font: var(--type-body); }
.dn-approval-done > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
```

Permission request and destructive action:

```html
<div class="dn-stack">
  <div class="dn-approval" role="group" aria-labelledby="ap1">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ap1">Run command</h3><span class="dn-approval-status">Waiting for confirmation</span></div>
    <p class="dn-approval-body">Runs inside deernova-style and updates node_modules.</p>
    <pre class="dn-approval-code">npm install @deernova/style@latest</pre>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">Decline</button>
      <button class="dn-button" type="button">Always allow <span class="dn-approval-scope">this project</span></button>
      <button class="dn-button is-primary" type="button">Allow once</button>
    </div>
  </div>
  <div class="dn-approval is-danger" role="group" aria-labelledby="ap2">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg><h3 class="dn-approval-title" id="ap2">Delete 12 files</h3><span class="dn-approval-status">Waiting for confirmation</span></div>
    <p class="dn-approval-warning">This action cannot be undone.</p>
    <pre class="dn-approval-code">rm -rf dist/ releases/old/</pre>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">Decline</button>
      <button class="dn-button is-primary is-danger" type="button">Delete 12 files</button>
    </div>
  </div>
</div>
```

Plan approval and collapsed decision rows:

```html
<div class="dn-stack">
  <div class="dn-approval" role="group" aria-labelledby="ap3">
    <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg><h3 class="dn-approval-title" id="ap3">Plan</h3><span class="dn-approval-status">Waiting for confirmation</span></div>
    <ol class="dn-approval-plan">
      <li>Read the weekly draft and last week's report</li>
      <li>Reorganize sections into progress, risks, and next steps</li>
      <li>Write the result to weekly.md</li>
    </ol>
    <div class="dn-approval-actions">
      <button class="dn-button is-plain" type="button">Edit</button>
      <button class="dn-button is-primary" type="button">Start</button>
    </div>
  </div>
  <div class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Allowed npm test</div>
  <div class="dn-approval-done"><svg class="dn-icon" aria-hidden="true"><use href="#dn-skipped"/></svg>Declined writing 3 files</div>
</div>
```

Change review with one expanded diff:

```html
<div class="dn-approval" role="group" aria-labelledby="ap4">
  <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg><h3 class="dn-approval-title" id="ap4">Modified 3 files</h3><span class="dn-approval-total"><span class="dn-diff-add">+42</span><span class="dn-diff-del">−8</span></span></div>
  <ul class="dn-changes">
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">docs/weekly.md</span><span class="dn-approval-total"><span class="dn-diff-add">+3</span><span class="dn-diff-del">−2</span></span></li>
  </ul>
  <div class="dn-diff" role="table" aria-label="Changes in docs/weekly.md">
    <div class="dn-diff-line"><span>12</span><span> </span><span>## This Week</span></div>
    <div class="dn-diff-line is-del"><span>13</span><span>−</span><span>- Homepage redesign in progress</span></div>
    <div class="dn-diff-line is-add"><span>13</span><span>+</span><span>- Homepage redesign finalized for handoff</span></div>
    <div class="dn-diff-line is-add"><span>14</span><span>+</span><span>- Fixed duplicate offline save bug</span></div>
    <div class="dn-diff-fold">Show 24 unchanged lines</div>
  </div>
  <ul class="dn-changes">
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/report/format.ts</span><span class="dn-approval-total"><span class="dn-diff-add">+31</span><span class="dn-diff-del">−6</span></span></li>
    <li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/report/template.md</span><span class="dn-change-tag">New</span><span class="dn-approval-total"><span class="dn-diff-add">+8</span></span></li>
  </ul>
  <div class="dn-approval-actions">
    <button class="dn-button is-plain" type="button">Revert all</button>
    <button class="dn-button is-primary" type="button">Keep all</button>
  </div>
</div>
```

## SwiftUI

Inline `VStack` card (`Text(command).font(.deernovaCode).textSelection(.enabled)` on `surfaceSunken`), actions `HStack { Button("Decline") {}.buttonStyle(.plain); Spacer(); Button("Always allow") {}; Button("Allow once") {}.buttonStyle(.borderedProminent) }`, `role: .destructive` when destructive. Never use system `Alert`—it hides context.

## Don'ts

- Interrupt with modal alerts, use vague titles ("Continue?"), or paraphrase commands.
- Offer "Always allow" on destructive actions or use countdown timers.
- Delete decided cards, stack multiple pending cards, or use yellow/colored waiting borders.

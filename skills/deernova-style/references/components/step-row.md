# Thinking, Tool Calls & Step Rows

Shows AI reasoning and tool execution in a thread. Thinking and tool calls are muted process rows collapsed to one gray line by default so black body text stays primary (see [AI Interaction](../foundations/ai.md)). Tool calls expand in two levels: a gray **summary** ("Ran 2 commands, read 1 file"), individual **step rows** (action, target, duration), and **tool details**; active work appears as a **running** row. Also applies to imports, exports, and batch tasks.

**Required**: summary text (verb + count); per-step status (running / success / failed), 1–2 word verb, target summary, duration, optional detail preview/JSON; running action + elapsed time.

## Sizes

Step rows use `button-height-md`; summary and running rows match `type-body` line height (with a `hit-min` tap target). Icons use `icon-size-md`.

<!-- tokens:step-row -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tool-key-width` | 88 | 96 | 96 | Parameter key column width in tool detail previews; truncates on overflow. |

| Token | Value | Usage |
| --- | --- | --- |
| `tool-detail-max-height` | `320px` | Max height for tool details (preview or JSON); scrolls inside the block. |
<!-- /tokens -->

- **Summary row**: `type-body` `ink-secondary`, leading `icon-size-md` (`thinking` or `tool`), trailing chevron rotating down on open, `ink` on hover, no fill or border, inline with `space-4` thread spacing.
- **Step rows**: indented under summary with a 1px `line` guide. Height `button-height-md`, `radius-sm`, `fill-hover`. Status icons: `spinner` (`ink`), `success`, `danger` (reason in summary on failure). Action in `callout` semibold `ink`; target in `caption` mono truncated; duration in `caption` `ink-tertiary` tabular figures.
- **Step details**: indented to align with text on `surface-sunken`, `radius-sm`. Defaults to readable **Preview** with raw **JSON** toggle; see [Tool Details](#tool-details).
- **Running & other states**: trailing thread row with `brand` vermilion loader (`thinking` or `working`, see [Skeletons](skeleton.md)) + action + elapsed time (`type-body` `ink-secondary`, time in `ink-tertiary`). Switches to static `waiting` icon + "Waiting for your approval" when blocked (see [Approval](approval.md)). Rejected/skipped/stopped steps stay in place with muted icons and status labels.

## Writing Step Rows

Write for humans, not logs—keep raw tool names and parameter JSON out of the row.

- **Action**: translate to a short verb (Read, Edit, Search, Run, Delegate, Query). For unknown MCP tools, use `title` or split the name (`delegate_task` → "delegate task"), never `mcp.herd.delegate_task`.
- **Target**: show the single key argument (path, query, command, recipient + first line). Move the raw tool name (`herd/delegate_task`) to the detail header's top-left.

## Tool Details

Header includes raw tool name on the left, a small "Preview / JSON" toggle and copy button on the right.

### Preview (Default)

- **Two-column fields**: inputs above a 1px `line` divider, results below. Left key column (`tool-key-width`, `caption` `ink-tertiary`, truncated); right value (`callout` `ink`).
- **Formatting**:
  - Clamp prose over two lines with "Show all (312 chars)".
  - IDs, paths, and commands in mono `caption` `ink-secondary`; truncate long IDs like `afa13cc4…442a`.
  - Summarize nested objects and arrays ("3 items"); humanize booleans; omit nulls.
  - Unwrap MCP wrappers (`content: [{ type: "text", text: … }]`) and parse nested JSON strings.
- **Specialized previews**: Delegate (recipient, task → reply, status), Run (command → last 20 lines, non-zero exit first), Read (path/range → first 8 lines per [Code Block](code-block.md)), Edit (path → `.dn-diff` up to 20 lines per [Approval](approval.md)), Search (query → up to 5 titled results + "+12 more").
- **Errors & overflow**: put `danger` "Error" first with the top error sentence (stack trace in JSON); cap height at `tool-detail-max-height` with internal scroll.

### JSON

- Formatted input and output sections (2-space indent, parsed inner JSON, unwrapped MCP envelopes) in mono `caption` (1.6 line height).
- Monochrome only: keys `ink-secondary`, values `ink`, punctuation `ink-tertiary`. Wrap long tokens anywhere; clamp strings >200 chars with an expand button.
- Copy copies raw unparsed/untruncated payloads and shows "Copied" for 1.5s. Persist the Preview/JSON preference per user.

## Thinking

Streams at thread end with `thinking` loader + "Thinking" + elapsed time; collapses on finish to a muted "Thought for 12s" `.dn-activity` row (omitted if <1s). Expands to `callout` `ink-secondary` paragraphs/lists with a 1px `line` guide (no headings or tables). Keep alternating thinking and tool blocks chronological—never merge them.

## Web

Use `<details>` and `<summary>` with `duration-base` `::details-content` height transition; see [Motion](../foundations/motion.md).

```css
.dn-activity { min-width: 0; interpolate-size: allow-keywords; }
.dn-activity::details-content { block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-activity[open]::details-content { block-size: auto; }
@media (prefers-reduced-motion: reduce) { .dn-activity::details-content { transition: none; } }
.dn-activity > summary {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  position: relative;
  color: var(--ink-secondary);
  font: var(--type-body);
  list-style: none;
  cursor: pointer;
}
/* The row is one line of body text tall; a transparent hit area keeps it easy to tap. */
.dn-activity > summary::before { content: ""; position: absolute; inset: 50% 0 auto; height: max(100%, var(--hit-min)); transform: translateY(-50%); }
.dn-activity > summary { overflow-wrap: anywhere; }
.dn-activity > summary > .dn-icon { flex: none; }
.dn-activity > summary::-webkit-details-marker { display: none; }
@media (hover: hover) { .dn-activity > summary:hover { color: var(--ink); } }
.dn-activity > summary > .dn-icon:last-child { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-activity[open] > summary > .dn-icon:last-child { transform: rotate(90deg); }
.dn-activity > summary > .dn-icon:first-child:not(:last-child) { width: var(--icon-size-md); height: var(--icon-size-md); margin-right: var(--space-1); }
.dn-activity > .dn-steps { margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); }

.dn-steps { display: flex; flex-direction: column; min-width: 0; }
.dn-step {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  height: var(--button-height-md);
  padding: 0 6px;
  border-radius: var(--radius-sm);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  list-style: none;
}
.dn-step::-webkit-details-marker { display: none; }
details > .dn-step { cursor: pointer; }
@media (hover: hover) { .dn-step:hover { background: var(--fill-hover); } }
.dn-step:active { background: var(--fill-selected); }
.dn-step .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-step-name { color: var(--ink); font-weight: var(--weight-semibold); white-space: nowrap; }
.dn-step-summary { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); }
.dn-step-meta { margin-left: auto; padding-left: var(--space-2); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-step.is-success .dn-step-glyph { color: var(--success); }
.dn-step.is-failed .dn-step-glyph { color: var(--danger); }
.dn-step.is-waiting .dn-step-glyph { color: var(--warning); }
.dn-step.is-skipped, .dn-step.is-skipped .dn-step-name { color: var(--ink-tertiary); }
.dn-step-detail-label { display: block; margin: 0 0 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-step-detail-label + * + .dn-step-detail-label { margin-top: var(--space-2); }
.dn-activity > .dn-thinking { margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-thinking p { margin: 0 0 var(--space-2); }
.dn-thinking p:last-child { margin-bottom: 0; }
.dn-step-detail {
  margin: 2px 0 6px calc(6px + var(--icon-size-md) + var(--space-2));
  padding: 6px var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-caption-size)/1.45 var(--font-mono);
  white-space: pre-wrap;
}
.dn-tool {
  min-width: 0;
  max-height: var(--tool-detail-max-height);
  margin: 2px 0 6px calc(6px + var(--icon-size-md) + var(--space-2));
  overflow: auto;
  padding: var(--space-1) var(--space-3) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
}
.dn-tool-head { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); }
.dn-tool-name { min-width: 0; margin-right: auto; overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); text-overflow: ellipsis; white-space: nowrap; }
.dn-tool-view { display: inline-flex; flex: none; gap: 2px; }
.dn-tool-view > button { height: calc(var(--button-height-md) - 8px); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-xs); background: transparent; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); cursor: pointer; }
@media (hover: hover) { .dn-tool-view > button:hover { color: var(--ink); } }
.dn-tool-view > button[aria-pressed="true"] { background: var(--surface-raised); box-shadow: var(--shadow-control); color: var(--ink); }
.dn-tool-fields { display: grid; grid-template-columns: var(--tool-key-width) minmax(0, 1fr); gap: var(--space-1) var(--space-3); margin: 0; color: var(--ink); font: var(--type-callout); }
.dn-tool-fields + .dn-tool-fields { margin-top: var(--space-2); padding-top: var(--space-2); border-top: var(--stroke-line) solid var(--line); }
.dn-tool-fields > dt { overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-tool-fields > dd { min-width: 0; margin: 0; overflow-wrap: anywhere; }
.dn-tool-fields > dd.is-code { color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-callout-line) var(--font-mono); white-space: pre-wrap; }
.dn-tool-fields > dd.is-muted { color: var(--ink-secondary); }
.dn-tool-fields > dt.is-error { color: var(--danger); }
.dn-tool-clamp { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-tool-more { position: relative; display: block; margin-top: 2px; padding: 0; border: 0; background: none; color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); cursor: pointer; }
/* Expand hit area to hit-min for single-line caption buttons */
.dn-tool-more::before { content: ""; position: absolute; inset: 50% 0 auto; height: max(100%, var(--hit-min)); transform: translateY(-50%); }
@media (hover: hover) { .dn-tool-more:hover { color: var(--ink); } }
.dn-tool-label { display: block; overflow-wrap: anywhere; margin: var(--space-2) 0 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-tool-head + .dn-tool-label { margin-top: 0; }
.dn-json { margin: 0; color: var(--ink); font: var(--weight-regular) var(--type-caption-size)/1.6 var(--font-mono); white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2; }
.dn-json-key { color: var(--ink-secondary); }
.dn-json-punct { color: var(--ink-tertiary); }
.dn-json .dn-tool-more { display: inline; margin: 0 0 0 var(--space-1); }
.dn-tool-head .dn-icon-button { flex: none; width: calc(var(--button-height-md) - 8px); height: calc(var(--button-height-md) - 8px); color: var(--ink-tertiary); }
.dn-tool-head .dn-icon-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }

.dn-running { display: flex; align-items: center; gap: var(--space-2); color: var(--ink-secondary); font: var(--type-body); }
.dn-running > dn-loader { color: var(--brand); }
.dn-running-time { color: var(--ink-tertiary); font-variant-numeric: tabular-nums; }
```

```html
<div class="dn-stack">
  <details class="dn-activity">
    <summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-thinking"/></svg>Thought for 12s<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <div class="dn-thinking"><p>User wants three bullet points. Read the draft first to collect updates, then check last week's report to avoid duplicates.</p><p>Verify test results so unverified fixes aren't marked done.</p></div>
  </details>
  <details class="dn-activity" open>
    <summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Ran 2 commands, read 1 file<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <div class="dn-steps">
      <div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Read</span><span class="dn-step-summary">weekly-draft.md</span><span class="dn-step-meta">0.4s</span></div>
      <details open>
        <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Run</span><span class="dn-step-summary">npm test</span><span class="dn-step-meta">12.3s</span></summary>
        <div class="dn-step-detail"><span class="dn-step-detail-label">Input</span><div>npm test</div><span class="dn-step-detail-label">Output</span><div>tests 63, pass 63, fail 0</div></div>
      </details>
      <div class="dn-step is-failed"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-step-name">Run</span><span class="dn-step-summary">npm run lint: missing eslint config</span><span class="dn-step-meta">Skipped</span></div>
    </div>
  </details>
  <div class="dn-steps">
    <div class="dn-step is-waiting"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-waiting"/></svg><span class="dn-step-name">Write</span><span class="dn-step-summary">docs/weekly.md</span><span class="dn-step-meta">Awaiting approval</span></div>
    <div class="dn-step is-skipped"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-skipped"/></svg><span class="dn-step-name">Push</span><span class="dn-step-summary">git push origin main</span><span class="dn-step-meta">Declined</span></div>
  </div>
  <div class="dn-running" role="status"><dn-loader name="working"></dn-loader>Running command<span class="dn-running-time">42s</span></div>
</div>
```

### Tool Detail Examples

Preview mode: an MCP delegation (`herd/delegate_task`) and a failed command:

```html
<div class="dn-steps">
  <details open>
    <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Delegate</span><span class="dn-step-summary">DSH: round 20 word chain starting with "flow"</span><span class="dn-step-meta">6s</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">herd/delegate_task</span><div class="dn-tool-view" role="group" aria-label="View mode"><button type="button" aria-pressed="true">Preview</button><button type="button" aria-pressed="false">JSON</button></div><button class="dn-icon-button" type="button" aria-label="Copy raw payload"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <dl class="dn-tool-fields">
        <dt>Recipient</dt><dd>DSH <span class="dn-step-summary">afa13cc4…442a</span></dd>
        <dt>Task</dt><dd><div class="dn-tool-clamp">Complete the final round of the 10-round word chain (rounds 11–20). Each round takes one entry from Codex and DSH with no repeats across the session…</div><button class="dn-tool-more" type="button">Show all (312 chars)</button></dd>
      </dl>
      <dl class="dn-tool-fields">
        <dt>Reply</dt><dd>Round 20 DSH: flowchart</dd>
        <dt>Status</dt><dd class="is-muted">Accepted</dd>
      </dl>
    </div>
  </details>
  <details open>
    <summary class="dn-step is-failed"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-step-name">Run</span><span class="dn-step-summary">npm run build</span><span class="dn-step-meta">3.1s</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">bash</span><div class="dn-tool-view" role="group" aria-label="View mode"><button type="button" aria-pressed="true">Preview</button><button type="button" aria-pressed="false">JSON</button></div><button class="dn-icon-button" type="button" aria-label="Copy raw payload"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <dl class="dn-tool-fields">
        <dt>Command</dt><dd class="is-code">npm run build</dd>
      </dl>
      <dl class="dn-tool-fields">
        <dt class="is-error">Error</dt><dd>Module not found ./tokens.css (exit code 1)</dd>
        <dt>Output</dt><dd class="is-code">vite v6.0.7 building for production…
✗ Build failed in 412ms
error: Could not resolve "./tokens.css" from "src/main.ts"</dd>
      </dl>
    </div>
  </details>
</div>
```

JSON mode (formatted, monochrome, parsed inner JSON, clamped long strings):

```html
<div class="dn-steps">
  <details open>
    <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">Delegate</span><span class="dn-step-summary">DSH: round 20 word chain starting with "flow"</span><span class="dn-step-meta">6s</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">herd/delegate_task</span><div class="dn-tool-view" role="group" aria-label="View mode"><button type="button" aria-pressed="false">Preview</button><button type="button" aria-pressed="true">JSON</button></div><button class="dn-icon-button" type="button" aria-label="Copy raw payload"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <span class="dn-tool-label">Input</span>
<pre class="dn-json"><span class="dn-json-punct">{</span>
  <span class="dn-json-key">"agentId"</span><span class="dn-json-punct">:</span> "afa13cc4-e519-4cec-9ef3-72c0081a442a"<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"task"</span><span class="dn-json-punct">:</span> "Complete the final round of the 10-round word chain (rounds 11–20)…"<button class="dn-tool-more" type="button">Show 312 chars</button>
<span class="dn-json-punct">}</span></pre>
      <span class="dn-tool-label">Output</span>
<pre class="dn-json"><span class="dn-json-punct">{</span>
  <span class="dn-json-key">"accepted"</span><span class="dn-json-punct">:</span> true<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"itemId"</span><span class="dn-json-punct">:</span> "b0e7b33a-a193-4d41-a0ac-5c2e8f1d9b07"<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"reply"</span><span class="dn-json-punct">:</span> "Round 20 DSH: flowchart"
<span class="dn-json-punct">}</span></pre>
    </div>
  </details>
</div>
```

In production, JS toggles `aria-pressed` and swaps views while persisting the mode in user preferences.

## SwiftUI

Render Preview via a two-column `Grid` (`toolKeyWidth` key column, `.lineLimit(2)` + expand button), JSON via monospace `Text` in a `ScrollView` capped at `toolDetailMaxHeight`, and the toggle via a small `.segmented` `Picker` stored in `@AppStorage`.

```swift
// Summary row: expands into step rows
DisclosureGroup(isExpanded: $expanded) {
    ForEach(steps) { step in StepRow(step: step) }
        .padding(.leading, Deernova.space3)
} label: {
    Text("Ran \(commands) commands, read \(files) files")
        .font(.deernovaBody).foregroundStyle(.inkSecondary)
}

struct StepRow: View {
    var step: Step
    var body: some View {
        HStack(spacing: Deernova.space2) {
            StatusGlyph(step.status)          // ProgressView / checkmark.circle / xmark.circle
            Text(step.action).fontWeight(.semibold).foregroundStyle(.ink)
            Text(step.summary).font(.caption.monospaced()).lineLimit(1)
            Spacer()
            Text(step.duration).font(.caption).monospacedDigit().foregroundStyle(.inkTertiary)
        }
        .font(.deernovaCallout)
        .foregroundStyle(.inkSecondary)
        .frame(minHeight: Deernova.buttonHeightMd)
    }
}
```

## Don'ts

- Wrap every step in a card, expand all steps by default, or dump raw logs directly into the thread.
- Color successful steps brightly, or use syntax-highlighting colors in JSON view.
- Expose full MCP tool names (`mcp.herd.delegate_task`) or raw JSON on step rows, or default details to raw JSON.
- Render unparsed escaped strings (`\"accepted\":true`) or copy truncated preview values instead of raw payloads.
- Expand thinking by default, set it in black body text, or delete declined/stopped steps from history.

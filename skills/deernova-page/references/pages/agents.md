# Agents

Directory of multiple agents (weekly report writer, code reviewer, support responder) to launch, monitor active or errored runs, create new agents, or duplicate existing ones. Clicking an agent opens [AI Chat](chat.md) or [AI Task](task.md); configuring it opens [Agent Settings](agent-settings.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Title "Agents" and primary "New" button (opens blank draft in [Agent Settings](agent-settings.md)) | Yes |
| Filter Bar | Search, scope (Mine, Shared), and sort (Last used) | When >1 screen |
| Table | [Table](../../../deernova-style/references/components/table.md): name, status, optional real columns (model, 30d chats, last used); marks and descriptions optional | Yes |
| Status | Leave idle blank; show actionable states only ("2 running", "1 waiting", "Error: reason") | Yes |
| Row Actions | Icon-only "Settings" and "More" (duplicate, disable, delete); hover-revealed on desktop, visible on touch | Yes |
| Starter Templates | 3–4 template links below table when fewer than 3 agents exist | New users |

- **Click name to use; put settings at row end.** Keep actions icon-only (`settings` + `more`) and hover-revealed so the action column stays compact.
- **Use a table, not cards.** Tables compare models, counts, and recency across agents; keep columns backed by real data only.
- **Keep marks and descriptions optional and uniform.** Use monochrome [marks](../../../deernova-style/references/components/avatar.md) only if data provides them (never AI portraits/gradients/emojis); use `is-tall` (56px) rows only when every row has a description, otherwise 40px single-line rows.
- **Name by job, not persona.** ("Weekly Report", not human names.)
- **Use vermilion for running, status colors for alerts.** Running uses a vermilion loader without a tag; waiting uses `warning`; errors use `danger`. Float waiting rows to the top and leave idle rows untagged.

## Web

Layout CSS and HTML for desktop and mobile browsers; omit `is-tall`, `dn-item-detail`, or unused columns when your product omits them.

```css
.dn-agents { display: grid; align-content: start; gap: var(--space-2); width: 100%; max-width: var(--wide-max); margin-inline: auto; }
.dn-agents .dn-table-bar > .dn-input-group { width: min(100%, 320px); }
.dn-agents .dn-table-cell { gap: var(--space-3); max-width: 440px; }
.dn-agent-running { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--ink-secondary); white-space: nowrap; }
.dn-agent-running > dn-loader { --loader-size: var(--icon-size-sm); color: var(--brand); }
.dn-agents tr.is-off :is(.dn-mark, .dn-item-text) { opacity: 0.5; }
/* Narrow: convert table to rows with mark, title, and status-or-summary */
@media (max-width: 760px) {
  .dn-agents :is(table, tbody) { display: block; }
  .dn-agents :is(thead, .is-meta), .dn-agents td.is-actions .dn-icon-button:first-child { display: none; }
  .dn-agents tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; column-gap: var(--space-3); padding: var(--space-2) var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-agents tbody td, .dn-agents td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-agents .dn-mark { grid-column: 1; grid-row: 1 / span 2; }
  .dn-agents .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-agents :is(.dn-item-detail, td.is-status > *) { grid-column: 2; grid-row: 2; justify-self: start; max-width: 100%; }
  .dn-agents tr:has(> td.is-status > *) .dn-item-detail { display: none; }
  .dn-agents td.is-actions > .dn-table-cell { display: flex; grid-column: 3; grid-row: 1 / span 2; }
}
```

Waiting agents first, idle status blank, errors with cause:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Agents</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New</button></div></header>
  <div class="dn-app-content"><div class="dn-agents">
    <div class="dn-table-bar">
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search agents" aria-label="Search agents"></label>
      <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">Mine</button><button type="button" aria-pressed="false">Shared</button></div>
    </div>
    <div class="dn-table-wrap"><table class="dn-table is-tall">
      <thead><tr><th scope="col">Agent</th><th scope="col">Status</th><th class="is-meta" scope="col">Model</th><th class="is-meta is-number" scope="col">30d chats</th><th class="is-meta" scope="col" aria-sort="descending"><button class="dn-sort" type="button">Last used<svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button></th><th class="is-actions" scope="col"><span class="sr-only">Actions</span></th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">I</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Invoice Triage</a><span class="dn-item-detail">Reads emailed invoices and builds monthly sheets</span></span></span></td><td class="is-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>1 waiting</span></td><td class="is-meta">deepseek-chat</td><td class="is-meta is-number">64</td><td class="is-meta">15m ago</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Code Review</a><span class="dn-item-detail">Reviews pull requests for bugs</span></span></span></td><td class="is-status"><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>2 running</span></td><td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">312</td><td class="is-meta">Just now</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Support Drafts</a><span class="dn-item-detail">Drafts replies from help center docs</span></span></span></td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>Error: Help center offline</span></td><td class="is-meta">qwen-plus</td><td class="is-meta is-number">1,208</td><td class="is-meta">Yesterday</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr class="is-off"><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">R</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Competitor Watch</a><span class="dn-item-detail">Disabled</span></span></span></td><td class="is-status"></td><td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">0</td><td class="is-meta">Oct 3</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
      </tbody>
    </table></div>
  </div></div>
</div></div>
```

### Narrow & Mobile Web

- Collapses to single-line rows (mark, name, summary or active status); hides model/count columns and moves "Settings" into "More".

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Pinned agents also sit in the sidebar with waiting-count badges; "All Agents" opens this sortable `Table`. Double-click launches; ⌘I opens settings; context menu holds duplicate, disable, delete.

```swift
NavigationSplitView {
    List(selection: $selection) {
        Label("All Agents", systemImage: "square.grid.2x2").tag(Destination.allAgents)
        Section("Agents") { ForEach(pinnedAgents) { a in Label { Text(a.name) } icon: { AgentMark(a) }.badge(a.waitingCount).tag(Destination.agent(a.id)) } }
    }
} detail: {
    Table(agents, selection: $selectedAgent, sortOrder: $sortOrder) {
        TableColumn("Agent") { AgentNameCell(agent: $0) }; TableColumn("Status") { AgentStatus(agent: $0) }; TableColumn("Model", value: \.modelName)
        TableColumn("30d chats", value: \.conversationCount) { Text($0.conversationCount, format: .number) }
    }
    .contextMenu(forSelectionType: Agent.ID.self) { AgentActions(ids: $0) } primaryAction: { open($0) }
    .toolbar { Button("New", systemImage: "plus", action: newAgent) }
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Agents">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-sidebar-label">All Agents</span></a>
    <p class="dn-sidebar-heading">Agents</p>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-sidebar-label">Invoice Triage</span><span class="dn-sidebar-count">1</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg><span class="dn-sidebar-label">Code Review</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">All Agents</span><button class="dn-glass dn-glass-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-agents"><table class="dn-table is-tall">
      <thead><tr><th scope="col">Agent</th><th scope="col">Status</th><th class="is-number" scope="col">30d chats</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">I</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Invoice Triage</a><span class="dn-item-detail">Monthly invoice summary</span></span></span></td><td><span class="dn-tag is-warning"><span class="dn-dot"></span>1 waiting</span></td><td class="is-number">64</td></tr>
        <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Code Review</a><span class="dn-item-detail">Reviews pull requests</span></span></span></td><td><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>2 running</span></td><td class="is-number">312</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">Support Drafts</a><span class="dn-item-detail">Help center offline</span></span></span></td><td><span class="dn-tag is-danger"><span class="dn-dot"></span>Error</span></td><td class="is-number">1,208</td></tr>
      </tbody>
    </table></div></div>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- Single row per agent (mark, title, summary or status); tap to launch, swipe left for Settings/Disable (Delete inside Settings), top-right New, pull-down search.

```swift
NavigationStack {
    List(agents) { agent in
        NavigationLink(value: agent) {
            HStack(alignment: .firstTextBaseline, spacing: Deernova.space3) { AgentMark(agent); VStack(alignment: .leading) { Text(agent.name); Text(agent.statusText ?? agent.summary).font(.footnote).foregroundStyle(.secondary) } }
        }.swipeActions { Button("Settings", systemImage: "slider.horizontal.3") { edit(agent) } }
    }.navigationTitle("Agents").searchable(text: $query).toolbar { Button("New", systemImage: "plus", action: newAgent) }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <h3 class="ex-ios-large">Agents</h3>
    <ul class="dn-rows">
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">I</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Invoice Triage</span><span class="dn-rows-detail">Approval needed: email summary</span></a></li>
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Code Review</span><span class="dn-rows-detail">2 running</span></a></li>
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Support Drafts</span><span class="dn-rows-detail">Error: Help center offline</span></a></li>
    </ul>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| No agents | [Empty state](../../../deernova-style/references/components/empty-state.md): "Create an agent for repeating work", primary "New", plus 3–4 templates |
| No search hits | "No agent named 'Weekly'", with "New agent named 'Weekly'" |
| Error | Status shows cause ("Help center offline"); clicking opens failing setting |
| Disabled | Mark and title dim, detail reads "Disabled", launch disabled, settings remain open |
| Shared, read-only | Settings icon opens configuration in read-only mode |

## Don'ts

- Give agents AI portraits, gradient tiles, or cute mascot personas.
- Fabricate descriptions, marks, or stat columns (or inflate 40px rows to 56px) when data lacks them.
- Use a card grid for managing active agents, or tag every row "Idle" / colored dots without text.
- Route row clicks to Settings instead of launching, or blur Disable vs Delete without noting chat/task impact.

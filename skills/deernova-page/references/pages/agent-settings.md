# Agent Settings

Configure an agent's instructions, model, knowledge, tools, permissions, and schedules. Unlike [Settings](settings.md), edits auto-save as a draft for live testing and only affect users once published.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Back, editable mark + name, draft state ("Draft, auto-saved"), Trial toggle, "Publish" | Yes |
| Categories | Left rail: Instructions, Model, Knowledge, Tools, Permissions, Schedules, Versions, with short status ("2", "1 needs sign-in") | Yes |
| Instructions | Full-height document editor with `@` [mentions](../../../deernova-style/references/components/mention.md) for knowledge/tools, plus one-line summary | Yes |
| Model | API format (OpenAI/Anthropic), base URL, API key, model selector/input, "Test connection", generation params, or "Follow team" | Yes |
| Knowledge | Readable folders, notebooks, calendars, and sources with item count and read/write scope | No |
| Tools | Connected services with status, toggle, and expandable per-action permissions | Yes |
| Permissions | Overall tier plus explicit per-action exceptions ("Always allow", "Ask every time", "Deny") | Yes |
| Schedules | Trigger rows (name, cadence, destination, toggle; click to edit in sheet) plus recent runs linking to [AI Task](task.md) | No |
| Versions | Published releases with notes and timestamps; open any version as a new draft | Yes |
| Trial | Right-hand test chat using live draft; edits apply to the next message | Yes |

- **Show one category at a time** (categories, active form/editor, trial) so permissions never hide at the bottom of an endless scroll.
- **Keep instructions as a document** with bottom word count—never split into Role/Goal/Tone/Limits boxes.
- **Configure models as one endpoint** (OpenAI/Anthropic format, URL, API key, model), masking saved keys (`sk-••••3f9a` + "Replace") and running "Test connection" inline without blocking draft saves.
- **Put timing in Schedules, not instructions.**
- **Set an overall tier, then exceptions.** Four tiers (Ask every time, Ask before external actions, Auto, Full access); highlight "Full access" in `warning` ("Sends email and deletes without asking").
- **Lock middle column to `content-max`** and group settings in label-left/control-right row cards.
- **Show provenance** ("Team default" vs "Custom (team default: Low)" + reset button); connection caps remain the ceiling ([Connections](connections.md)).
- **Auto-save drafts; publish explicitly** into versioned snapshots; reserve color for alerts (`warning`) and trial loading (vermilion `brand`).

## Web

Layout CSS and HTML for desktop and mobile browsers; responsive rules follow below.

```css
.dn-builder { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr) minmax(300px, 360px); flex: 1; min-height: 0; }
.dn-builder.is-solo { grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); }
.dn-builder > .dn-settings-nav .dn-sidebar-count.is-warning { color: var(--warning); }
.dn-builder-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-6) max(var(--space-8), calc((100% - var(--content-max)) / 2)) var(--space-10); }
.dn-builder-main > * { flex-shrink: 0; }
.dn-builder-main > h3 { margin: 0 0 var(--space-1); font: var(--type-title); }
.dn-builder-main > h4 { margin: var(--space-8) 0 var(--space-2); font: var(--type-headline); }
.dn-builder-lede { margin: 0 0 var(--space-5); color: var(--ink-secondary); font: var(--type-callout); }
.dn-builder-state { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
/* Auto-size agent name in toolbar */
.dn-builder-name { width: auto; min-width: 4em; max-width: 16em; field-sizing: content; height: var(--button-height-sm); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-sm); background: none; color: var(--ink); font: var(--weight-regular) var(--toolbar-title-size)/1.2 var(--font-sans); }
@media (hover: hover) { .dn-builder-name:hover { background: var(--fill-hover); } }
.dn-builder-name:focus { outline: none; }
.dn-builder-summary { margin-bottom: var(--space-4); }
.dn-prompt { flex: 1 0 auto; min-height: calc(var(--type-body-line) * 12); padding: var(--space-4) var(--space-5); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); color: var(--ink); font: var(--type-body); }
.dn-prompt > p { margin: 0 0 var(--space-3); }
.dn-prompt-foot { display: flex; justify-content: space-between; gap: var(--space-4); margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-builder-main > :is(.dn-list, .dn-list-section) + :is(.dn-list, .dn-list-section) { margin-top: var(--gap-group); }
.dn-builder-main > .dn-list + .dn-builder-add { margin-top: var(--space-3); }
.dn-builder-add { align-self: flex-start; width: auto; }
.dn-builder-main :is(.dn-input, .dn-list-value).is-code { font-family: var(--font-mono); font-size: var(--type-footnote-size); }
.dn-list-row.is-risky:has(input:checked) .dn-item-detail { color: var(--warning); }
.dn-toolbar .dn-button.is-plain[aria-pressed="true"] { background: var(--fill-selected); }
.dn-builder-try { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); }
.dn-builder-try-head { display: flex; align-items: center; justify-content: space-between; height: var(--toolbar-height); padding: 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-builder-try > .dn-thread { flex: 1; min-height: 0; overflow-y: auto; padding: var(--space-4); }
.dn-builder-try-dock { padding: 0 var(--space-4) var(--space-4); }
@media (max-width: 1279.98px) {
  .dn-builder, .dn-builder.is-solo { grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); }
  .dn-builder-try { display: none; }
}
@media (max-width: 760px) {
  .dn-builder, .dn-builder.is-solo { grid-template-columns: minmax(0, 1fr); }
  .dn-builder-state, .dn-builder > .dn-settings-nav { display: none; }
}
```

Instructions with `@` mentions and live trial pane:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-icon-button" type="button" aria-label="Back to agents"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <button class="dn-mark is-sm" type="button" aria-label="Change mark">W</button>
    <input class="dn-builder-name" value="Weekly Report" aria-label="Name">
    <span class="dn-builder-state">Draft, auto-saved</span>
    <div class="dn-toolbar-actions"><button class="dn-button is-plain" type="button" aria-pressed="true">Trial</button><button class="dn-button is-primary" type="button">Publish</button></div>
  </header>
  <div class="dn-builder">
    <nav class="dn-settings-nav" aria-label="Categories">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">Instructions</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-model"/></svg><span class="dn-sidebar-label">Model</span><span class="dn-sidebar-count">deepseek-chat</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">Knowledge</span><span class="dn-sidebar-count">2</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg><span class="dn-sidebar-label">Tools</span><span class="dn-sidebar-count is-warning">1 sign-in</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><span class="dn-sidebar-label">Permissions</span><span class="dn-sidebar-count">Ask external</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg><span class="dn-sidebar-label">Schedules</span><span class="dn-sidebar-count">1</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">Versions</span><span class="dn-sidebar-count">v4</span></a>
    </nav>
    <div class="dn-builder-main">
      <h3>Instructions</h3>
      <p class="dn-builder-lede">Define what it does, output format, and when to pause for input.</p>
      <div class="dn-field dn-builder-summary"><label class="dn-field-label" for="ex-ag-desc">Summary</label><input class="dn-input" id="ex-ag-desc" value="Summarizes notes and calendar into a weekly report"></div>
      <div class="dn-prompt" role="textbox" contenteditable="true" aria-multiline="true" aria-label="Instructions">
        <p>Read <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg>Notes / Work</span> and <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg>Calendar: Work</span>, then save via <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Create note</span> in Reports. Never send externally.</p>
      </div>
      <div class="dn-prompt-foot"><span>Type @ to reference knowledge or tools</span><span>142 words</span></div>
    </div>
    <section class="dn-builder-try" aria-label="Trial">
      <div class="dn-builder-try-head">Draft trial<button class="dn-icon-button" type="button" aria-label="Clear trial chat"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button></div>
      <div class="dn-thread">
        <div class="dn-message-user">Draft this week's report</div>
        <div class="dn-message-assistant"><p><strong>This week</strong></p><ul><li>Finalized homepage redesign; moved Archive to sidebar.</li><li>Checkout timeout dropped to 0.3%.</li></ul></div>
      </div>
      <div class="dn-builder-try-dock"><div class="dn-composer"><textarea rows="1" aria-label="Trial message" placeholder="Try a prompt"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
    </section>
  </div>
</div></div>
```

Model, Permissions, Tools, Schedules, and Schedule sheet fragments:

```html
<div class="dn-builder-main">
  <h3>Model</h3>
  <p class="dn-builder-lede">Connect an OpenAI- or Anthropic-compatible endpoint, or follow the team default.</p>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Follow team</span><span class="dn-item-detail">Team default: Anthropic format, team key</span></span><span class="dn-list-control"><input class="dn-switch" type="checkbox" role="switch" aria-label="Follow team"></span></li>
  </ul>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">API format</span><span class="dn-item-detail">OpenAI or Anthropic</span></span><span class="dn-list-control"><span class="dn-segmented" role="group" aria-label="API format"><button type="button" aria-pressed="true">OpenAI</button><button type="button" aria-pressed="false">Anthropic</button></span></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Base URL</span></span><input class="dn-input is-inline is-code" value="https://api.deepseek.com/v1" aria-label="Base URL"></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">API Key</span><span class="dn-item-detail">Stored server-side</span></span><span class="dn-list-value is-code">sk-••••••••3f9a</span><span class="dn-list-control"><button class="dn-button is-sm" type="button">Replace</button></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Model</span></span><span class="dn-select"><input class="dn-input is-inline is-code" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="ex-ag-models" value="deepseek-chat" aria-label="Model"><div class="dn-menu is-end" id="ex-ag-models" role="listbox"><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">deepseek-chat</span><span class="dn-menu-shortcut">Chat, fast</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">deepseek-reasoner</span><span class="dn-menu-shortcut">Reasoning, slower</span></div></div></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Connection</span><span class="dn-item-detail is-success">Connected, 2 models found, 2m ago</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">Test connection</button></span></li>
  </ul>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Reasoning<button class="dn-icon-button dn-list-reset" type="button" aria-label="Reset to team default"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg></button></span><span class="dn-item-detail">Custom (team default: Low)</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-1-options" aria-label="Reasoning">Medium</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Low</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Medium</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">High</span></div></div></span></span></li>
  </ul>
</div>
```

```html
<div class="dn-builder-main">
  <h3>Permissions</h3>
  <p class="dn-builder-lede">When the agent pauses for approval. Read-only actions never prompt.</p>
  <div class="dn-list" role="radiogroup" aria-label="Overall permission">
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">Ask every time</span><span class="dn-item-detail">Prompt before creating, editing, or sending.</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level" checked></span><span class="dn-item-text"><span class="dn-item-title">Ask before external actions</span><span class="dn-item-detail">Prompt before sending, paying, or deleting. Team default.</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">Auto</span><span class="dn-item-detail">Prompt only when uncertain or paying.</span></span></label>
    <label class="dn-list-row is-risky"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">Full access</span><span class="dn-item-detail">Runs all actions without asking, including email and deletions.</span></span></label>
  </div>
  <h4>Exceptions</h4>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Send email</span><span class="dn-item-detail">lin@example.com</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-2-options" aria-label="Send email permission">Deny</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Follow overall</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Deny</span></div></div></span></span></li>
  </ul>
  <button class="dn-button is-plain is-sm dn-builder-add" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>Add exception</button>
</div>
```

```html
<div class="dn-builder-main">
  <h3>Tools</h3>
  <p class="dn-builder-lede">Enable connected services for this agent.</p>
  <ul class="dn-list">
    <li class="dn-list-row has-lead"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-document"/></svg></span><span class="dn-item-text"><span class="dn-item-title">Notes</span><span class="dn-item-detail">Connected, 5 actions</span></span><input class="dn-switch" type="checkbox" role="switch" checked aria-label="Use Notes"></li>
    <li class="dn-list-row is-sub"><span class="dn-item-text"><span class="dn-item-title">Create note</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-5-options" aria-label="Create note permission">Follow overall</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Follow overall</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Always allow</span></div></div></span></span></li>
    <li class="dn-list-row has-lead"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><span class="dn-item-title">Email</span><span class="dn-item-detail is-warning">Authorization expired, sign in again</span></span><button class="dn-button is-sm" type="button">Sign in</button></li>
  </ul>
</div>
```

```html
<div class="dn-builder-main">
  <h3>Schedules</h3>
  <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Draft weekly report</span><span class="dn-item-detail">Fridays 16:00, new chat each run</span></span><span class="dn-list-control"><input class="dn-switch" type="checkbox" role="switch" checked aria-label="Enable"><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></li></ul>
  <button class="dn-button is-plain is-sm dn-builder-add" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New schedule</button>
  <h4>Recent runs</h4>
  <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Nov 14, 16:00</span><span class="dn-item-detail">Drafted report, asked 1 question</span></span><span class="dn-list-control"><a class="dn-button is-plain is-sm" href="#">View</a></span></li></ul>
</div>
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-label="Draft weekly report">
  <div class="dn-sheet-head"><div class="dn-sheet-heading"><h3 class="dn-sheet-title">Draft weekly report</h3><p class="dn-sheet-description">Next run: Fri Nov 21, 16:00</p></div></div>
  <div class="dn-sheet-content"><div class="dn-form">
    <div class="dn-field"><label class="dn-field-label" for="ex-task-name">Name</label><input class="dn-input" id="ex-task-name" value="Draft weekly report"></div>
    <div class="dn-form-pair"><div class="dn-field"><label class="dn-field-label" for="ex-task-day">Cadence</label><input class="dn-input" id="ex-task-day" value="Every Friday"></div><div class="dn-field"><label class="dn-field-label" for="ex-task-time">Time</label><input class="dn-input" id="ex-task-time" value="16:00"></div></div>
    <div class="dn-field"><label class="dn-field-label" for="ex-task-prompt">Prompt</label><textarea class="dn-input" id="ex-task-prompt" rows="2">Draft a weekly report from this week's notes and calendar.</textarea></div>
    <fieldset class="dn-choice-group"><legend>Destination</legend><label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-task-dest" checked></span><span class="dn-choice-text"><span class="dn-choice-label">New chat each run</span></span></label><label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-task-dest"></span><span class="dn-choice-text"><span class="dn-choice-label">Continue previous chat</span></span></label></fieldset>
  </div></div>
  <div class="dn-sheet-actions"><button class="dn-button" type="button">Cancel</button><button class="dn-button is-primary" type="button">Save</button></div>
</div>
```

### Narrow & Mobile Web

- Below `breakpoint-lg` (1280px): trial pane hides; toolbar "Trial" opens full-screen trial view. Below `breakpoint-sm`: categories become root list; permission selects wrap below row title.

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Opens in its own window: category sidebar, editor (`TextEditor` for instructions, `.pickerStyle(.radioGroup)` + `Table` for permissions, grouped `Form` + keychain `SecureField` for model), `.inspector` for Trial (⌥⌘I), toolbar Publish (⇧⌘P).

```swift
NavigationSplitView {
    List(BuilderSection.allCases, selection: $section) { Label($0.title, systemImage: $0.symbol).badge($0.status(for: draft)) }
} detail: {
    switch section {
    case .instructions: InstructionsEditor(text: $draft.instructions, references: draft.references)
    case .permissions:
        Form {
            Picker("Overall permission", selection: $draft.level) { ForEach(PermissionLevel.allCases) { Text($0.title).tag($0) } }.pickerStyle(.radioGroup)
            Section("Exceptions") { ExceptionsTable(exceptions: $draft.exceptions) }
        }.formStyle(.grouped)
    case .model:
        Form {
            Toggle("Follow team", isOn: $draft.model.followsTeam)
            Section {
                Picker("API format", selection: $draft.model.format) { Text("OpenAI").tag(APIFormat.openAI); Text("Anthropic").tag(APIFormat.anthropic) }.pickerStyle(.segmented)
                TextField("Base URL", text: $draft.model.baseURL).font(.body.monospaced())
                SecureField("API Key", text: $newKey, prompt: Text(draft.model.maskedKey))
                LabeledContent { Button("Test connection", action: testConnection) } label: { Text(connectionStatus) }
            }.disabled(draft.model.followsTeam)
        }.formStyle(.grouped)
    default: SectionView(section: section, draft: $draft)
    }
}.navigationTitle($draft.name).navigationSubtitle("Draft, auto-saved").inspector(isPresented: $showsTrial) { TrialChat(agent: draft) }.toolbar { Button("Publish", action: publish).keyboardShortcut("p", modifiers: [.command, .shift]) }
```

```html
<div class="ex-mac is-tall">
  <nav class="ex-mac-sidebar" aria-label="Categories">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">Instructions</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-model"/></svg><span class="dn-sidebar-label">Model</span><span class="dn-sidebar-count">deepseek-chat</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><span class="dn-sidebar-label">Permissions</span><span class="dn-sidebar-count">Ask external</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Weekly Report</span><span class="dn-builder-state">Draft</span><button class="dn-button is-primary is-sm" type="button">Publish</button></div>
    <div class="ex-mac-body dn-builder-main">
      <h3>Permissions</h3>
      <div class="dn-list" role="radiogroup" aria-label="Overall permission">
        <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-mac-level"></span><span class="dn-item-text"><span class="dn-item-title">Ask every time</span></span></label>
        <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-mac-level" checked></span><span class="dn-item-text"><span class="dn-item-title">Ask before external actions</span><span class="dn-item-detail">Team default.</span></span></label>
      </div>
      <h4>Exceptions</h4>
      <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Send email</span><span class="dn-item-detail">lin@example.com</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-label="Send email permission">Deny</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg></span></span></li></ul>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- Grouped `Form` of categories with trailing status; Instructions opens full-screen; bottom "Trial" sheet and top-right "Publish".

```swift
Form {
    Section { NavigationLink { InstructionsEditor(text: $draft.instructions) } label: { LabeledContent("Instructions", value: "\(draft.instructions.count) words") }; NavigationLink { ModelView(model: $draft.model) } label: { LabeledContent("Model", value: draft.model.name) } }
    Section { NavigationLink { ToolsView(draft: $draft) } label: { LabeledContent("Tools", value: draft.toolStatus) }; NavigationLink { LevelView(level: $draft.level) } label: { LabeledContent("Permissions", value: draft.level.title) } }
}.navigationTitle(draft.name).toolbar { Button("Publish", action: publish) }.safeAreaInset(edge: .bottom) { Button("Trial") { showsTrial = true }.buttonStyle(.bordered) }.sheet(isPresented: $showsTrial) { TrialChat(agent: draft).presentationDetents([.medium, .large]) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Agents</button><button class="dn-button is-primary is-sm" type="button">Publish</button></div>
    <h3 class="ex-ios-large">Weekly Report</h3>
    <section class="dn-list-section"><ul class="dn-list">
      <li class="dn-list-row">Instructions<span class="dn-list-value">142 words</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      <li class="dn-list-row">Model<span class="dn-list-value">deepseek-chat</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
    </ul></section>
    <section class="dn-list-section"><ul class="dn-list">
      <li class="dn-list-row">Tools<span class="dn-list-value is-soon">1 sign-in</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      <li class="dn-list-row">Permissions<span class="dn-list-value">Ask external</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
    </ul></section>
    <p class="dn-list-footer">Draft, auto-saved. Publishing updates the agent for everyone.</p>
  </div>
  <div class="ex-ios-dock"><span></span><button class="dn-glass dn-glass-button" type="button">Trial</button><span></span></div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| New draft | Blank name, starts on Instructions with example placeholder; Trial prompts to test |
| Unpublished edits | Toolbar "Draft, auto-saved" + active "Publish"; clean state disables Publish ("Published, Nov 14") |
| Auth / test error | Category shows `warning` ("1 sign-in" / "Unreachable"); row gives cause + "Sign in" or test result |
| Full access | Option detail turns `warning`; Publish modal repeats the irreversible-action warning |
| Time in prompt | Schedules suggests "You mentioned Fridays—create a schedule?" + "Create" |
| Publish / Rollback | Modal collects optional note and appends to Versions; picking a version opens a new draft |
| Read-only | Non-admins see disabled controls, "Managed by Alex Lin", and no Publish button |

## Don'ts

- Dump all settings into one endless scroll with permissions buried at the bottom.
- Shrink instructions into a tiny box, split them into Role/Goal/Tone/Limits, or embed schedules in prose.
- Require a separate "Provider" page before adding a model, expose full API keys, or omit model speed hints.
- Scatter full-width controls outside grouped rows, omit inheritance provenance, or default all tools to "Always allow".
- Require publishing or leaving the page just to test a draft edit.

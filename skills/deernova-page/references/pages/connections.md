# Connections

External services wired to agents (mail, calendar, help center, repos, sheets): connected accounts, per-action permission caps, expired auth recovery, and new integrations.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Connected | One row per service: mark, name, account, agent count; failing rows state issue + fix button | Yes |
| Available | Card grid for unconnected services: mark, name, one-line capability, "Connect" | Yes |
| Custom Tools | Developer endpoint URL + secret key setup at bottom | No |
| Connection Detail | Account, auth date, per-action permission caps, dependent agents (noting tighter limits), "Disconnect" | Yes |

- **Explain scope before OAuth.** Clicking "Connect" opens a [sheet](../../../deernova-style/references/components/sheet.md) listing capabilities ("Read/draft mail; asks before sending") before provider auth.
- **Request least privilege.** Start read-only; request write/send scopes only when needed.
- **Connections set the ceiling.** [Agent Settings](agent-settings.md) can only tighten these caps using identical labels ("Ask every time", "Always allow", "Deny").
- **Surface expired auth visibly.** Flag failing rows inline with "Re-authorize" and mark affected agents errored in [Agents](agents.md); render service marks monochrome.

## Web

Layout CSS and HTML for desktop and mobile browsers; marks follow [Agents](agents.md), permission rows follow [Agent Settings](agent-settings.md).

```css
.dn-connect { display: grid; gap: var(--space-8); max-width: var(--content-max); margin-inline: auto; }
.dn-connect h3 { margin: 0 0 var(--space-1); font: var(--type-headline); }
.dn-connect-note { margin: var(--space-2) 0 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-connect section > .dn-connect-note:has(+ .dn-button) { margin: 0 0 var(--space-3); }
/* Failing connection row: warning detail + trailing action */
.dn-connect .dn-rows-detail.is-warning { color: var(--warning); }
.dn-connect-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--space-3); margin-top: var(--space-3); }
.dn-connect-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); }
.dn-connect-head { display: flex; align-items: center; gap: var(--space-3); }
.dn-connect-head h3 { margin: 0; }
.dn-connect-head p { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
```

Connected rows (expired auth first), available card grid, and custom tool section:

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Connections</span></h2></header>
  <div class="dn-app-content"><div class="dn-connect">
    <section>
      <h3>Connected</h3>
      <ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-web"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Help Center</span><span class="dn-rows-detail is-warning">Re-authorization needed: expired Nov 15, Support Drafts cannot read it</span></a><button class="dn-button is-sm" type="button">Re-authorize</button></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Email</span><span class="dn-rows-detail">lin@example.com, 3 agents using</span></a><button class="dn-button is-plain is-sm" type="button">Manage</button></li>
      </ul>
    </section>
    <section>
      <h3>Available</h3>
      <div class="dn-connect-grid">
        <div class="dn-connect-card"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-cloud"/></svg></span><span class="dn-item-text"><span class="dn-item-title">Cloud Drive</span><span class="dn-item-detail">Read files in shared folders</span></span><button class="dn-button is-sm" type="button">Connect</button></div>
        <div class="dn-connect-card"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-table"/></svg></span><span class="dn-item-text"><span class="dn-item-title">Sheets</span><span class="dn-item-detail">Read and update selected tables</span></span><button class="dn-button is-sm" type="button">Connect</button></div>
      </div>
    </section>
    <section><h3>Custom tools</h3><p class="dn-connect-note">Provide an endpoint URL and secret key to connect internal team tools.</p><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>Add custom tool</button></section>
  </div></div>
</div></div>
```

Connection detail (account, per-action permission caps, dependent agents, disconnect warning):

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Connections</button></header>
  <div class="dn-app-content"><div class="dn-connect">
    <div class="dn-connect-head"><span class="dn-mark is-lg" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><div><h3>Email</h3><p>lin@example.com, connected Nov 2</p></div></div>
    <section>
      <h3>Permissions</h3>
      <ul class="dn-list">
        <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Read mail</span><span class="dn-item-detail">Search and read inbox messages</span></span><span class="dn-list-control"><div class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-connections-1-options" aria-label="Read mail permission">Always allow</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-connections-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Always allow</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Ask every time</span></div></div></div></span></li>
        <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">Send mail</span><span class="dn-item-detail">Send as lin@example.com</span></span><span class="dn-list-control"><div class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-connections-3-options" aria-label="Send mail permission">Ask every time</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-connections-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Ask every time</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Deny</span></div></div></div></span></li>
      </ul>
      <p class="dn-connect-note">Sets the maximum allowed; individual agents can tighten these in their settings.</p>
    </section>
    <section>
      <h3>Used by</h3>
      <ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">I</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Invoice Triage</span><span class="dn-rows-detail">Read mail</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">Support Drafts</span><span class="dn-rows-detail">Read mail; Send mail restricted to Deny</span></a></li>
      </ul>
    </section>
    <section><button class="dn-button is-danger" type="button">Disconnect…</button><p class="dn-connect-note">Invoice Triage and Support Drafts will lose access to Email.</p></section>
  </div></div>
</div></div>
```

### Narrow & Mobile Web

- Available cards stack 1-up; permission selects stay trailing on detail rows; OAuth opens a new tab and updates the row on return.

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Lives in Settings (⌘,) under Connections with detail pushed inline; uses `ASWebAuthenticationSession` and system notifications on expiry.

```swift
struct ConnectionsSettings: View {
    var body: some View {
        NavigationStack {
            Form {
                Section("Connected") { ForEach(connected) { c in NavigationLink(value: c) { LabeledContent { ConnectionStatus(c) } label: { Label(c.name, systemImage: c.symbol); Text(c.account) } } } }
                Section("Available") { ForEach(available) { s in LabeledContent(s.name) { Button("Connect") { connect(s) } } } }
            }.formStyle(.grouped).navigationDestination(for: Connection.self) { ConnectionDetail(connection: $0) }
        }
    }
}
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Connections</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="Settings categories"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>Account</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>Connections</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg>Notifications</button></div>
  <div class="ex-mac-form">
    <section class="dn-list-section"><p class="dn-list-header">Connected</p><ul class="dn-list"><li class="dn-list-row">Help Center<span class="dn-list-control"><button class="dn-button is-sm" type="button">Re-authorize</button></span></li><li class="dn-list-row">Email<span class="dn-list-value">lin@example.com</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">Help Center authorization expired; Support Drafts cannot read it.</p></section>
    <section class="dn-list-section"><p class="dn-list-header">Available</p><ul class="dn-list"><li class="dn-list-row">Cloud Drive<span class="dn-list-control"><button class="dn-button is-sm" type="button">Connect</button></span></li><li class="dn-list-row">Sheets<span class="dn-list-control"><button class="dn-button is-sm" type="button">Connect</button></span></li></ul></section>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- Settings → Connections with Connected and Available (omit Custom tools); detail and permission pickers push via `NavigationLink`; auth uses `ASWebAuthenticationSession`.

```swift
Form {
    Section("Connected") { ForEach(connected) { c in NavigationLink { ConnectionDetail(connection: c) } label: { LabeledContent(c.name) { ConnectionStatus(c) } } } }
    Section("Available") { ForEach(available) { s in LabeledContent(s.name) { Button("Connect") { connect(s) } } } }
}.navigationTitle("Connections")
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Settings</button></div>
    <h3 class="ex-ios-large">Connections</h3>
    <section class="dn-list-section"><p class="dn-list-header">Connected</p><ul class="dn-list"><li class="dn-list-row">Help Center<span class="dn-list-control"><button class="dn-button is-sm" type="button">Re-authorize</button></span></li><li class="dn-list-row">Email<span class="dn-list-value">3 agents</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">Help Center authorization expired; Support Drafts cannot read it.</p></section>
    <section class="dn-list-section"><p class="dn-list-header">Available</p><ul class="dn-list"><li class="dn-list-row">Cloud Drive<span class="dn-list-control"><button class="dn-button is-sm" type="button">Connect</button></span></li><li class="dn-list-row">Sheets<span class="dn-list-control"><button class="dn-button is-sm" type="button">Connect</button></span></li></ul><p class="dn-list-footer">You will review permissions before connecting and can change them anytime.</p></section>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| None connected | Show Available only with "Connect a service so agents can read mail or check calendars" |
| Authorizing | Card button shows "Waiting for sign-in…" + "Cancel"; flips to Connected on return |
| Denied or failed | Show cause below card and restore "Connect" |
| Expired auth | Row shows expiry, affected agents, and "Re-authorize"; agents mark errored in [Agents](agents.md) |
| Admin blocked | Dim card with "Disabled by team admin" and no "Connect" button |
| Disconnect | Warn affected agents, revoke provider token on confirm |

## Don'ts

- Jump into OAuth without explaining what agents will do, or request all write/delete scopes upfront.
- Bury active connections below a wall of colorful app tiles.
- Let expired auth fail silently, or mismatch permission labels/caps with Agent Settings.

# Members & Permissions

Team roster and access control. Admins invite, adjust roles, and remove departed members; others check who has access. Billing lives in [Billing & Subscriptions](billing.md); personal preferences live in [Settings](settings.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Title "Members" and "Invite" (visible only to those who can invite) | Yes |
| Seats | Count ("8 / 10 seats used") + "Add seats"; hidden on free plans | Per-seat plans |
| Filter bar | Search by name/email and role filter | > 20 members |
| Member table | [Table](../../../deernova-style/references/components/table.md) (`is-tall`): member ([avatar](../../../deernova-style/references/components/avatar.md) `is-lg`, name, email), role, last active, trailing "More" | Yes |
| Pending invites | Separate group: email, role, inviter, expiry, "Resend" / "Revoke" | When pending |
| Role guide | "What roles can do" trigger opening the permission matrix | Yes |
| Invite link | Copyable link with expiry and default role; resettable anytime | No |

- **Three or four clear roles.** Owner, Admin, Member, Guest—each summarized in one matrix row so nobody guesses between "Editor" and "Collaborator".
- **Edit roles inline.** Role selects apply immediately with an undo toast ("Alex Zhou is now Admin"), no detail page or Save button.
- **Guard destructive changes.** Confirm self-demotion/leaving with lost permissions; disable "Remove"/"Demote" on the last Owner ("Transfer ownership first"); on removal, state where their docs go and that shared links stay live (account itself is not deleted).
- **Tag your own row "You"** and swap "Remove" for "Leave team".
- **Flag expiry with `warning`.** Use `warning` for "Expires tomorrow" and "Expired" + "Resend"; keep last-active as timestamps only (no scores or rankings).

## Web

```css
.dn-members { display: grid; align-content: start; gap: var(--space-3); width: 100%; max-width: var(--wide-max); margin-inline: auto; }
.dn-members > h3 { display: flex; align-items: baseline; gap: var(--space-2); margin: var(--space-6) 0 0; font: var(--type-headline); }
.dn-members > h3 > span { color: var(--ink-tertiary); font-weight: var(--weight-regular); }
.dn-seats { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-4); margin: 0; color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-seats > .dn-progress-track { flex: none; width: 120px; }
.dn-members .dn-table-bar { justify-content: space-between; }
.dn-members .dn-table-bar > .dn-input-group { width: min(100%, 280px); }
.dn-members .dn-table-cell { gap: var(--space-3); }
.dn-members .dn-select { width: 128px; }
.dn-members .is-soon { color: var(--warning); }
.dn-roles td:not(:first-child), .dn-roles th:not(:first-child) { width: 88px; text-align: center; }
.dn-roles th[scope="row"] { font-weight: var(--weight-regular); }
.dn-roles .dn-icon { color: var(--ink); vertical-align: middle; }
.dn-members td.is-actions > .dn-table-cell { gap: var(--gap-stack); }
.dn-members-fixed { padding-left: var(--field-padding-x); color: var(--ink-secondary); }
@media (max-width: 760px) {
  .dn-members :is(table, tbody) { display: block; }
  .dn-members :is(thead, .is-meta, .dn-item-detail) { display: none; }
  .dn-members tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-members tbody td, .dn-members td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-members .dn-avatar { grid-column: 1; grid-row: 1 / span 2; }
  .dn-members .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-members td.is-role > * { grid-column: 2; grid-row: 2; justify-self: start; }
  .dn-members-fixed { padding-left: 0; }
  .dn-members td.is-actions > .dn-table-cell { display: flex; grid-column: 3; grid-row: 1 / span 2; }
  .dn-invites tbody tr { grid-template-columns: auto minmax(0, 1fr) auto; }
  .dn-members .dn-invites tbody td:not(.is-meta) { display: block; width: auto; height: auto; padding: 0; border: 0; }
  .dn-invites td.is-actions { grid-column: 3; grid-row: 1 / span 2; }
  .dn-invites td.is-primary { grid-column: 1 / 3; grid-row: 1; }
  .dn-invites td.is-role { grid-column: 1; grid-row: 2; color: var(--ink-secondary); }
  .dn-invites td.is-expiry { grid-column: 2; grid-row: 2; }
  .dn-invites :is(td.is-role, td.is-expiry) { font: var(--type-footnote); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>Members</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-button is-plain" type="button">What roles can do</button><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>Invite</button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-members">
        <div class="dn-seats"><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Seats"><div class="dn-progress-bar" style="width: 80%"></div></div>8 / 10 seats used, including 2 pending invites<a class="dn-button is-plain is-sm" href="#">Add seats</a></div>
        <div class="dn-table-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search name or email" aria-label="Search members"></label>
          <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-1-options" aria-label="Filter by role">All roles</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">All roles</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Admin</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Member</span></div></div></span>
        </div>
        <div class="dn-table-wrap">
          <table class="dn-table is-tall">
            <thead><tr><th scope="col">Member</th><th scope="col">Role</th><th class="is-meta" scope="col">Last active</th><th class="is-actions" scope="col"><span class="sr-only">Actions</span></th></tr></thead>
            <tbody>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">L</span><span class="dn-item-text"><span class="dn-item-title">Lin Yi <span class="dn-tag">You</span></span><span class="dn-item-detail">lin@example.com</span></span></span></td><td class="is-role"><span class="dn-members-fixed">Owner</span></td><td class="is-meta">Just now</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">Z</span><span class="dn-item-text"><span class="dn-item-title">Alex Zhou</span><span class="dn-item-detail">zhou@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-2-options" aria-label="Alex Zhou's role">Member</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Admin</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Member</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Guest</span></div></div></span></td><td class="is-meta">2h ago</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">S</span><span class="dn-item-text"><span class="dn-item-title">Sam Shen</span><span class="dn-item-detail">shen@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-3-options" aria-label="Sam Shen's role">Admin</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Admin</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Member</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Guest</span></div></div></span></td><td class="is-meta">Yesterday</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="More actions"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
            </tbody>
          </table>
        </div>
        <h3>Pending invites<span>2</span></h3>
        <div class="dn-table-wrap dn-invites">
          <table class="dn-table">
            <thead><tr><th scope="col">Email</th><th scope="col">Role</th><th class="is-meta" scope="col">Invited by</th><th scope="col">Expires</th><th class="is-actions" scope="col"><span class="sr-only">Actions</span></th></tr></thead>
            <tbody>
              <tr><td class="is-primary">gu@example.com</td><td class="is-role">Member</td><td class="is-meta">Lin Yi</td><td class="is-expiry is-soon">Expires tomorrow</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button">Resend</button><button class="dn-button is-plain is-sm" type="button">Revoke</button></span></td></tr>
              <tr><td class="is-primary">he@studio.example</td><td class="is-role">Guest</td><td class="is-meta">Sam Shen</td><td class="is-expiry">In 6 days</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button">Resend</button><button class="dn-button is-plain is-sm" type="button">Revoke</button></span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>
```

Role permission matrix ("What roles can do"):

```html
<div class="dn-table-wrap">
  <table class="dn-table dn-roles">
    <thead><tr><th scope="col">Action</th><th scope="col">Owner</th><th scope="col">Admin</th><th scope="col">Member</th><th scope="col">Guest</th></tr></thead>
    <tbody>
      <tr><th scope="row">View shared projects</th><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td></tr>
      <tr><th scope="row">Create and edit docs</th><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td></td></tr>
      <tr><th scope="row">Invite and remove members</th><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td></td><td></td></tr>
      <tr><th scope="row">Manage billing and seats</th><td><svg class="dn-icon" role="img" aria-label="Yes"><use href="#dn-check"/></svg></td><td></td><td></td><td></td></tr>
    </tbody>
  </table>
</div>
```

### Narrow Screens & Mobile Web

- Stack member rows to avatar + name above inline role (hiding email/last active) with "More" trailing; place pending invites last with email above role + expiry.
- Break the role matrix into one card per role if it overflows horizontally.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- Settings window "Members" tab: grouped `Form`, `Table` with inline `Picker` roles, multi-select actions, context menu ("Copy Email", "Transfer Ownership", "Remove"), and `+` / `−` `ControlGroup` + seat count in the footer.

```swift
Form {
    Section {
        Table(members, selection: $selection) {
            TableColumn("Member") { MemberCell(member: $0) }
            TableColumn("Role") { m in Picker("Role", selection: binding(for: m)) { ForEach(Role.allCases) { Text($0.title).tag($0) } }.labelsHidden().disabled(m.isLastOwner) }
            TableColumn("Last Active") { Text($0.lastActive, format: .relative(presentation: .named)) }
        }.contextMenu(forSelectionType: Member.ID.self) { MemberActions(ids: $0) }
    } footer: {
        HStack { ControlGroup { Button("Invite", systemImage: "plus", action: invite); Button("Remove", systemImage: "minus", action: removeSelected) }; Spacer(); Text("8 of 10 seats used").foregroundStyle(.secondary) }
    }
}.formStyle(.grouped)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Members</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="Settings tabs"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>Account</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>Members</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg>Billing</button></div>
  <div class="ex-mac-form">
    <div class="dn-members">
      <table class="dn-table is-tall">
        <thead><tr><th scope="col">Member</th><th scope="col">Role</th></tr></thead>
        <tbody>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">L</span><span class="dn-item-text"><span class="dn-item-title">Lin Yi (You)</span><span class="dn-item-detail">lin@example.com</span></span></span></td><td class="is-role"><span class="dn-members-fixed">Owner</span></td></tr>
          <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">Z</span><span class="dn-item-text"><span class="dn-item-title">Alex Zhou</span><span class="dn-item-detail">zhou@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-5-options" aria-label="Alex Zhou's role">Member</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Admin</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Member</span></div></div></span></td></tr>
        </tbody>
      </table>
      <div class="dn-seats"><span class="dn-plusminus"><button class="dn-icon-button" type="button" aria-label="Invite"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button class="dn-icon-button" type="button" aria-label="Remove selected"><svg class="dn-icon" aria-hidden="true"><use href="#dn-minus"/></svg></button></span>8 of 10 seats used</div>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Grouped `List` with members (trailing role) and pending invites; tapping a member opens a role picker + destructive "Remove from Team", and top-right `+` opens an email/share-link sheet.

```swift
List {
    Section { ForEach(members) { m in NavigationLink(value: m) { MemberRow(member: m) } } } footer: { Text("8 of 10 seats used") }
    Section("Pending Invites") { ForEach(invites) { InviteRow(invite: $0) } }
}.navigationTitle("Members").toolbar { Button("Invite", systemImage: "plus") { inviting = true } }.sheet(isPresented: $inviting) { InviteSheet() }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><button class="dn-icon-button" type="button" aria-label="Invite"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">Members</h3>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">Lin Yi (You)<span class="dn-list-value">Owner</span></li><li class="dn-list-row">Alex Zhou<span class="dn-list-value">Member</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">Sam Shen<span class="dn-list-value">Admin</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">8 of 10 seats used.</p></section>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">gu@example.com<span class="dn-list-value is-soon">Expires tomorrow</span></li><li class="dn-list-row">he@studio.example<span class="dn-list-value">In 6 days</span></li></ul><p class="dn-list-footer">Pending invites. Swipe left to resend or revoke.</p></section>
    </div>
  </div>
</div>
```

```css
.dn-plusminus { display: inline-flex; border: var(--stroke-line) solid var(--line); border-radius: var(--radius-sm); }
.dn-plusminus > .dn-icon-button + .dn-icon-button { border-left: var(--stroke-line) solid var(--line); border-radius: 0; }
.dn-list-value.is-soon { color: var(--warning); }
```

## States

| State | Behavior |
| --- | --- |
| Solo user | Single row + "Invite teammates to collaborate", Invite button, and copyable link |
| Seat limit hit | Invite stays enabled; modal notes "+1 seat (\$5/mo)" + "Add seats" (or "Free plan max 3") |
| Read-only viewer | Plain-text role column; hide Invite button and seat bar |
| SSO-managed | Top notice ("Managed by your company SSO"); table is read-only |
| Delivery failed | Expiry cell shows `danger` "Undelivered: invalid address" + "Edit" |
| Remove confirm | Dialog explains doc transfer and link status; primary button is `is-danger` "Remove Sam Shen" |

## Don'ts

- Invent vague roles ("Collaborator", "Contributor", "Editor") without a permission matrix.
- Force a detail page or Save button to change a role, or prompt "Remove?" without explaining content handoff.
- Allow removing the last Owner, score/rank activity, or paint colored per-user avatar fills (`ink` initial on `fill-selected` only).

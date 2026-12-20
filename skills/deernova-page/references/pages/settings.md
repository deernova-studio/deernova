# Settings

Find a preference, see its side effects, and save changes immediately.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Categories | Left rail (Account, General, Appearance…), active `fill-selected`, top "Back to App"; single column under 2 screens | Large settings |
| Search | Top of category rail; jumps to and briefly highlights match | 30+ items |
| Account card | Top Account group: `is-lg` avatar, name, email + plan below, "Change avatar" | Signed-in |
| Groups | [Grouped lists](../../../deernova-style/references/components/list.md) of 2–5 rows (label left, control/value right); header when needed, none on danger | Yes |
| Helper note | One-line footer only for non-obvious consequences | No |
| Destructive actions | Final standalone group (`dn-list-row is-action`); Sign Out needs no prompt, Delete adds `is-danger` and confirms | When applicable |

- **Immediate save**: Toggles, radios, and selects save on change; short text edits inline (`dn-input is-inline`) on blur; verified fields (email, password) push to a subpage.
- **Factual trailing values**: Show "Appearance  System ›" and real state ("On, Authenticator app", "Changed 3 months ago", "Last synced: 2m ago"); use chevrons to drill down rather than expanding inline.
- **Centered `form-max` column**: Complete each category (Account includes Profile, Security, Sign Out, Delete); use noun labels, not questions.

## Web

```css
.dn-settings { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-settings-nav { display: flex; flex-direction: column; gap: var(--row-gap); min-height: 0; overflow-y: auto; padding: var(--space-2); border-right: var(--stroke-line) solid var(--line); background: var(--surface); }
.dn-settings-cats { display: flex; flex-direction: column; gap: var(--row-gap); }
/* Space between Back + Search and the category list */
.dn-settings-nav > .dn-input-group { margin-block: var(--space-2); }
.dn-settings-main { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-8) max(var(--page-margin), calc((100% - var(--form-max)) / 2)) var(--space-12); }
.dn-settings-main h2 { margin: 0 0 var(--gap-group); font: var(--type-title); }
.dn-settings-main > :is(.dn-list, .dn-list-section) + :is(.dn-list, .dn-list-section) { margin-top: var(--gap-group); }
@media (max-width: 959.98px) {
  .dn-settings { display: flex; flex-direction: column; overflow-y: auto; }
  .dn-settings-nav { flex: none; gap: var(--space-2); overflow: visible; padding: var(--space-2) var(--page-margin); border-right: 0; border-bottom: var(--stroke-line) solid var(--line); }
  /* Horizontal scrollable strip bleeding to viewport edges */
  .dn-settings-cats { flex-direction: row; margin-inline: calc(-1 * var(--page-margin)); padding-inline: var(--page-margin); overflow-x: auto; scrollbar-width: none; }
  .dn-settings-cats > .dn-sidebar-item { flex: none; }
  .dn-settings-main { flex: none; overflow: visible; padding-top: var(--space-6); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <div class="dn-settings">
      <nav class="dn-settings-nav" aria-label="Settings">
        <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg><span class="dn-sidebar-label">Back to App</span></a>
        <div class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" aria-label="Search settings" placeholder="Search settings"></div>
        <div class="dn-settings-cats">
          <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Account</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg><span class="dn-sidebar-label">General</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg><span class="dn-sidebar-label">Appearance</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">Notifications</span></a>
        </div>
      </nav>
      <div class="dn-settings-main">
        <h2>Account</h2>
        <ul class="dn-list">
          <li class="dn-list-row has-lead"><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-item-text"><span class="dn-item-title">Maya Lin</span><span class="dn-item-detail">maya@example.com, Personal plan</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">Change avatar</button></span></li>
        </ul>
        <section class="dn-list-section">
          <h3 class="dn-list-header">Profile</h3>
          <ul class="dn-list">
            <li class="dn-list-row"><label for="ex-settings-name">Name</label><input class="dn-input is-inline" id="ex-settings-name" value="Maya Lin"></li>
            <li><a class="dn-list-row" href="#">Email<span class="dn-list-value">maya@example.com</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
          </ul>
        </section>
        <section class="dn-list-section">
          <h3 class="dn-list-header">Sign-in &amp; Security</h3>
          <ul class="dn-list">
            <li><a class="dn-list-row" href="#">Password<span class="dn-list-value">Changed 3 months ago</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
            <li><a class="dn-list-row" href="#">Two-factor authentication<span class="dn-list-value">On, Authenticator app</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
          </ul>
        </section>
        <section class="dn-list-section">
          <h3 class="dn-list-header">Sync</h3>
          <ul class="dn-list">
            <li class="dn-list-row"><span class="dn-item-text"><label class="dn-item-title" for="ex-settings-sync">iCloud Sync</label><span class="dn-item-detail">Last synced: 2m ago</span></span><input class="dn-switch" id="ex-settings-sync" type="checkbox" role="switch" checked></li>
          </ul>
          <p class="dn-list-footer">When off, new notes stay on this device only.</p>
        </section>
        <section class="dn-list-section">
          <ul class="dn-list">
            <li><button class="dn-list-row is-action" type="button">Sign Out</button></li>
            <li><button class="dn-list-row is-action is-danger" type="button">Delete Account…</button></li>
          </ul>
          <p class="dn-list-footer">Deleted notes and chats are permanently removed after 30 days.</p>
        </section>
      </div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Below `breakpoint-md`: stack categories into a horizontal scroll strip above content in one shared scroll container (`page-margin` padding); truncate trailing values before wrapping labels.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Dedicated `Settings` scene (`⌘,`); `TabView` top tabs under 6 categories, sidebar above 5; `.formStyle(.grouped)`, fixed width, immediate save.

```swift
Settings {
    TabView {
        AccountSettings().tabItem { Label("Account", systemImage: "person.crop.circle") }
        NotificationSettings().tabItem { Label("Notifications", systemImage: "bell") }
        AppearanceSettings().tabItem { Label("Appearance", systemImage: "circle.lefthalf.filled") }
    }.frame(width: 480)
}
// Inside each tab: Form { Section { Toggle("iCloud Sync", isOn: $sync) } footer: { … } }.formStyle(.grouped)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Account</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="Settings categories">
    <button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>Account</button>
    <button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg>Notifications</button>
    <button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg>Appearance</button>
  </div>
  <div class="ex-mac-form">
    <ul class="dn-list"><li class="dn-list-row">Name<span class="dn-list-value">Maya Lin</span></li><li class="dn-list-row">Email<span class="dn-list-value">maya@example.com</span></li></ul>
    <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row"><label for="ex-mac-sync">iCloud Sync</label><input class="dn-switch" id="ex-mac-sync" type="checkbox" role="switch" checked></li></ul><p class="dn-list-footer">When off, new notes stay on this device only.</p></section>
  </div>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Grouped `Form` list with categories at root pushing to detail views; trailing values + chevrons; destructive group at bottom.

```swift
NavigationStack {
    Form {
        Section {
            NavigationLink { AccountView() } label: { LabeledContent("Account", value: "Maya Lin") }
            NavigationLink { AppearanceView() } label: { LabeledContent("Appearance", value: "System") }
        }
        Section { Toggle("iCloud Sync", isOn: $sync) } footer: { Text("When off, new notes stay on this device only.") }
        Section { Button("Delete Account…", role: .destructive, action: confirmDelete) }
    }.navigationTitle("Settings")
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"></div>
      <h3 class="ex-ios-large">Settings</h3>
      <ul class="dn-list">
        <li class="dn-list-row">Account<span class="dn-list-value">Maya Lin</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
        <li class="dn-list-row">Appearance<span class="dn-list-value">System</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
        <li class="dn-list-row">About<span class="dn-list-value">0.3.12</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row"><label for="ex-ios-sync">iCloud Sync</label><input class="dn-switch" id="ex-ios-sync" type="checkbox" role="switch" checked></li></ul><p class="dn-list-footer">When off, new notes stay on this device only.</p></section>
      <ul class="dn-list"><li><button class="dn-list-row is-action" type="button">Sign Out</button></li><li><button class="dn-list-row is-action is-danger" type="button">Delete Account…</button></li></ul>
    </div>
  </div>
</div>
```

## States

| State | Presentation |
| --- | --- |
| Save failed | Revert control and show "Not saved, offline" + "Retry" under row |
| Restart required | Note under row; reveal "Restart" button below group (no modal) |
| Admin-managed | Plain text value + "Set by your team admin" |
| No search results | `No setting matching "Font size"` + links to Appearance |
| Delete account | [Sheet](../../../deernova-style/references/components/sheet.md) detailing impact; focus email confirmation before enabling Delete |

## Don'ts

- Promotional explanations under every row ("Turn on to enjoy…").
- "Save all changes" buttons or "Save before leaving?" prompts.
- Card grids with gradient icons or "Coming soon" placeholders.
- Mixing Delete Account into normal groups or deleting without confirmation.
- Phrasing setting labels as yes/no questions.

# Sharing & Permissions

Popover from top-right **Share**: current reach, invites, inherited permissions, link access, and web publishing. Recipients view [Shared Page](share.md); team roles live in [Members & Roles](members.md).

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Summary | Top sentence: "Everyone at Hillside Studio can view; 2 can edit" | Yes |
| Invite | Name/email field, role select, Invite button | Yes |
| People | Avatar, name, role; inherited rows label "From Product" | Yes |
| General access | Invited only, Workspace members, Anyone with the link (+ Can view/comment) | Yes |
| Publish to web | Toggle, public URL, "Allow search engines" | No |
| Footer | Copy link left, Done right | Yes |

- **Lead with reach; three roles only.** Start with who can see the page now, not switches. Roles are Can edit, Can comment, Can view (Owner is read-only). Red "Remove" sits at the bottom of the role dropdown—no per-row X buttons.
- **Surface inheritance & widening.** Customizing an inherited row shows "Differs from Product" + "Reset to inherit". Switching to "Anyone with the link" prints "No sign-in required, including 3 subpages"; publishing confirms the public URL. Copy link shows "Copied" for 2s without changing access.

## Web

```css
.dn-access { display: grid; gap: var(--space-4); width: min(100%, 440px); padding: var(--space-4); border: var(--stroke-line) solid var(--line); border-radius: var(--sheet-radius); background: var(--surface-raised); box-shadow: var(--shadow-float); }
.dn-access h3 { margin: 0; font: var(--type-headline); }
.dn-access-now { margin: calc(-1 * var(--space-3)) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-access-invite { display: flex; gap: var(--space-2); }
.dn-access-invite > .dn-input { flex: 1; min-width: 0; }
.dn-access-invite > .dn-select { width: 112px; }
.dn-access-list { display: grid; gap: var(--space-1); margin: 0; padding: 0; list-style: none; }
.dn-access-list > li { display: grid; grid-template-columns: auto minmax(0, 1fr) 120px; align-items: center; gap: var(--space-3); min-height: var(--row-height); }
.dn-access-list .dn-select > :is(select, button) { height: var(--button-height-sm); border-color: transparent; background: none; }
.dn-access-role { padding-left: var(--field-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-access-general { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-3); padding-top: var(--space-4); border-top: var(--stroke-line) solid var(--line); }
.dn-access-general > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-access-general > p { grid-column: 2 / -1; margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-access .dn-access-general .dn-select > :is(select, button) { border-color: transparent; background: none; font-weight: var(--weight-medium); }
.dn-access-foot { display: flex; align-items: center; gap: var(--gap-stack); }
.dn-access-foot > :last-child { margin-left: auto; }
.dn-access-now a { color: var(--link); text-decoration: none; }
.dn-access-general > .dn-select:first-of-type { justify-self: start; }
.dn-access-general > p { padding-left: var(--field-padding-x); }
.dn-access > .dn-list > .dn-list-row { padding-inline: 0; }
/* The panel opens under the toolbar's Share button, over the page it shares. */
.dn-sharing-host { position: relative; }
.dn-sharing-host > .dn-access { position: absolute; top: calc(var(--toolbar-height) + var(--space-1)); right: var(--space-3); z-index: var(--z-overlay); }
.dn-sharing-scrim, .dn-access-system { display: none; }
/* Narrow: a sheet rising from the bottom, same order; the invite role drops under the field. */
@media (max-width: 760px) {
  .dn-sharing-scrim { display: block; position: absolute; inset: 0; z-index: var(--z-overlay); background: var(--scrim); }
  .dn-sharing-host > .dn-access { inset: auto 0 0; width: auto; max-height: calc(100% - var(--space-8)); overflow-y: auto; padding: var(--space-6) var(--page-margin) calc(var(--space-4) + env(safe-area-inset-bottom)); border-width: var(--stroke-line) 0 0; border-radius: var(--sheet-radius) var(--sheet-radius) 0 0; }
  .dn-access-invite { flex-wrap: wrap; }
  .dn-access-invite > .dn-input { flex-basis: 100%; }
  .dn-access-invite > .dn-select { flex: 1; width: auto; }
  .dn-access-system { display: inline-flex; }
}
```

Inherited access with a guest override:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main dn-sharing-host">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Product</button><div class="dn-toolbar-actions"><button class="dn-button" type="button" aria-expanded="true">Share</button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
  <div class="dn-editor-scroll"><article class="dn-doc"><h1>Product Spec</h1><p>Settings grouped into Account, Notifications, and Appearance.</p></article></div>
  <div class="dn-sharing-scrim" aria-hidden="true"></div>
  <div class="dn-access" role="dialog" aria-label="Share Product Spec">
    <h3>Share "Product Spec"</h3>
    <p class="dn-access-now">Everyone at Hillside Studio can view; 2 can edit. Differs from Product <a href="#">Reset to inherit</a></p>
    <div class="dn-access-invite">
      <input class="dn-input" placeholder="Name or email" aria-label="Invite">
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-1-options" aria-label="Invite role">Can edit</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can edit</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can comment</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can view</span></div></div></span>
      <button class="dn-button is-primary" type="button">Invite</button>
    </div>
    <ul class="dn-access-list" aria-label="People with access">
      <li><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-item-text"><span class="dn-item-title">Maya (you)</span><span class="dn-item-detail">maya@example.com</span></span><span class="dn-access-role">Owner</span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">S</span><span class="dn-item-text"><span class="dn-item-title">Sam</span><span class="dn-item-detail">From Product</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-2-options" aria-label="Sam's role">Can edit</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can edit</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can comment</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can view</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Remove</span></div></div></span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">X</span><span class="dn-item-text"><span class="dn-item-title">Ming</span><span class="dn-item-detail">ming@agency.cn</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-4-options" aria-label="Ming's role">Can comment</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-4-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can edit</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can comment</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can view</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Remove</span></div></div></span></li>
    </ul>
    <div class="dn-access-general">
      <svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-5-options" aria-label="General access">Everyone at Hillside Studio</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Invited only</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Everyone at Hillside Studio</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Anyone with the link</span></div></div></span>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-6-options" aria-label="General access role">Can view</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-6-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can view</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can comment</span></div></div></span>
      <p>Studio members can find this page in search and the page tree.</p>
    </div>
    <div class="dn-access-foot"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>Copy link</button><button class="dn-icon-button dn-access-system" type="button" aria-label="System share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-button is-plain" type="button">Done</button></div>
  </div>
</div></div>
```

Public link access + Publish to web switch:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main dn-sharing-host">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Product</button><div class="dn-toolbar-actions"><button class="dn-button" type="button" aria-expanded="true">Share</button></div></header>
  <div class="dn-editor-scroll"><article class="dn-doc"><h1>Product Spec</h1><p>Settings grouped into Account, Notifications, and Appearance.</p></article></div>
  <div class="dn-sharing-scrim" aria-hidden="true"></div>
  <div class="dn-access" role="dialog" aria-label="Share Product Spec">
    <h3>Share "Product Spec"</h3>
    <p class="dn-access-now">Anyone with the link can view; 2 can edit.</p>
    <div class="dn-access-general">
      <svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-7-options" aria-label="General access">Anyone with the link</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-7-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Invited only</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Everyone at Hillside Studio</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Anyone with the link</span></div></div></span>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-8-options" aria-label="General access role">Can view</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-8-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can view</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can comment</span></div></div></span>
      <p>No sign-in required, including 3 subpages.</p>
    </div>
    <ul class="dn-list"><li class="dn-list-row"><label for="ex-share-publish">Publish to web</label><input class="dn-switch" id="ex-share-publish" type="checkbox" role="switch"></li></ul>
    <div class="dn-access-foot"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>Copy link</button><button class="dn-icon-button dn-access-system" type="button" aria-label="System share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-button is-plain" type="button">Done</button></div>
  </div>
</div></div>
```

### Narrow Screens

- Sheet rises full-screen from bottom in the same order; invite role dropdown drops below the field; Copy link pairs with system share.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Opens a `440pt` `.popover` with grouped `Form`, `Picker` roles (divider before Remove), and `ShareLink`; edits apply live on dismiss.

```swift
Button("Share") { showsShare = true }.popover(isPresented: $showsShare, arrowEdge: .bottom) {
    Form {
        Text(accessSummary).foregroundStyle(.secondary); InviteField(onInvite: invite)
        Section { ForEach(people) { PersonAccessRow(person: $0) } }; Section { GeneralAccessPicker(access: $page.generalAccess) }
        HStack { ShareLink("Send via…", item: page.url); Spacer(); Button("Copy link", action: copyLink) }
    }.formStyle(.grouped).frame(width: 440)
}
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- System share sheet leads with **Permissions**, pushing a grouped `Form`; tapping a person picks role; top-right `+` invites.

```swift
NavigationStack { Form {
    Section { Text(accessSummary) }
    Section("People with access") { ForEach(people) { p in NavigationLink(value: p) { LabeledContent(p.name, value: p.role.title) } } }
    Section("General access") { Picker("Who can open", selection: $page.generalAccess) { ForEach(GeneralAccess.allCases) { Text($0.title).tag($0) } } }
    Section { Toggle("Publish to web", isOn: $page.isPublished) }
}.navigationTitle("Share").toolbar { Button("Invite", systemImage: "person.badge.plus", action: invite) } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button">Done</button><span class="ex-ios-nav-title">Share</span><button class="dn-icon-button" type="button" aria-label="Invite"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  <p class="dn-access-now">Everyone at Hillside Studio can view; 2 can edit.</p>
  <section class="dn-list-section"><p class="dn-list-header">People with access</p><ul class="dn-list"><li class="dn-list-row">Sam<span class="dn-list-value">Can edit</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">Ming<span class="dn-list-value">Can comment</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">lin@luye.studio<span class="dn-list-value">Pending</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">Invites expire in 7 days.</p></section>
  <section class="dn-list-section"><p class="dn-list-header">General access</p><ul class="dn-list"><li class="dn-list-row">Who can open<span class="dn-list-value">Workspace</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row"><label for="ex-ios-publish">Publish to web</label><input class="dn-switch" id="ex-ios-publish" type="checkbox" role="switch"></li></ul><p class="dn-list-footer">Anyone without an account can view once published.</p></section>
</div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| Pending invite | Shows email + "Pending"; after 7 days shows `warning` "Invite expired" + Resend |
| View-only / Team policy | View-only keeps Copy link + "Only editors can change access"; disabled public links show team notice |
| Role changed / Published | Toast ("Ming can now comment" + Undo); published expands public URL, Copy, SEO switch, Unpublish |

## Don'ts

- Leading with raw toggles so users have to piece together current reach.
- Flipping access to public when clicking Copy link, or hiding inherited vs. custom differences.
- Putting a red X button on every row, or splitting roles into redundant near-duplicate tiers.

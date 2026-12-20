# Full-Page Error

When an entire view fails to load—not found, forbidden, server error, offline, maintenance, or outdated client. State clearly what happened and offer the best way out.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Shell | App: keep sidebar and toolbar working; Website: keep header and footer | Yes |
| Title | Plain statement ("This page isn't here"), never raw codes or "Oops" | Yes |
| One line | Why it happened and whether it is on the user's side | Yes |
| Way out | One primary action (Retry, Request access, Back to list, Search) + max one secondary | Yes |
| Error code | Only when support needs it, at line end or inside "Copy error details" | No |

- Inside an app, center [Empty State](../../../deernova-style/references/components/empty-state.md) in the content pane with sidebar/toolbar live; on the website, 404 reuses [Home](home.md)'s hero split (serif title, one line, search, optional halftone art).
- Auto-recover when possible (retry on reconnect, reload after maintenance) and redirect moved URLs instead of showing 404.

## Web

```css
.dn-error-search { width: min(100%, 360px); }
.dn-error-home { justify-self: start; margin-left: calc(var(--button-padding-x-md) * -1); }
.dn-error-menu { display: none; }
.dn-error-empty .dn-empty-body, .dn-error-hero .dn-hero-lede { text-wrap: balance; }
@media (max-width: 960px) {
  .dn-error-hero { min-height: 0; }
  .dn-error-hero .dn-hero-art { height: 32svh; }
  .dn-error-hero .dn-hero-copy { align-content: start; }
}
@media (max-width: 760px) {
  .dn-error-search { width: 100%; }
  .dn-error-menu { display: grid; }
  .dn-error-empty { width: 100%; }
  .dn-error-empty .dn-empty-actions { flex-direction: column; align-items: stretch; align-self: stretch; }
}
```

Website 404 reusing the hero layout:

```html
<div class="dn-site ex-page" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Main navigation"><a href="#">Docs</a><a href="#">Changelog</a><a href="#">Pricing</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <section class="dn-hero dn-error-hero">
    <div class="dn-hero-copy">
      <h2 class="dn-hero-title">This page isn't here.</h2>
      <p class="dn-hero-lede">It may have moved. Search below or return home.</p>
      <label class="dn-input-group dn-error-search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search docs and changelog" aria-label="Search"></label>
      <button class="dn-button is-plain dn-error-home" type="button">Back to home</button>
    </div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div>
```

In-app 403 keeping the sidebar live:

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="Sidebar"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span><span class="dn-sidebar-count">128</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">Design Team</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-error-menu" type="button" aria-label="Open sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>Design Team</span></h2></header>
    <div class="dn-app-content"><div class="dn-centered"><div class="dn-empty dn-error-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">This folder belongs to Design Team</p><p class="dn-empty-body">Ask admin Lin Yi for access to view and edit.</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">Request access</button><button class="dn-button is-plain is-lg" type="button">Back to All Notes</button></div></div></div></div>
  </div>
</div>
```

### Narrow Screens & Mobile Web

- In-app collapses the sidebar, centers the error, and stretches the primary action full width; website 404 moves or drops art above the title and stretches the search field.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- Render `ContentUnavailableView` in the content pane with sidebar/toolbar live; show offline state as a banner below the toolbar rather than a modal alert.

```swift
ContentUnavailableView { Label("This folder belongs to Design Team", systemImage: "lock") }
    description: { Text("Ask admin Lin Yi for access to view and edit.") }
    actions: { Button("Request access", action: requestAccess).buttonStyle(.borderedProminent) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Sidebar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">Design Team</span></a></nav>
  <div class="ex-mac-main"><div class="ex-mac-bar"><span class="ex-mac-title">Design Team</span></div><div class="ex-mac-body"><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">This folder belongs to Design Team</p><p class="dn-empty-body">Ask admin Lin Yi for access to view and edit.</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">Request access</button></div></div></div></div></div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Center `ContentUnavailableView` above the tab bar (full-width primary button) and show an offline banner below the nav bar with cached content.

```swift
ContentUnavailableView("This folder belongs to Design Team", systemImage: "lock", description: Text("Ask admin Lin Yi for access to view and edit."))
    .safeAreaInset(edge: .bottom) { Button("Request access", action: requestAccess).buttonStyle(.borderedProminent).controlSize(.large) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>All Notes</button></div><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">This folder belongs to Design Team</p><p class="dn-empty-body">Ask admin Lin Yi for access to view and edit.</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">Request access</button></div></div></div></div>
  </div>
</div>
```

## States

| State | Title | Way out |
| --- | --- | --- |
| Not found (404) | This page isn't here | Search box + top destinations |
| Forbidden (403) | This folder belongs to Design Team | "Request access" (or "Requested — awaiting Lin Yi") |
| Server error (500) | Page didn't load | "Retry" + secondary "Copy error details" |
| Offline | You're offline | Cached content; auto-refresh on reconnect |
| Maintenance | Acme is under maintenance | Expected return ("around 15:30") + status link |
| Outdated client | Update required | "Update" + note that local data stays safe |

## Don'ts

- Title pages "404", "Oops!", or "Something went wrong", or substitute apologies for facts.
- Strip headers/navigation or hide the sidebar on in-app errors.
- Expose stack traces/request IDs inline instead of "Copy error details", force manual reload after recovery, or illustrate in-app errors.

# Sign-In & First Open

Entry flows for authentication (sign-in, sign-up, recovery) and the first workspace screen. Both are task flows—get people into the product fast.

## Sections

### Sign-In

| Section | Contents | Required |
| --- | --- | --- |
| Header | Top-left wordmark linking home (same as [Home](home.md)) | Yes |
| Title | Serif (`--font-display`) "Sign in to Acme"; no welcome copy | Yes |
| Email | Email field + full-width primary "Continue" | Yes |
| Other providers | Standard buttons below primary ("Continue with Apple"); max 2 | No |
| Switch | Bottom line "No account? Sign up" as a plain text button | Yes |

- **Expand in place, passwordless first.** Reveal the 6-digit code (`autocomplete="one-time-code"` `inputmode="numeric"`) or password (`autocomplete="current-password"`, toggleable + "Forgot password") on the same page (`type="email"` `autocomplete="username"`) so autofill stays intact; unify sign-in and sign-up without a mode toggle first.
- Center a 360px left-aligned column at a 2:3 vertical split with no card border or art by default.

### With Brand Art

Use only on sign-in when the product supplies its own key visual; first open and the app return to solid paper (see [Brand Integration](../../../deernova-style/references/foundations/brand.md)).

| Section | Contents | Required |
| --- | --- | --- |
| Background | Full-bleed product art (`object-fit: cover`), no text overlay | Yes |
| Form card | Unchanged form in an opaque `surface` card (`1px line`, `radius-lg`, no shadow) | Yes |
| Wordmark | Moved from header to top of card | Yes |

- Keep the card opaque (no glass/translucency), hide art below 760px, and never fake art with gradients, glows, grids, noise, or Deernova's elk/halftone art.

### First Open

| Section | Contents | Required |
| --- | --- | --- |
| App shell | Same sidebar and toolbar as every future launch | Yes |
| Empty canvas | [Empty state](../../../deernova-style/references/components/empty-state.md): title, one line, primary "New note", secondary "Import" | Yes |
| One question | Optional skippable prompt only if it alters the first screen | No |

- Skip welcome carousels and modal tours; surface one-off [tooltips](../../../deernova-style/references/components/tooltip.md) in context, request permissions on first use with a reason, and seed at most one real deletable note ("Keyboard shortcuts").

## Web

```css
.dn-auth { display: grid; grid-template-rows: auto minmax(0, 1fr); min-height: 100%; background: var(--canvas); }
.dn-auth-header { display: flex; align-items: center; height: var(--toolbar-height); padding: 0 var(--page-margin); }
.dn-auth-main { display: grid; grid-template-rows: 2fr auto 3fr; padding: 0 var(--page-margin); }
.dn-auth-form { grid-row: 2; display: grid; gap: var(--space-4); width: min(100%, 360px); margin-inline: auto; }
.dn-auth-title { margin: 0 0 var(--space-2); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-auth-form > .dn-button { width: 100%; justify-content: center; }
.dn-auth-or { display: flex; align-items: center; gap: var(--space-3); margin: var(--space-1) 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-auth-or::before, .dn-auth-or::after { content: ""; flex: 1; border-top: var(--stroke-line) solid var(--line); }
.dn-auth-switch { display: flex; align-items: center; justify-content: center; margin: var(--space-2) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-auth-switch > .dn-button.is-plain { min-width: 0; margin-left: calc(var(--button-padding-x-sm) * -1 + var(--space-1)); color: var(--ink); }
.dn-auth-legal { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); text-align: center; }
.dn-auth-legal a { color: inherit; }
.dn-first-menu, .dn-first-more { display: none; }
.dn-auth.is-brand { position: relative; isolation: isolate; grid-template-rows: minmax(0, 1fr); }
.dn-auth-art { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; }
.dn-auth.is-brand .dn-auth-form { width: min(100%, 424px); box-sizing: border-box; padding: var(--space-8); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); }
.dn-auth.is-brand .dn-auth-form > .dn-site-mark { justify-self: start; margin-bottom: var(--space-4); }
@media (max-width: 760px) {
  .dn-first-menu, .dn-first-more { display: grid; }
  .dn-first-import { display: none; }
  .dn-auth-art { display: none; }
  .dn-auth.is-brand .dn-auth-form { width: min(100%, 360px); padding: 0; border: 0; background: none; }
}
```

```html
<div class="dn-auth ex-page is-tall" data-density="comfortable">
  <header class="dn-auth-header"><a class="dn-site-mark" href="#">acme</a></header>
  <main class="dn-auth-main"><form class="dn-auth-form">
    <h2 class="dn-auth-title">Sign in to Acme</h2>
    <div class="dn-field"><label class="dn-field-label" for="ex-auth-email">Email</label><input class="dn-input" id="ex-auth-email" type="email" autocomplete="username" value="lin@example.com"></div>
    <button class="dn-button is-primary is-lg" type="submit">Continue</button>
    <p class="dn-auth-or">or</p>
    <button class="dn-button is-lg" type="button">Continue with Apple</button>
    <p class="dn-auth-switch">No account?<button class="dn-button is-plain is-sm" type="button">Sign up</button></p>
    <p class="dn-auth-legal">By continuing you agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
  </form></main>
</div>
```

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="Sidebar"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span><span class="dn-sidebar-count">⌘K</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg><span class="dn-sidebar-label">Favorites</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-first-menu" type="button" aria-label="Open sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>All Notes</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button dn-first-more" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
    <div class="dn-app-content"><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><p class="dn-empty-title">Write your first note</p><p class="dn-empty-body">Headings and checklists format as you type.</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">New note</button><button class="dn-button is-lg dn-first-import" type="button">Import…</button></div></div></div></div>
  </div>
</div>
```

With brand art (replace the halftone placeholder with the product's own art):

```html
<div class="dn-auth is-brand ex-page is-tall" data-density="comfortable">
  <img class="dn-auth-art" src="assets/examples/halftone-light.png" alt="">
  <main class="dn-auth-main"><form class="dn-auth-form">
    <a class="dn-site-mark" href="#">acme</a>
    <h2 class="dn-auth-title">Sign in to Acme</h2>
    <div class="dn-field"><label class="dn-field-label" for="ex-brand-email">Email</label><input class="dn-input" id="ex-brand-email" type="email" autocomplete="username" value="lin@example.com"></div>
    <button class="dn-button is-primary is-lg" type="submit">Continue</button>
    <p class="dn-auth-or">or</p>
    <button class="dn-button is-lg" type="button">Continue with Apple</button>
    <p class="dn-auth-switch">No account?<button class="dn-button is-plain is-sm" type="button">Sign up</button></p>
    <p class="dn-auth-legal">By continuing you agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
  </form></main>
</div>
```

### Narrow Screens & Mobile Web

- Sign-in spans full width inside `page-margin` with touch heights, hides brand art, and keeps "Continue" visible above the keyboard; first open collapses the sidebar and moves Import into "More".

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- Compact window or sheet with keychain/passkey autofill and Sign in with Apple; first open opens the standard sidebar + `ContentUnavailableView`.

```swift
VStack(alignment: .leading, spacing: Deernova.space4) {
    Text("Sign in to Acme").font(.deernovaDisplay)
    TextField("Email", text: $email).textContentType(.username)
    Button("Continue", action: continueWithEmail).buttonStyle(.borderedProminent).keyboardShortcut(.defaultAction)
    SignInWithAppleButton(.signIn, onRequest: configure, onCompletion: handle)
}.frame(width: 320).padding(Deernova.space8)
```

```html
<div class="ex-mac is-small">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div></div>
  <div class="ex-mac-pad"><form class="dn-auth-form"><h2 class="dn-auth-title">Sign in to Acme</h2><div class="dn-field"><label class="dn-field-label" for="ex-mac-email">Email</label><input class="dn-input" id="ex-mac-email" type="email" autocomplete="username" value="lin@example.com"></div><button class="dn-button is-primary is-lg" type="submit">Continue</button><button class="dn-button is-lg" type="button">Sign in with Apple</button></form></div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Keep the form in the upper half above the keyboard with `.textContentType(.oneTimeCode)` and a full-width primary button pinned above the safe area.

```swift
Form {
    TextField("Email", text: $email).textContentType(.username).keyboardType(.emailAddress)
    if codeSent { TextField("Code", text: $code).textContentType(.oneTimeCode) }
}.safeAreaInset(edge: .bottom) { Button("Continue", action: next).buttonStyle(.borderedProminent).controlSize(.large) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body"><div class="ex-ios-nav"></div><form class="dn-auth-form"><h2 class="dn-auth-title">Sign in to Acme</h2><div class="dn-field"><label class="dn-field-label" for="ex-ios-email">Email</label><input class="dn-input" id="ex-ios-email" type="email" autocomplete="username" value="lin@example.com"></div><button class="dn-button is-primary is-lg" type="submit">Continue</button><button class="dn-button is-lg" type="button">Sign in with Apple</button></form></div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Invalid email | Validate on blur ("Email is missing @"), never on the first keystroke |
| Bad/expired code | Inline note below input + "Resend" with cooldown timer |
| Sending | Keep button width; swap label for `spinner` + "Sending…" |
| Suspended account | Full-page notice with reason and support contact—never generic "Sign-in failed" |
| Invite link | Pre-fill email and title "Join Design Team" |

## Don'ts

- Fake brand art with gradients, glows, grids, or noise, or reuse Deernova's elk/halftone art on another product.
- Overlay slogans on brand art, or make the sign-in card glassy, translucent, or shadowed.
- Add welcome copy ("Welcome back!"), split email and password across two pages, or force a Sign In / Sign Up choice upfront.
- Clear the code input on a typo or block launch with welcome carousels and stacked permission prompts.

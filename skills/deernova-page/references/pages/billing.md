# Billing & Subscriptions

For paying customers checking their plan, next charge, payment method, invoices, or cancellation. Prospective buyers visit [Pricing](pricing.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Payment failed | Top `danger` [banner](../../../deernova-style/references/components/banner.md): failure date, reason, grace deadline, "Update payment method" | On failure |
| Current plan | Plan name, cycle, next charge ("\$3,600 on Jan 1, 2027"), "Change plan" | Yes |
| Usage | Progress bar + "used / total" per metered quota | When metered |
| Payment method | Card or wallet on file + "Replace" | Yes |
| Billing history | [Table](../../../deernova-style/references/components/table.md): date, description, amount, status, invoice download | Yes |
| Tax & invoice info | Entity, tax ID, invoice email | When invoicing |
| Cancel subscription | Final section: plain summary + "Cancel subscription" | Yes |

- **Lead with actual tax-inclusive charges.** First screen shows the next charge date and yearly/monthly total ("\$3,600", not "from \$300/mo").
- **Pin payment failures with a grace window.** Give a clear deadline before downgrading to read-only—never lock on day one.
- **Preview plan-change math.** Upgrades show today's prorated charge; downgrades show the effective date.
- **Keep cancellation transparent.** One click to a single confirmation dialog (optional reason, no retention gauntlet) stating exact end dates, what stays intact, and anytime resume before expiry.
- **Use explicit status labels and `tabular-nums`.** Write "Paid", `danger` "Failed", or "Refunded \$240" with right-aligned amounts—never colored dots alone.

## Web

```css
.dn-billing { display: grid; align-content: start; gap: var(--space-8); width: 100%; max-width: var(--content-max); margin-inline: auto; }
.dn-billing > section { display: grid; gap: var(--space-3); }
.dn-billing h3 { margin: 0; font: var(--type-headline); }
.dn-billing-plan { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: var(--space-1) var(--space-4); padding: var(--card-padding-y) var(--card-padding-x); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); background: var(--surface); }
.dn-billing-plan > p { grid-column: 1; margin: 0; color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-billing-plan > p:first-child { color: var(--ink); font: var(--type-title); }
.dn-billing-plan > p strong { color: var(--ink); font-weight: var(--weight-semibold); }
.dn-billing-plan > .dn-button { grid-column: 2; grid-row: 1; }
/* One grid for all meters, so every bar starts and ends at the same place. */
.dn-meters { display: grid; grid-template-columns: 96px minmax(0, 1fr) auto; gap: var(--space-4); margin: 0; }
.dn-meters.is-grouped { padding: var(--space-3) var(--card-padding-x); border-radius: var(--card-radius); background: var(--surface-raised); }
.dn-meter { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; }
.dn-meter > dt { color: var(--ink-secondary); font: var(--type-callout); }
.dn-meter > dd { display: contents; }
.dn-meter-text { color: var(--ink); font: var(--type-callout); font-variant-numeric: tabular-nums; text-align: right; }
.dn-pay { padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); }
.dn-billing-end { padding-top: var(--space-5); border-top: var(--stroke-line) solid var(--line); }
.dn-billing-end > p { margin: 0; max-width: var(--form-max); color: var(--ink-secondary); font: var(--type-callout); }
.dn-billing-end > .dn-button { justify-self: start; }

@media (max-width: 760px) {
  .dn-billing { gap: var(--space-6); }
  .dn-billing-plan { grid-template-columns: minmax(0, 1fr); }
  .dn-billing-plan > .dn-button { grid-column: 1; grid-row: auto; width: 100%; margin-top: var(--space-3); }
  /* Name and numbers on one line, the bar under them at full width. */
  .dn-meters { grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-4) var(--space-3); }
  .dn-meter { row-gap: var(--space-2); }
  .dn-meter > dd > .dn-progress-track { grid-column: 1 / -1; grid-row: 2; }
  /* One row per bill: what and when on the left, amount and status on the right; the row opens the invoice. */
  .dn-billing-bills :is(table, tbody) { display: block; }
  .dn-billing-bills :is(thead, td.is-actions) { display: none; }
  .dn-billing-bills tbody tr { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-4); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-billing-bills tbody td { display: block; width: auto; height: auto; padding: 0; border: 0; }
  .dn-billing-bills td.is-primary { grid-column: 1; grid-row: 1; }
  .dn-billing-bills td.is-date { grid-column: 1; grid-row: 2; color: var(--ink-tertiary); font: var(--type-footnote); }
  .dn-billing-bills td.is-number { grid-column: 2; grid-row: 1; color: var(--ink); }
  .dn-billing-bills td.is-status { grid-column: 2; grid-row: 2; justify-self: end; font: var(--type-footnote); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Billing & Subscriptions</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-billing">
        <div class="dn-billing-plan"><p>Team Plan, billed annually</p><p>Next charge of <strong>$3,600</strong> on Jan 1, 2027 for 10 seats ($30/seat/mo).</p><button class="dn-button is-sm" type="button">Change plan</button></div>
        <section aria-label="Usage">
          <h3>Usage</h3>
          <dl class="dn-meters">
            <div class="dn-meter"><dt>Seats</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Seats"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div>
            <div class="dn-meter"><dt>Storage</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 GB / 100 GB</span></dd></div>
          </dl>
        </section>
        <section aria-label="Payment method">
          <h3>Payment method</h3>
          <div class="dn-pay dn-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg><span class="dn-item-text"><span class="dn-item-title">Visa ending in 4242</span><span class="dn-item-detail">Expires 08/28</span></span><button class="dn-button is-plain is-sm dn-item-end" type="button">Replace</button></div>
        </section>
        <section aria-label="Invoices">
          <h3>Invoices</h3>
          <div class="dn-table-wrap dn-billing-bills">
            <table class="dn-table">
              <thead><tr><th scope="col">Date</th><th scope="col">Description</th><th class="is-number" scope="col">Amount</th><th scope="col">Status</th><th class="is-actions" scope="col"><span class="sr-only">Invoice</span></th></tr></thead>
              <tbody>
                <tr><td class="is-date">Nov 3, 2026</td><td class="is-primary">Add 2 seats</td><td class="is-number">$120</td><td class="is-status">Paid</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg>Invoice</button></span></td></tr>
                <tr><td class="is-date">Jan 1, 2026</td><td class="is-primary">Team Plan, 2026</td><td class="is-number">$2,880</td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>Failed: insufficient funds</span></td><td class="is-actions"></td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section class="dn-billing-end" aria-label="Cancel subscription">
          <h3>Cancel subscription</h3>
          <p>Team access continues through Jan 1, 2027, then switches to Free. All documents stay intact; members beyond 3 become read-only.</p>
          <button class="dn-button is-sm" type="button">Cancel subscription…</button>
        </section>
      </div>
    </div>
  </div>
</div>
```

Failed-charge banner and single-step cancel dialog:

```html
<div class="dn-banner is-danger" role="alert">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>
  <div class="dn-banner-text"><p class="dn-banner-title">Jan 1 payment failed: insufficient funds</p><p class="dn-banner-body">Update your payment method by Jan 15. Everything works normally until then; afterward the team becomes read-only.</p></div>
  <button class="dn-button is-sm" type="button">Update payment method</button>
</div>
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-labelledby="ex-cancel-title" aria-describedby="ex-cancel-desc">
  <div class="dn-sheet-head"><div class="dn-sheet-heading"><h3 class="dn-sheet-title" id="ex-cancel-title">Cancel Team Plan</h3><p class="dn-sheet-description" id="ex-cancel-desc">Active through Jan 1, 2027 (resumable anytime before then). Afterward it becomes Free with no further charges.</p></div></div>
  <div class="dn-sheet-content">
    <div class="dn-field">
      <label class="dn-field-label" for="ex-cancel-why">Reason <span class="dn-optional">(optional)</span></label>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-billing-1-options" id="ex-cancel-why">Prefer not to say</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-billing-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Prefer not to say</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Too expensive</span></div></div></span>
    </div>
  </div>
  <div class="dn-sheet-actions"><button class="dn-button is-danger" type="button">Cancel subscription</button><button class="dn-button is-primary" type="button">Keep Team Plan</button></div>
</div>
```

### Narrow Screens & Mobile Web

- Collapse to one column: put meter bars full-width below labels/values, make "Change plan" full-width, and collapse invoice rows to description + date left, amount + status right (tap row to download PDF).
- Returning from external wallet checkouts lands here with a top status banner.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- Settings window "Billing" tab (`Form` grouped): hand off payments, invoices, and cancellation to App Store (`manageSubscriptionsSheet`) or a web link—never embed a custom payment form.

```swift
Form {
    Section { LabeledContent("Plan", value: "Team, annual"); LabeledContent("Next charge", value: "$3,600 on Jan 1, 2027") }
    Section("Usage") { LabeledContent("Seats") { ProgressView(value: 8, total: 10) { EmptyView() } currentValueLabel: { Text("8 / 10") } } }
    Section { if purchasedThroughAppStore { Button("Manage in App Store") { showManageSubscriptions = true } } else { Link("Manage payment & invoices on Web", destination: billingURL) } }
}.formStyle(.grouped).manageSubscriptionsSheet(isPresented: $showManageSubscriptions)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Billing</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="Settings tabs"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>Account</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>Members</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg>Billing</button></div>
  <div class="ex-mac-form">
    <ul class="dn-list"><li class="dn-list-row">Plan<span class="dn-list-value">Team, annual</span></li><li class="dn-list-row">Next charge<span class="dn-list-value">Jan 1, 2027, $3,600</span></li></ul>
    <section class="dn-list-section"><dl class="dn-meters is-grouped"><div class="dn-meter"><dt>Seats</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Seats"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div><div class="dn-meter"><dt>Storage</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 / 100 GB</span></dd></div></dl></section>
    <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">Manage payment & invoices on Web<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-external"/></svg></li></ul></section>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Grouped `List`: plan + next charge, usage meters, invoices (tap to view/share PDF), "Manage Subscription", and "Restore Purchases"; failed charges add a red notice + "Update payment method" at the top.

```swift
List {
    Section { LabeledContent("Plan", value: "Team, annual"); LabeledContent("Next charge", value: "Jan 1, $3,600") }
    Section("Usage") { MeterRow(title: "Seats", used: 8, total: 10); MeterRow(title: "Storage", used: 34, total: 100, unit: "GB") }
    Section { Button("Manage Subscription") { showManageSubscriptions = true }; Button("Restore Purchases", action: restore) }
}.navigationTitle("Billing & Subscriptions").manageSubscriptionsSheet(isPresented: $showManageSubscriptions)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button></div>
      <h3 class="ex-ios-large">Billing</h3>
      <ul class="dn-list"><li class="dn-list-row">Plan<span class="dn-list-value">Team, annual</span></li><li class="dn-list-row">Next charge<span class="dn-list-value">Jan 1, $3,600</span></li></ul>
      <section class="dn-list-section"><dl class="dn-meters is-grouped"><div class="dn-meter"><dt>Seats</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="Seats"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div><div class="dn-meter"><dt>Storage</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="Storage"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 GB</span></dd></div></dl></section>
      <ul class="dn-list"><li class="dn-list-row">Invoices<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row ex-link-row">Manage Subscription</li><li class="dn-list-row ex-link-row">Restore Purchases</li></ul>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Free plan | Plan card reads "Free plan: up to 3 members, 5 GB" + "Upgrade"; omit payment and invoices |
| Trialing | Show days left and end date; if no card, note "Switches to Free with no charge" |
| Payment failed | Top `danger` banner with reason + deadline; `danger` invoice tag; normal access until deadline |
| Canceled, active | Plan card states end date and downgrade to Free; button becomes "Resume subscription" |
| Near quota | `warning` "5% left" beside meter; state whether limit pauses usage or bills overage |
| No permission | Show plan name + "Billing is managed by Lin Yi"; hide all other sections |
| Refunded | New invoice row with `-$240` and "Refunded to original method" |

## Don'ts

- Bury the next charge date and amount under Enterprise feature pitches, or quote "from \$30/mo" when billing \$3,600 upfront.
- Hide cancellation in support chat, stack retention modals, or use guilt-trip button copy.
- Lock the workspace on day one of a failed charge, notify only by email, or mark invoice status with a bare colored dot.

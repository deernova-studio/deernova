# Pricing

Helps visitors decide which plan fits, what it costs, and what limits apply. Every figure must be real, comparable, and plain—never pushy.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Header | Site header with Pricing marked current; same as [Home](home.md) | Yes |
| Heading | Display serif title + 1-line billing summary ("Free for individuals, per-seat for teams.") | Yes |
| Billing Cycle | Monthly / Yearly [Segmented](../../../deernova-style/references/components/segmented.md) defaulting to Yearly + exact savings amount beside it | When annual exists |
| Plans | 2–3 equal-width cards: name, audience, price, 1 CTA, 4–6 concrete differences | Yes |
| Comparison | Grouped feature [Table](../../../deernova-style/references/components/table.md) with sticky header | When 3+ plans |
| FAQ | Accordion for refunds, invoicing, plan changes, and discounts (1 sentence each) | No |

- **Recommend one plan only** via a 1px `ink` border and "Most popular" [Tag](../../../deernova-style/references/components/tag.md)—never scale, shadow, or tint it.
- **Two lines for price & billing** (`$18 / seat / mo` and `$216 billed yearly`) in `tabular-nums`, aligned horizontally. Give each card one concrete button ("Start free", "Start 14-day trial", "Contact sales"), specific limits ("Unlimited notes", "100 GB files"), and list free-tier caps on the Free card itself.

## Web

```css
.dn-pricing { width: min(100% - 2 * var(--page-margin), var(--wide-max)); margin: 0 auto; padding: var(--space-12) 0; }
.dn-pricing-head { display: flex; flex-wrap: wrap; align-items: end; gap: var(--space-4) var(--space-8); margin-bottom: var(--space-8); }
.dn-pricing-head h2 { margin: 0 0 var(--space-2); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-pricing-head p { margin: 0; color: var(--ink-secondary); font: var(--type-prose); }
.dn-pricing-period { display: flex; align-items: center; gap: var(--space-3); margin-left: auto; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--card-gap); }
.dn-plan { display: grid; align-content: start; gap: var(--space-2); padding: var(--space-6); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); background: var(--surface); }
.dn-plan.is-recommended { border-color: var(--ink); }
.dn-plan-name { display: flex; align-items: center; gap: var(--space-2); margin: 0; font: var(--type-headline); }
.dn-plan-for { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-plan-price { margin: var(--space-4) 0 0; font: var(--weight-semibold) var(--type-title-size)/1.2 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-plan-price small { color: var(--ink-tertiary); font: var(--type-callout); }
.dn-plan-billing { margin: 0 0 var(--space-4); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-plan > .dn-button { justify-content: center; }
.dn-plan ul { display: grid; gap: var(--space-2); align-content: start; margin: var(--space-4) 0 0; padding: var(--space-4) 0 0; border-top: var(--stroke-line) solid var(--line); list-style: none; font: var(--type-callout); }
.dn-plan li { display: flex; align-items: center; gap: var(--space-2); }
.dn-plan li .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-secondary); }
.dn-pricing-section { margin-top: var(--space-16); }
.dn-pricing-section > h3 { margin: 0 0 var(--space-4); font: var(--weight-semibold) var(--type-title-size)/var(--type-title-line) var(--font-display); }
.dn-compare-wrap { overflow-x: auto; overscroll-behavior-x: contain; }
.dn-compare { min-width: 560px; table-layout: fixed; }
.dn-compare col:first-child { width: 34%; }
.dn-compare :is(th, td):not(:first-child) { text-align: center; }
.dn-compare :is(th, td):first-child { padding-left: 0; }
.dn-compare thead th:not(:first-child) { color: var(--ink); font: var(--weight-semibold) var(--type-callout-size)/1 var(--font-sans); }
.dn-compare tbody th { color: var(--ink); font: inherit; }
.dn-compare .dn-compare-group > th { height: auto; padding-top: var(--space-6); padding-bottom: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-compare td .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); vertical-align: middle; color: var(--ink); }
.dn-compare td.is-none { color: var(--ink-tertiary); }
.dn-faq { border-top: var(--stroke-line) solid var(--line); }
.dn-faq details { border-bottom: var(--stroke-line) solid var(--line); }
.dn-faq summary { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); min-height: calc(var(--hit-min) + var(--space-5)); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); list-style: none; cursor: pointer; }
.dn-faq summary::-webkit-details-marker { display: none; }
.dn-faq summary .dn-icon { flex: none; color: var(--ink-tertiary); transition: transform var(--duration-base) var(--ease-standard); }
.dn-faq details[open] summary .dn-icon { transform: rotate(90deg); }
.dn-faq details p { margin: 0 0 var(--space-5); color: var(--ink-secondary); font: var(--type-body); }
@media (max-width: 960px) { .dn-plans { grid-template-columns: minmax(0, 1fr); } .dn-plan.is-recommended { order: -1; } }
@media (max-width: 760px) { .dn-pricing-period { margin-left: 0; } .dn-pricing-period > .dn-segmented { order: -1; } .dn-compare { min-width: 0; } .dn-compare col:first-child { width: 40%; } .dn-compare :is(th, td) { padding-inline: var(--space-1); white-space: normal; } }
```

Equal plans, single `ink`-bordered recommendation, comparison table, and FAQ:

```html
<div class="dn-site ex-page is-auto" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a><a href="#">Changelog</a><a href="#" aria-current="page">Pricing</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-pricing">
    <div class="dn-pricing-head">
      <div><h2>Pricing</h2><p>Free for individuals, per-seat for teams.</p></div>
      <div class="dn-pricing-period">Save $48/yr<div class="dn-segmented" role="group" aria-label="Billing cycle"><button type="button" aria-pressed="false">Monthly</button><button type="button" aria-pressed="true">Yearly</button></div></div>
    </div>
    <div class="dn-plans">
      <section class="dn-plan"><h3 class="dn-plan-name">Free</h3><p class="dn-plan-for">One person, one device</p><p class="dn-plan-price">$0</p><p class="dn-plan-billing">No card required</p><button class="dn-button is-lg" type="button">Start free</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>500 notes</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>1 GB files</li></ul></section>
      <section class="dn-plan is-recommended"><h3 class="dn-plan-name">Personal<span class="dn-tag">Most popular</span></h3><p class="dn-plan-for">One person, all devices</p><p class="dn-plan-price">$18 <small>/ mo</small></p><p class="dn-plan-billing">$216 billed yearly</p><button class="dn-button is-primary is-lg" type="button">Start 14-day trial</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Unlimited notes</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>100 GB files</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>iCloud sync &amp; 1-yr history</li></ul></section>
      <section class="dn-plan"><h3 class="dn-plan-name">Team</h3><p class="dn-plan-for">Teams of 3 or more</p><p class="dn-plan-price">$30 <small>/ seat / mo</small></p><p class="dn-plan-billing">$360/seat billed yearly</p><button class="dn-button is-lg" type="button">Start 14-day trial</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Everything in Personal</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>Shared folders &amp; admin</li></ul></section>
    </div>
    <section class="dn-pricing-section">
      <h3>Compare plans</h3>
      <div class="dn-compare-wrap"><table class="dn-table dn-compare">
        <colgroup><col><col><col><col></colgroup>
        <thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Personal</th><th scope="col">Team</th></tr></thead>
        <tbody>
          <tr class="dn-compare-group"><th colspan="4" scope="colgroup">Notes</th></tr>
          <tr><th scope="row">Notes</th><td>500</td><td>Unlimited</td><td>Unlimited</td></tr>
          <tr><th scope="row">Files per seat</th><td>1 GB</td><td>100 GB</td><td>100 GB</td></tr>
          <tr class="dn-compare-group"><th colspan="4" scope="colgroup">Sync &amp; Team</th></tr>
          <tr><th scope="row">Multi-device sync</th><td class="is-none" aria-label="Not included">—</td><td><svg class="dn-icon" role="img" aria-label="Included"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="Included"><use href="#dn-check"/></svg></td></tr>
          <tr><th scope="row">Shared folders</th><td class="is-none" aria-label="Not included">—</td><td class="is-none" aria-label="Not included">—</td><td><svg class="dn-icon" role="img" aria-label="Included"><use href="#dn-check"/></svg></td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="dn-pricing-section">
      <h3>FAQ</h3>
      <div class="dn-faq">
        <details open><summary>Can I get a refund?<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary><p>Yes—full refunds within 14 days under Settings › Billing.</p></details>
        <details><summary>Can I cancel anytime?<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary><p>Yes. Access continues through the current period and no notes are deleted.</p></details>
      </div>
    </section>
  </main>
</div>
```

### Narrow Viewports & Mobile Web

Below `breakpoint-md`, plans stack with the recommended card first and the billing toggle pinned above; for 3 plans the comparison table narrows and wraps cells (40% first column), or swaps to a 2-plan selector when 4+ plans exist.

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="Primary"><a href="#">Docs</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="Menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-pricing">
    <div class="dn-pricing-head"><div><h2>Pricing</h2><p>Free for individuals, per-seat for teams.</p></div><div class="dn-pricing-period"><div class="dn-segmented" role="group" aria-label="Billing cycle"><button type="button" aria-pressed="false">Monthly</button><button type="button" aria-pressed="true">Yearly</button></div>Save $48/yr</div></div>
    <div class="dn-plans">
      <section class="dn-plan is-recommended"><h3 class="dn-plan-name">Personal<span class="dn-tag">Most popular</span></h3><p class="dn-plan-for">One person, all devices</p><p class="dn-plan-price">$18 <small>/ mo</small></p><p class="dn-plan-billing">$216 billed yearly</p><button class="dn-button is-primary is-lg" type="button">Start 14-day trial</button></section>
      <section class="dn-plan"><h3 class="dn-plan-name">Free</h3><p class="dn-plan-for">One person, one device</p><p class="dn-plan-price">$0</p><button class="dn-button is-lg" type="button">Start free</button></section>
    </div>
  </main>
</div></div></div></div>
```

## States

| Case | Behavior |
| --- | --- |
| Signed-in / region | Disable current plan ("Current plan") and label others Upgrade/Downgrade; show local currency + tax note with switcher |
| Promo / price change | Show real regular + promo prices with end date; announce price changes via top [Banner](../../../deernova-style/references/components/banner.md) with effective date |

## Don'ts

- Recommending multiple plans, scaling/shadowing/tinting the recommended card, or adding per-plan icons and hype taglines.
- Bare prices missing units or annual totals; fake strikethrough prices or undated promos.
- Vague bullets ("More features", "Priority support") or hiding free-plan limits in table footnotes.

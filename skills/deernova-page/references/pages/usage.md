# Usage

AI consumption and cost: tokens, chats, tasks, quota headroom, daily activity, and per-agent spend for admins and billing owners.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Title "Usage", date range (This month, Last month, 90 days), "Export" | Yes |
| Quota | Progress bar with used, limit, reset date, and projected exhaustion date if pacing over | When capped |
| Key Metrics | Four KPIs: tokens, chats, tasks, cost, with prior-period delta ([Dashboard](dashboard.md) layout) | Yes |
| Daily Activity | 26-week ink-only heatmap showing active weeks and quiet days | Yes |
| By Agent | [Table](../../../deernova-style/references/components/table.md) sorted by cost: agent, chats, tasks, tokens, cost, share bar | Yes |
| By Model | Per-model tokens and cost beside heatmap on wide screens (omit if single model) | Multiple models |

- **Answer quota risk first.** Keep quota at top ("62% used, resets Dec 1"); if pacing over, state projected run-out date and overage behavior.
- **Format readable units.** Write "62.4M tokens", never `62,400,000`; align cents with `tabular-nums`.
- **Use 5 monochrome ink steps for the heatmap** (never green/rainbow): weeks as columns, Mon–Sun rows (label Mon/Wed/Fri), months on top, "Less–More" legend, [tooltip](../../../deernova-style/references/components/tooltip.md) on hover/focus.
- **Show cost share as a short ink bar** next to the percentage, and **name the baseline** ("+18% vs last month").

## Web

Layout CSS and HTML for desktop and mobile browsers; responsive rules follow below.

```css
.dn-usage { display: grid; gap: var(--space-8); max-width: var(--wide-max); margin-inline: auto; }
.dn-usage-section { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-3); min-width: 0; }
.dn-usage-section > h3 { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-3); margin: 0; font: var(--type-headline); }
.dn-quota { display: grid; gap: var(--space-2); max-width: var(--form-max); }
.dn-quota-text { margin: 0; color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-quota-text strong { color: var(--ink); font-weight: var(--weight-semibold); }
.dn-heatmap { display: flex; gap: var(--space-2); min-width: 0; max-width: 100%; color: var(--ink-tertiary); font: var(--type-caption); }
.dn-heatmap-days { display: grid; flex: none; grid-template-rows: repeat(7, 11px); row-gap: 3px; padding-top: calc(var(--type-caption-line) + var(--space-1)); line-height: 11px; }
/* Right-aligned scroll starts on recent weeks; swipe left for older weeks */
.dn-heatmap-scroll { display: flex; flex-direction: row-reverse; min-width: 0; overflow-x: auto; overscroll-behavior-x: contain; }
.dn-heatmap-body { display: grid; flex: none; gap: var(--space-1); margin-right: auto; }
.dn-heatmap-months { display: grid; grid-auto-columns: 11px; grid-auto-flow: column; column-gap: 3px; height: var(--type-caption-line); white-space: nowrap; }
.dn-heatmap-grid { display: grid; grid-template-rows: repeat(7, 11px); grid-auto-columns: 11px; grid-auto-flow: column; gap: 3px; }
:is(.dn-heatmap-grid, .dn-heatmap-legend) > i { display: block; width: 11px; height: 11px; border-radius: 2px; background: color-mix(in srgb, var(--ink) 7%, transparent); }
:is(.dn-heatmap-grid, .dn-heatmap-legend) > i.is-1 { background: color-mix(in srgb, var(--ink) 22%, transparent); }
:is(.dn-heatmap-grid, .dn-heatmap-legend) > i.is-2 { background: color-mix(in srgb, var(--ink) 45%, transparent); }
:is(.dn-heatmap-grid, .dn-heatmap-legend) > i.is-3 { background: color-mix(in srgb, var(--ink) 70%, transparent); }
:is(.dn-heatmap-grid, .dn-heatmap-legend) > i.is-4 { background: var(--ink); }
.dn-heatmap-legend { display: inline-flex; align-items: center; gap: 3px; color: var(--ink-tertiary); font: var(--type-caption); }
.dn-heatmap-legend > :first-child { margin-right: var(--space-1); }
.dn-heatmap-legend > :last-child { margin-left: var(--space-1); }
/* Pair By Model beside heatmap on wide viewports */
.dn-usage-pair { display: grid; grid-template-columns: max-content minmax(0, 1fr); align-items: start; gap: var(--space-8) var(--space-12); }
.dn-share { display: flex; align-items: center; gap: var(--space-2); }
.dn-share-track { width: 80px; height: var(--progress-height); overflow: hidden; border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-share-track > i { display: block; height: 100%; border-radius: inherit; background: var(--ink); }
@media (max-width: 959.98px) {
  .dn-usage-pair { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 760px) {
  .dn-usage .dn-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6) var(--space-4); }
  .dn-usage .dn-kpi { padding: 0; border-left: 0; }
  /* Compact mobile list: title + cost on row 1, labeled counts + share bar on row 2 */
  .dn-usage-table, .dn-usage-table tbody { display: block; }
  .dn-usage-table thead, .dn-usage-table td:not(.is-primary, .is-cost, .is-share, [data-label]) { display: none; }
  .dn-usage-table tbody tr { display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-usage-table tbody td { height: auto; padding: 0; border: 0; }
  .dn-usage-table td.is-primary { grid-column: 1 / 4; grid-row: 1; }
  .dn-usage-table td.is-cost { grid-column: 4; grid-row: 1; color: var(--ink); }
  .dn-usage-table td[data-label] { grid-row: 2; color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
  .dn-usage-table td[data-label]::before { content: attr(data-label) " "; }
  .dn-usage-table td.is-share { grid-column: 4; grid-row: 2; justify-self: end; color: var(--ink-tertiary); font: var(--type-footnote); }
}
```

Quota, four KPIs, paired heatmap + By Model, and By Agent table:

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Usage</span></h2><div class="dn-toolbar-actions"><div class="dn-segmented" role="group" aria-label="Date range"><button type="button" aria-pressed="true">This month</button><button type="button" aria-pressed="false">Last month</button><button type="button" aria-pressed="false">90 days</button></div><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg>Export</button></div></header>
  <div class="dn-app-content"><div class="dn-usage">
    <div class="dn-quota">
      <p class="dn-quota-text">Used <strong>62.4M</strong> of 100M tokens, resets Dec 1. At current pace, runs out ~Nov 27; pay-as-you-go after.</p>
      <div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly quota"><div class="dn-progress-bar" style="width: 62%"></div></div><span class="dn-progress-label">62%</span></div>
    </div>
    <dl class="dn-kpis">
      <div class="dn-kpi"><dt>Tokens</dt><dd class="dn-kpi-value">62.4M</dd><dd class="dn-kpi-delta">+18% vs last month</dd></div>
      <div class="dn-kpi"><dt>Chats</dt><dd class="dn-kpi-value">1,610</dd><dd class="dn-kpi-delta">+6% vs last month</dd></div>
      <div class="dn-kpi"><dt>Tasks</dt><dd class="dn-kpi-value">342</dd><dd class="dn-kpi-delta">+41% vs last month</dd></div>
      <div class="dn-kpi"><dt>Cost</dt><dd class="dn-kpi-value">$179.80</dd><dd class="dn-kpi-delta">+22% vs last month</dd></div>
    </dl>
    <div class="dn-usage-pair">
      <section class="dn-usage-section">
        <h3>Daily chats<span class="dn-heatmap-legend" aria-hidden="true"><span>Less</span><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-3"></i><i class="is-4"></i><span>More</span></span></h3>
        <div class="dn-heatmap" role="img" aria-label="Daily chats over the past 26 weeks">
          <div class="dn-heatmap-days" aria-hidden="true"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span></div>
          <div class="dn-heatmap-scroll"><div class="dn-heatmap-body">
            <div class="dn-heatmap-months" aria-hidden="true"><span style="grid-column: span 1"></span><span style="grid-column: span 5">Jun</span><span style="grid-column: span 4">Jul</span><span style="grid-column: span 5">Aug</span><span style="grid-column: span 4">Sep</span><span style="grid-column: span 4">Oct</span><span style="grid-column: span 3">Nov</span></div>
            <div class="dn-heatmap-grid"><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i></i><i></i><i class="is-1"></i><i></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i class="is-2"></i><i></i><i></i><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i></i><i class="is-1"></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i></i><i></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-3"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-3"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i></i><i class="is-2"></i><i class="is-1"></i><i class="is-3"></i><i class="is-3"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-4"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i></div>
          </div></div>
        </div>
      </section>
      <section class="dn-usage-section">
        <h3>By model</h3>
        <div class="dn-table-wrap"><table class="dn-table dn-usage-table">
          <thead><tr><th scope="col">Model</th><th class="is-number" scope="col">Tokens</th><th class="is-number" scope="col" aria-sort="descending">Cost</th></tr></thead>
          <tbody>
            <tr><td class="is-primary">deepseek-chat</td><td class="is-number" data-label="Tokens">39.0M</td><td class="is-number is-cost">$85.70</td></tr>
            <tr><td class="is-primary">deepseek-reasoner</td><td class="is-number" data-label="Tokens">16.4M</td><td class="is-number is-cost">$76.70</td></tr>
          </tbody>
        </table></div>
      </section>
    </div>
    <section class="dn-usage-section">
      <h3>By agent</h3>
      <div class="dn-table-wrap"><table class="dn-table dn-usage-table">
        <thead><tr><th scope="col">Agent</th><th class="is-number" scope="col">Chats</th><th class="is-number" scope="col">Tasks</th><th class="is-number" scope="col">Tokens</th><th class="is-number" scope="col" aria-sort="descending">Cost</th><th scope="col">Share</th></tr></thead>
        <tbody>
          <tr><td class="is-primary">Code Review</td><td class="is-number" data-label="Chats">312</td><td class="is-number" data-label="Tasks">208</td><td class="is-number">31.2M</td><td class="is-number is-cost">$89.90</td><td class="is-share"><span class="dn-share"><span class="dn-share-track"><i style="width: 50%"></i></span>50%</span></td></tr>
          <tr><td class="is-primary">Support Drafts</td><td class="is-number" data-label="Chats">1,208</td><td class="is-number" data-label="Tasks">0</td><td class="is-number">20.5M</td><td class="is-number is-cost">$55.70</td><td class="is-share"><span class="dn-share"><span class="dn-share-track"><i style="width: 31%"></i></span>31%</span></td></tr>
        </tbody>
      </table></div>
    </section>
  </div></div>
</div></div>
```

### Narrow & Mobile Web

- Below 960px: By Model stacks under heatmap; KPIs wrap 2-up without vertical dividers; heatmap anchors on recent weeks (swipe left for history); tables become rows (name + cost, counts + share bar; tokens omitted in By Agent).

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- Sidebar item alongside Agents and Tasks; segmented range picker in toolbar; Swift Charts `RectangleMark` monochrome heatmap; `Table` for By Agent (double-click opens agent settings).

```swift
VStack(alignment: .leading, spacing: Deernova.space8) {
    QuotaView(used: usage.tokens, limit: plan.tokenLimit, resetsOn: plan.resetDate)
    KPIRow(usage: usage)
    Chart(days) { RectangleMark(x: .value("Week", $0.date, unit: .weekOfYear), y: .value("Day", $0.weekdayIndex)).foregroundStyle(Color.primary.opacity($0.level.opacity)).cornerRadius(2) }.chartYScale(domain: .automatic(reversed: true))
    Table(usage.byAgent) { /* Agent, Chats, Tasks, Tokens, Cost, Share */ }
}.navigationTitle("Usage").toolbar { Picker("Range", selection: $range) { RangeOptions() }.pickerStyle(.segmented) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Sidebar">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-sidebar-label">All Agents</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg><span class="dn-sidebar-label">Tasks</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">Usage</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Usage</span><div class="dn-segmented" role="group" aria-label="Date range"><button type="button" aria-pressed="true">This month</button><button type="button" aria-pressed="false">Last month</button></div></div>
    <div class="ex-mac-body dn-usage">
      <div class="dn-quota"><p class="dn-quota-text">Used <strong>62.4M</strong> of 100M tokens, resets Dec 1.</p><div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly quota"><div class="dn-progress-bar" style="width: 62%"></div></div><span class="dn-progress-label">62%</span></div></div>
      <dl class="dn-kpis"><div class="dn-kpi"><dt>Tokens</dt><dd class="dn-kpi-value">62.4M</dd></div><div class="dn-kpi"><dt>Chats</dt><dd class="dn-kpi-value">1,610</dd></div><div class="dn-kpi"><dt>Cost</dt><dd class="dn-kpi-value">$179.80</dd></div></dl>
      <section class="dn-usage-section">
        <h3>By agent</h3>
        <table class="dn-table dn-usage-table">
          <thead><tr><th scope="col">Agent</th><th class="is-number" scope="col">Chats</th><th class="is-number" scope="col" aria-sort="descending">Cost</th></tr></thead>
          <tbody><tr><td class="is-primary">Code Review</td><td class="is-number" data-label="Chats">312</td><td class="is-number is-cost">$89.90</td></tr><tr><td class="is-primary">Support Drafts</td><td class="is-number" data-label="Chats">1,208</td><td class="is-number is-cost">$55.70</td></tr></tbody>
        </table>
      </section>
    </div>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac layout with touch sizing.

- Vertical flow: quota, 2x2 KPIs, 15-week `.defaultScrollAnchor(.trailing)` heatmap (long-press cell for count), By Agent list; CSV export in Share.

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space6) {
        QuotaView(used: usage.tokens, limit: plan.tokenLimit, resetsOn: plan.resetDate)
        Grid { GridRow { KPI("Tokens", usage.tokens); KPI("Chats", usage.conversations) }; GridRow { KPI("Tasks", usage.tasks); KPI("Cost", usage.cost) } }
        ScrollView(.horizontal) { ActivityHeatmap(days: days) }.defaultScrollAnchor(.trailing)
        ForEach(usage.byAgent) { AgentUsageRow(row: $0) }
    }.padding(.horizontal, Deernova.pageMargin)
}.navigationTitle("Usage").toolbar { ShareLink(item: usage.csv, preview: SharePreview("Usage")) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="Export"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    <h3 class="ex-ios-large">Usage</h3>
    <div class="dn-quota"><p class="dn-quota-text"><strong>62%</strong> used, resets Dec 1</p><div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly quota"><div class="dn-progress-bar" style="width: 62%"></div></div></div></div>
    <dl class="dn-kpis"><div class="dn-kpi"><dt>Tokens</dt><dd class="dn-kpi-value">62.4M</dd></div><div class="dn-kpi"><dt>Cost</dt><dd class="dn-kpi-value">$179.80</dd></div></dl>
    <section class="dn-usage-section">
      <h3>By agent</h3>
      <table class="dn-table dn-usage-table">
        <thead><tr><th scope="col">Agent</th><th class="is-number" scope="col">Chats</th><th class="is-number" scope="col" aria-sort="descending">Cost</th></tr></thead>
        <tbody><tr><td class="is-primary">Code Review</td><td class="is-number" data-label="Chats">312</td><td class="is-number is-cost">$89.90</td></tr><tr><td class="is-primary">Support Drafts</td><td class="is-number" data-label="Chats">1,208</td><td class="is-number is-cost">$55.70</td></tr></tbody>
      </table>
    </section>
  </div>
</div></div>
```

## States

| State | Behavior |
| --- | --- |
| New account | Heatmap lights recent cells only; never show "Insufficient data" empty state |
| Nearing cap | Note projected run-out date + overage rule below quota bar + "Adjust limit" |
| Quota exhausted | [Banner](../../../deernova-style/references/components/banner.md) above bar ("Quota reached; agents paused until Dec 1") + "Increase limit" |
| Delayed metrics | Note "Last hour still updating" below KPIs; never render `0` as real usage |
| Non-admin | Personal usage only; omit Cost column in By Agent |

## Don'ts

- Show only a lump total without per-agent spend.
- Print raw token counts (`62,400,000`) or scientific notation (`6.24e7`).
- Color the heatmap green or rainbow, or make the five ink steps indistinguishable.
- Use gauges or ring charts for quota, or stay silent until agents stop on cap.

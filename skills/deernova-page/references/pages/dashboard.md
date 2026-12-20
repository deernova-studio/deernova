# Dashboard

Surface key metric trends at a glance and drill into drivers below: business overview, usage stats, project progress. Lead with one question, keep metrics sparse and comparable, and draw charts in monochrome ink rather than walls of colored cards.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Title; time range ([segmented](../../../deernova-style/references/components/segmented.md): 7d, 30d, 90d) and export on right | Yes |
| Key metrics | At most 4 metrics on one row: label, value, period delta; vertical hairlines, no cards | Yes |
| Primary chart | Hero time-series chart with key events annotated directly on the plot | Yes |
| Breakdown | [Table](../../../deernova-style/references/components/table.md) below chart sorted by impact, linking to detail | No |

- **Lead with one question**: Put the primary metric top-left; move secondary metrics to the breakdown table. Always include delta, unit, and timeframe.
- **Monochrome ink charts**: Primary series in `ink`, reference in `ink-tertiary`, grid in `line`; reserve status colors for threshold breaches, never rainbow legends.
- **Label directly on the plot**: Put series names at line ends and events above their dates; use tabular numerals and right-align numeric columns.

## Web

```css
.dn-dash { display: grid; gap: var(--space-8); max-width: var(--wide-max); margin-inline: auto; }
.dn-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: var(--space-5); margin: 0; }
.dn-kpis.is-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.dn-kpis.is-2 > .dn-kpi:nth-child(odd) { padding-left: 0; border-left: 0; }
.dn-kpi { display: grid; gap: var(--space-1); padding: 0 var(--space-6); border-left: var(--stroke-line) solid var(--line); }
.dn-kpi:first-child { padding-left: 0; border-left: 0; }
.dn-kpi dt { color: var(--ink-secondary); font: var(--type-callout); }
.dn-kpi dd { margin: 0; }
.dn-kpi-value { color: var(--ink); font: var(--weight-semibold) var(--type-title-size)/1.2 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-kpi-delta { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-chart { display: grid; gap: var(--space-3); }
.dn-chart-title { margin: 0; font: var(--type-headline); }
/* Lines live in a stretched SVG; HTML overlays keep caption text crisp at any width */
.dn-chart-plot { position: relative; height: 220px; margin: var(--space-6) 80px var(--space-6) 0; }
.dn-chart-plot > svg { display: block; width: 100%; height: 100%; overflow: visible; }
.dn-chart-plot :is(line, polyline) { fill: none; vector-effect: non-scaling-stroke; }
.dn-chart .is-grid { stroke: var(--line); stroke-width: 1; }
.dn-chart .is-event { stroke: var(--line-control); stroke-width: 1; stroke-dasharray: 2 3; }
.dn-chart .is-main { stroke: var(--ink); stroke-width: 2; }
.dn-chart .is-ref { stroke: var(--ink-tertiary); stroke-width: 1.5; stroke-dasharray: 4 4; }
.dn-chart-note { position: absolute; color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-chart-note.is-label { color: var(--ink); font-weight: var(--weight-medium); }
.dn-chart-note.is-end { left: calc(100% + var(--space-2)); translate: 0 -50%; }
.dn-chart-note.is-y { left: 0; translate: 0 calc(-100% - 2px); }
.dn-chart-note.is-x { top: calc(100% + var(--space-1)); }
.dn-chart-note.is-x:last-child { translate: -100% 0; }
.dn-chart-note.is-event { top: 0; translate: var(--space-1) calc(-100% - 2px); }
.dn-dash-table h3 { margin: 0 0 var(--space-2); font: var(--type-headline); }
@media (max-width: 960px) {
  .dn-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dn-kpi:nth-child(odd) { padding-left: 0; border-left: 0; }
}
@media (max-width: 760px) {
  .dn-dash-table .is-meta { display: none; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>Subscription Overview</span></h2>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented" role="group" aria-label="Time range"><button type="button" aria-pressed="false">7d</button><button type="button" aria-pressed="true">30d</button><button type="button" aria-pressed="false">90d</button></div>
        <button class="dn-icon-button" type="button" aria-label="Export"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-dash">
        <dl class="dn-kpis">
          <div class="dn-kpi"><dt>Paid Users</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">+13% vs prior 30d</dd></div>
          <div class="dn-kpi"><dt>Annual Share</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">+13 pts vs prior 30d</dd></div>
          <div class="dn-kpi"><dt>MRR</dt><dd class="dn-kpi-value">$186,200</dd><dd class="dn-kpi-delta">+9% vs prior 30d</dd></div>
          <div class="dn-kpi"><dt>Churn</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">−0.4 pts vs prior 30d</dd></div>
        </dl>
        <figure class="dn-chart">
          <figcaption class="dn-chart-title">Annual share rose after the Sep 1 price change</figcaption>
          <div class="dn-chart-plot" role="img" aria-label="Annual share rose from 31% to 44% while monthly share dropped from 69% to 56%">
            <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
              <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
              <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
              <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
              <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
            </svg>
            <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
            <span class="dn-chart-note is-event" style="left: 44.6%">Sep 1 Price change</span>
            <span class="dn-chart-note is-end" style="top: 40%">Monthly 56%</span>
            <span class="dn-chart-note is-end is-label" style="top: 60%">Annual 44%</span>
            <span class="dn-chart-note is-x" style="left: 0">Jul</span><span class="dn-chart-note is-x" style="left: 44.6%">Sep</span><span class="dn-chart-note is-x" style="left: 100%">Nov</span>
          </div>
        </figure>
        <section class="dn-dash-table">
          <h3>By Plan</h3>
          <div class="dn-table-wrap">
            <table class="dn-table">
              <thead><tr><th scope="col">Plan</th><th class="is-number is-meta" scope="col">Paid Users</th><th class="is-number is-meta" scope="col">vs Prior 30d</th><th class="is-number is-meta" scope="col">Annual</th><th class="is-number" scope="col" aria-sort="descending">MRR</th></tr></thead>
              <tbody>
                <tr><td class="is-primary">Team</td><td class="is-number is-meta">3,000</td><td class="is-number is-meta">+18%</td><td class="is-number is-meta">56%</td><td class="is-number">$82,800</td></tr>
                <tr><td class="is-primary">Personal</td><td class="is-number is-meta">9,200</td><td class="is-number is-meta">+11%</td><td class="is-number is-meta">39%</td><td class="is-number">$64,400</td></tr>
                <tr><td class="is-primary">Enterprise</td><td class="is-number is-meta">280</td><td class="is-number is-meta">+12%</td><td class="is-number is-meta">71%</td><td class="is-number">$39,000</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Below `breakpoint-md`: wrap metrics 2-up, reduce x-axis ticks; below `breakpoint-sm`, hide `is-meta` table columns.
- Stretch lines via `preserveAspectRatio="none"` SVG with crisp HTML labels; collapse range picker into a select if crowded.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Segmented range picker in window toolbar; Swift Charts in ink/gray with hover values; wrap metrics 2-up on narrow windows.

```swift
DashboardView()
    .toolbar {
        Picker("Time range", selection: $range) { Text("7d").tag(7); Text("30d").tag(30); Text("90d").tag(90) }.pickerStyle(.segmented)
    }
// Chart { LineMark(...).foregroundStyle(.ink) } with .inkTertiary dashed reference line
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Subscription Overview</span><div class="dn-segmented" role="group" aria-label="Time range"><button type="button" aria-pressed="false">7d</button><button type="button" aria-pressed="true">30d</button><button type="button" aria-pressed="false">90d</button></div></div>
  <div class="ex-mac-pad">
    <dl class="dn-kpis">
      <div class="dn-kpi"><dt>Paid Users</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">+13% vs prior 30d</dd></div>
      <div class="dn-kpi"><dt>Annual Share</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">+13 pts</dd></div>
      <div class="dn-kpi"><dt>MRR</dt><dd class="dn-kpi-value">$186,200</dd><dd class="dn-kpi-delta">+9% vs prior 30d</dd></div>
      <div class="dn-kpi"><dt>Churn</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">−0.4 pts</dd></div>
    </dl>
    <figure class="dn-chart">
      <figcaption class="dn-chart-title">Annual share rose after the Sep 1 price change</figcaption>
      <div class="dn-chart-plot" role="img" aria-label="Annual share rose from 31% to 44% while monthly share dropped from 69% to 56%">
        <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
          <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
          <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
          <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
          <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
        </svg>
        <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
        <span class="dn-chart-note is-event" style="left: 44.6%">Sep 1 Price change</span>
        <span class="dn-chart-note is-end" style="top: 40%">Monthly 56%</span>
        <span class="dn-chart-note is-end is-label" style="top: 60%">Annual 44%</span>
        <span class="dn-chart-note is-x" style="left: 0">Jul</span><span class="dn-chart-note is-x" style="left: 44.6%">Sep</span><span class="dn-chart-note is-x" style="left: 100%">Nov</span>
      </div>
    </figure>
  </div>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Segmented picker under title; 2-up metrics; full-width chart with `chartXSelection` scrub; breakdown table becomes a 2-column list.

```swift
ScrollView {
    Picker("Time range", selection: $range) { … }.pickerStyle(.segmented)
    LazyVGrid(columns: [GridItem(), GridItem()]) { ForEach(kpis) { KPIView(kpi: $0) } }
    Chart { … }.chartXSelection(value: $selectedDay)
}.navigationTitle("Subscription Overview")
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"></div>
      <h3 class="ex-ios-large">Subscription Overview</h3>
      <div class="dn-segmented" role="group" aria-label="Time range"><button type="button" aria-pressed="false">7d</button><button type="button" aria-pressed="true">30d</button><button type="button" aria-pressed="false">90d</button></div>
      <dl class="dn-kpis is-2">
        <div class="dn-kpi"><dt>Paid Users</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">+13%</dd></div>
        <div class="dn-kpi"><dt>Annual Share</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">+13 pts</dd></div>
        <div class="dn-kpi"><dt>MRR</dt><dd class="dn-kpi-value">$186,200</dd><dd class="dn-kpi-delta">+9%</dd></div>
        <div class="dn-kpi"><dt>Churn</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">−0.4 pts</dd></div>
      </dl>
      <figure class="dn-chart">
        <figcaption class="dn-chart-title">Annual share rose after the Sep 1 price change</figcaption>
        <div class="dn-chart-plot" role="img" aria-label="Annual share rose from 31% to 44% while monthly share dropped from 69% to 56%">
        <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
          <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
          <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
          <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
          <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
        </svg>
        <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
        <span class="dn-chart-note is-event" style="left: 44.6%">Sep 1 Price change</span>
        <span class="dn-chart-note is-end" style="top: 40%">Monthly 56%</span>
        <span class="dn-chart-note is-end is-label" style="top: 60%">Annual 44%</span>
        <span class="dn-chart-note is-x" style="left: 0">Jul</span><span class="dn-chart-note is-x" style="left: 44.6%">Sep</span><span class="dn-chart-note is-x" style="left: 100%">Nov</span>
        </div>
      </figure>
    </div>
  </div>
</div>
```

## States

| State | Presentation |
| --- | --- |
| Insufficient data | "—" with "Needs 7 days of data"; empty axes with same note |
| Loading | [Skeletons](../../../deernova-style/references/components/skeleton.md) matching metric and chart bounds |
| Partial delay | `ink-tertiary` dot beside stale metric ("Today's data updates in 2h" on hover) |
| Anomaly | Highlight affected metric in `danger` with cause or "View breakdown" |
| Restricted | "Admin permission required" in that slot; render rest normally |

## Don'ts

- Walls of colored stat cards with icons/trend arrows, or 8+ headline KPIs.
- Bare numbers without baseline comparison, units, or timeframe.
- Pie charts, gauges, 3D charts, or any pie with more than 3 slices.
- Multi-color series + separate legends, or red/green good/bad coloring.
- Filler charts unrelated to the core question, or gradient fills, shadows, and entry animations.

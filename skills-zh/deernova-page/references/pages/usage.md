# 用量

AI 用量与费用：token、对话、任务、额度余量、每日热力图和按智能体拆分，供管理员和付款人查看。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「用量」、时间范围（本月、上月、近 90 天）、「导出」 | 是 |
| 额度 | 进度条：已用、总额度、重置日；按当前速度提前用完时写预计用完日 | 有额度时 |
| 关键数字 | 四个：token、对话、任务、费用，带较上期对比（排法同[数据概览页](dashboard.md)） | 是 |
| 每天的使用 | 过去 26 周热力图，看活跃周次与空档 | 是 |
| 按智能体 | [表格](../../../deernova-style/references/components/table.md)：智能体、对话、任务、token、费用、占比条，按费用降序 | 是 |
| 按模型 | 每个模型的 token 和费用，宽屏放热力图右侧；单模型省略 | 多个模型时 |

- **先回答会不会超。** 额度条置顶；够用写「已用 62%，12月1日重置」，快超写预计用完日与超额策略。
- **用易读单位。** 写「6,240 万 token」，不写 62,400,000；费用精确到分并 `tabular-nums` 对齐。
- **热力图只用五档墨色深浅**（不用绿色）：列为周、行为周一到周日（标一三五），上方标月、右下「少 到 多」图例，悬停/聚焦出 [tooltip](../../../deernova-style/references/components/tooltip.md)。
- **占比用短墨条加百分比**，**对比写清基准**（「较上月 +18%」）。

## 网页

桌面和手机浏览器的布局写法，窄屏规则见本节末尾。

```css
.dn-usage { display: grid; gap: var(--space-8); max-width: var(--wide-max); margin-inline: auto; }
.dn-usage-section { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-3); min-width: 0; }
.dn-usage-section > h3 { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-3); margin: 0; font: var(--type-headline); }
.dn-quota { display: grid; gap: var(--space-2); max-width: var(--form-max); }
.dn-quota-text { margin: 0; color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-quota-text strong { color: var(--ink); font-weight: var(--weight-semibold); }
.dn-heatmap { display: flex; gap: var(--space-2); min-width: 0; max-width: 100%; color: var(--ink-tertiary); font: var(--type-caption); }
.dn-heatmap-days { display: grid; flex: none; grid-template-rows: repeat(7, 11px); row-gap: 3px; padding-top: calc(var(--type-caption-line) + var(--space-1)); line-height: 11px; }
/* 从右往左排：默认看到最近几周，左滑看更早 */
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
/* 宽屏热力图旁并排放按模型 */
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
  /* 窄屏换列表：第一行名字+费用，第二行次数+占比条 */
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

额度、关键数字、并排热力图与按模型、按智能体表格：

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>用量</span></h2><div class="dn-toolbar-actions"><div class="dn-segmented" role="group" aria-label="时间范围"><button type="button" aria-pressed="true">本月</button><button type="button" aria-pressed="false">上月</button><button type="button" aria-pressed="false">近 90 天</button></div><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg>导出</button></div></header>
  <div class="dn-app-content"><div class="dn-usage">
    <div class="dn-quota">
      <p class="dn-quota-text">本月额度已用 <strong>6,240 万</strong>，共 1 亿 token，12月1日重置。按现在的速度，大约 11月27日用完，超出后按量计费。</p>
      <div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="本月额度"><div class="dn-progress-bar" style="width: 62%"></div></div><span class="dn-progress-label">62%</span></div>
    </div>
    <dl class="dn-kpis">
      <div class="dn-kpi"><dt>Token</dt><dd class="dn-kpi-value">6,240 万</dd><dd class="dn-kpi-delta">较上月同期 +18%</dd></div>
      <div class="dn-kpi"><dt>对话</dt><dd class="dn-kpi-value">1,610</dd><dd class="dn-kpi-delta">较上月同期 +6%</dd></div>
      <div class="dn-kpi"><dt>任务</dt><dd class="dn-kpi-value">342</dd><dd class="dn-kpi-delta">较上月同期 +41%</dd></div>
      <div class="dn-kpi"><dt>费用</dt><dd class="dn-kpi-value">¥1,284.60</dd><dd class="dn-kpi-delta">较上月同期 +22%</dd></div>
    </dl>
    <div class="dn-usage-pair">
      <section class="dn-usage-section">
        <h3>每天的对话<span class="dn-heatmap-legend" aria-hidden="true"><span>少</span><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-3"></i><i class="is-4"></i><span>多</span></span></h3>
        <div class="dn-heatmap" role="img" aria-label="过去 26 周每天的对话次数">
          <div class="dn-heatmap-days" aria-hidden="true"><span>一</span><span></span><span>三</span><span></span><span>五</span><span></span><span></span></div>
          <div class="dn-heatmap-scroll"><div class="dn-heatmap-body">
            <div class="dn-heatmap-months" aria-hidden="true"><span style="grid-column: span 1"></span><span style="grid-column: span 5">6月</span><span style="grid-column: span 4">7月</span><span style="grid-column: span 5">8月</span><span style="grid-column: span 4">9月</span><span style="grid-column: span 4">10月</span><span style="grid-column: span 3">11月</span></div>
            <div class="dn-heatmap-grid"><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i></i><i></i><i class="is-1"></i><i></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-1"></i><i></i><i class="is-2"></i><i></i><i></i><i></i><i></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i></i><i class="is-1"></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i></i><i></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-1"></i><i class="is-3"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i></i><i class="is-1"></i><i class="is-3"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i class="is-1"></i><i class="is-1"></i><i class="is-2"></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="is-1"></i><i class="is-2"></i><i class="is-1"></i><i></i><i></i><i class="is-2"></i><i class="is-1"></i><i class="is-3"></i><i class="is-3"></i><i class="is-2"></i><i class="is-1"></i><i></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-1"></i><i class="is-2"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-4"></i><i class="is-3"></i><i class="is-2"></i><i class="is-2"></i><i class="is-3"></i><i class="is-2"></i></div>
          </div></div>
        </div>
      </section>
      <section class="dn-usage-section">
        <h3>按模型</h3>
        <div class="dn-table-wrap"><table class="dn-table dn-usage-table">
          <thead><tr><th scope="col">模型</th><th class="is-number" scope="col">Token</th><th class="is-number" scope="col" aria-sort="descending">费用</th></tr></thead>
          <tbody>
            <tr><td class="is-primary">deepseek-chat</td><td class="is-number" data-label="Token">3,900 万</td><td class="is-number is-cost">¥612.40</td></tr>
            <tr><td class="is-primary">deepseek-reasoner</td><td class="is-number" data-label="Token">1,640 万</td><td class="is-number is-cost">¥548.20</td></tr>
          </tbody>
        </table></div>
      </section>
    </div>
    <section class="dn-usage-section">
      <h3>按智能体</h3>
      <div class="dn-table-wrap"><table class="dn-table dn-usage-table">
        <thead><tr><th scope="col">智能体</th><th class="is-number" scope="col">对话</th><th class="is-number" scope="col">任务</th><th class="is-number" scope="col">Token</th><th class="is-number" scope="col" aria-sort="descending">费用</th><th scope="col">占比</th></tr></thead>
        <tbody>
          <tr><td class="is-primary">代码审查</td><td class="is-number" data-label="对话">312</td><td class="is-number" data-label="任务">208</td><td class="is-number">3,120 万</td><td class="is-number is-cost">¥642.30</td><td class="is-share"><span class="dn-share"><span class="dn-share-track"><i style="width: 50%"></i></span>50%</span></td></tr>
          <tr><td class="is-primary">客服回复</td><td class="is-number" data-label="对话">1,208</td><td class="is-number" data-label="任务">0</td><td class="is-number">2,050 万</td><td class="is-number is-cost">¥398.20</td><td class="is-share"><span class="dn-share"><span class="dn-share-track"><i style="width: 31%"></i></span>31%</span></td></tr>
        </tbody>
      </table></div>
    </section>
  </div></div>
</div></div>
```

### 窄屏和手机浏览器

- 窄于 960 时按模型落到热力图下方；关键数字两个一行去竖线；热力图默认停在最近几周（左滑看更早）；表格换列表（名字+费用、次数+占比条，按智能体省略 token 列）。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 侧边栏与智能体、任务并列；工具栏切时间范围；Swift Charts `RectangleMark` 单色热力图；`Table` 双击打开智能体配置。

```swift
VStack(alignment: .leading, spacing: Deernova.space8) {
    QuotaView(used: usage.tokens, limit: plan.tokenLimit, resetsOn: plan.resetDate)
    KPIRow(usage: usage)
    Chart(days) { RectangleMark(x: .value("周", $0.date, unit: .weekOfYear), y: .value("星期", $0.weekdayIndex)).foregroundStyle(Color.primary.opacity($0.level.opacity)).cornerRadius(2) }.chartYScale(domain: .automatic(reversed: true))
    Table(usage.byAgent) { /* 智能体、对话、任务、Token、费用、占比 */ }
}.navigationTitle("用量").toolbar { Picker("时间范围", selection: $range) { RangeOptions() }.pickerStyle(.segmented) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="侧边栏">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-sidebar-label">全部智能体</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg><span class="dn-sidebar-label">任务</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">用量</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">用量</span><div class="dn-segmented" role="group" aria-label="时间范围"><button type="button" aria-pressed="true">本月</button><button type="button" aria-pressed="false">上月</button></div></div>
    <div class="ex-mac-body dn-usage">
      <div class="dn-quota"><p class="dn-quota-text">已用 <strong>6,240 万</strong>，共 1 亿 token，12月1日重置。</p><div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="本月额度"><div class="dn-progress-bar" style="width: 62%"></div></div><span class="dn-progress-label">62%</span></div></div>
      <dl class="dn-kpis"><div class="dn-kpi"><dt>Token</dt><dd class="dn-kpi-value">6,240 万</dd></div><div class="dn-kpi"><dt>对话</dt><dd class="dn-kpi-value">1,610</dd></div><div class="dn-kpi"><dt>费用</dt><dd class="dn-kpi-value">¥1,284.60</dd></div></dl>
      <section class="dn-usage-section">
        <h3>按智能体</h3>
        <table class="dn-table dn-usage-table">
          <thead><tr><th scope="col">智能体</th><th class="is-number" scope="col">对话</th><th class="is-number" scope="col" aria-sort="descending">费用</th></tr></thead>
          <tbody><tr><td class="is-primary">代码审查</td><td class="is-number" data-label="对话">312</td><td class="is-number is-cost">¥642.30</td></tr><tr><td class="is-primary">客服回复</td><td class="is-number" data-label="对话">1,208</td><td class="is-number is-cost">¥398.20</td></tr></tbody>
        </table>
      </section>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 竖排额度、两两一行的关键数字、15 周 `.defaultScrollAnchor(.trailing)` 热力图（长按看数字）、按智能体列表；右上角分享导出 CSV。

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space6) {
        QuotaView(used: usage.tokens, limit: plan.tokenLimit, resetsOn: plan.resetDate)
        Grid { GridRow { KPI("Token", usage.tokens); KPI("对话", usage.conversations) }; GridRow { KPI("任务", usage.tasks); KPI("费用", usage.cost) } }
        ScrollView(.horizontal) { ActivityHeatmap(days: days) }.defaultScrollAnchor(.trailing)
        ForEach(usage.byAgent) { AgentUsageRow(row: $0) }
    }.padding(.horizontal, Deernova.pageMargin)
}.navigationTitle("用量").toolbar { ShareLink(item: usage.csv, preview: SharePreview("用量")) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="导出"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    <h3 class="ex-ios-large">用量</h3>
    <div class="dn-quota"><p class="dn-quota-text">已用 <strong>62%</strong>，12月1日重置</p><div class="dn-progress"><div class="dn-progress-track" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="本月额度"><div class="dn-progress-bar" style="width: 62%"></div></div></div></div>
    <dl class="dn-kpis"><div class="dn-kpi"><dt>Token</dt><dd class="dn-kpi-value">6,240 万</dd></div><div class="dn-kpi"><dt>费用</dt><dd class="dn-kpi-value">¥1,284.60</dd></div></dl>
    <section class="dn-usage-section">
      <h3>按智能体</h3>
      <table class="dn-table dn-usage-table">
        <thead><tr><th scope="col">智能体</th><th class="is-number" scope="col">对话</th><th class="is-number" scope="col" aria-sort="descending">费用</th></tr></thead>
        <tbody><tr><td class="is-primary">代码审查</td><td class="is-number" data-label="对话">312</td><td class="is-number is-cost">¥642.30</td></tr><tr><td class="is-primary">客服回复</td><td class="is-number" data-label="对话">1,208</td><td class="is-number is-cost">¥398.20</td></tr></tbody>
      </table>
    </section>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 刚开始用 | 热力图仅最近几格有色，其余浅灰，不放空状态 |
| 快用完 | 额度条下写预计用完日与超额规则加「调整额度」 |
| 已用完 | 额度条上加[横幅](../../../deernova-style/references/components/banner.md)提示暂停到重置日并给「提高额度」 |
| 数据延迟 | 关键数字下写「最近 1 小时的用量还在统计」，不显示 0 |
| 非管理员 | 只看本人用量；按智能体表去掉费用列 |

## 不要

- 只给总数，看不出钱花在哪个智能体上。
- token 写成 62,400,000 或 `6.24e7`。
- 热力图用绿/彩虹色或五档色阶对比太弱。
- 用仪表盘或环形图代替进度条加一句话，或快用完时不提醒直到停机。

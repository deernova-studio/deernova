# 数据概览页

看清关键数字变化并下钻原因：经营概览、使用统计、项目进度。先回答一个问题，数字精简、对比明确、图表仅用墨色，不做成一墙彩色卡片。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 页面名；右侧时间范围（[分段控件](../../../deernova-style/references/components/segmented.md)：7 天、30 天、90 天）和导出 | 是 |
| 关键数字 | 一行最多四个：名称、数值、环比；竖线分隔，不套卡片 | 是 |
| 主图 | 一张大图回答核心问题，事件直接标在图上 | 是 |
| 明细 | 主图下按影响排序的[表格](../../../deernova-style/references/components/table.md)，可点进详情 | 否 |

- **先定问题**：核心数放左上，多余指标进明细表或另页；每个数配对比、单位与时间范围。
- **图表只用墨色**：主线 `ink`、参照线 `ink-tertiary`、网格 `line`；状态色仅标异常，不按系列配色。
- **直接标注**：线名标在线末，事件标在对应日期上方；全用等宽数字，数字列右对齐。

## 网页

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
/* 线画在拉伸的 SVG 里，文字是盖在上面的 HTML：图多宽，字都是 caption 大小 */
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
      <h2 class="dn-toolbar-title"><span>订阅概览</span></h2>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented" role="group" aria-label="时间范围"><button type="button" aria-pressed="false">7 天</button><button type="button" aria-pressed="true">30 天</button><button type="button" aria-pressed="false">90 天</button></div>
        <button class="dn-icon-button" type="button" aria-label="导出"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-dash">
        <dl class="dn-kpis">
          <div class="dn-kpi"><dt>付费用户</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">较上 30 天 +13%</dd></div>
          <div class="dn-kpi"><dt>年付占比</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">较上 30 天 +13 个百分点</dd></div>
          <div class="dn-kpi"><dt>月收入</dt><dd class="dn-kpi-value">¥186,200</dd><dd class="dn-kpi-delta">较上 30 天 +9%</dd></div>
          <div class="dn-kpi"><dt>退订率</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">较上 30 天 −0.4 个百分点</dd></div>
        </dl>
        <figure class="dn-chart">
          <figcaption class="dn-chart-title">年付占比在 9 月调价后上升</figcaption>
          <div class="dn-chart-plot" role="img" aria-label="年付占比从 31% 升到 44%，月付占比从 69% 降到 56%">
            <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
              <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
              <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
              <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
              <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
            </svg>
            <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
            <span class="dn-chart-note is-event" style="left: 44.6%">9月1日 调价</span>
            <span class="dn-chart-note is-end" style="top: 40%">月付 56%</span>
            <span class="dn-chart-note is-end is-label" style="top: 60%">年付 44%</span>
            <span class="dn-chart-note is-x" style="left: 0">7月</span><span class="dn-chart-note is-x" style="left: 44.6%">9月</span><span class="dn-chart-note is-x" style="left: 100%">11月</span>
          </div>
        </figure>
        <section class="dn-dash-table">
          <h3>按方案</h3>
          <div class="dn-table-wrap">
            <table class="dn-table">
              <thead><tr><th scope="col">方案</th><th class="is-number is-meta" scope="col">付费用户</th><th class="is-number is-meta" scope="col">较上 30 天</th><th class="is-number is-meta" scope="col">年付占比</th><th class="is-number" scope="col" aria-sort="descending">月收入</th></tr></thead>
              <tbody>
                <tr><td class="is-primary">团队版</td><td class="is-number is-meta">3,000</td><td class="is-number is-meta">+18%</td><td class="is-number is-meta">56%</td><td class="is-number">¥82,800</td></tr>
                <tr><td class="is-primary">个人版</td><td class="is-number is-meta">9,200</td><td class="is-number is-meta">+11%</td><td class="is-number is-meta">39%</td><td class="is-number">¥64,400</td></tr>
                <tr><td class="is-primary">大客户</td><td class="is-number is-meta">280</td><td class="is-number is-meta">+12%</td><td class="is-number is-meta">71%</td><td class="is-number">¥39,000</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 关键数字两两换行、减少横轴刻度；窄于 `breakpoint-sm` 明细表隐藏 `is-meta` 列；`preserveAspectRatio="none"` SVG 仅画线、HTML 叠字保字号；顶栏放不下收进下拉。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 工具栏分段控件切时间范围；Swift Charts 用墨色灰阶并悬停显数；变窄改两行两列不缩字。

```swift
DashboardView()
    .toolbar {
        Picker("时间范围", selection: $range) { Text("7 天").tag(7); Text("30 天").tag(30); Text("90 天").tag(90) }.pickerStyle(.segmented)
    }
// Chart { LineMark(...).foregroundStyle(.ink) }，参照线用 .inkTertiary 与虚线
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">订阅概览</span><div class="dn-segmented" role="group" aria-label="时间范围"><button type="button" aria-pressed="false">7 天</button><button type="button" aria-pressed="true">30 天</button><button type="button" aria-pressed="false">90 天</button></div></div>
  <div class="ex-mac-pad">
    <dl class="dn-kpis">
      <div class="dn-kpi"><dt>付费用户</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">较上 30 天 +13%</dd></div>
      <div class="dn-kpi"><dt>年付占比</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">+13 个百分点</dd></div>
      <div class="dn-kpi"><dt>月收入</dt><dd class="dn-kpi-value">¥186,200</dd><dd class="dn-kpi-delta">较上 30 天 +9%</dd></div>
      <div class="dn-kpi"><dt>退订率</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">−0.4 个百分点</dd></div>
    </dl>
    <figure class="dn-chart">
      <figcaption class="dn-chart-title">年付占比在 9 月调价后上升</figcaption>
      <div class="dn-chart-plot" role="img" aria-label="年付占比从 31% 升到 44%，月付占比从 69% 降到 56%">
        <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
          <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
          <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
          <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
          <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
        </svg>
        <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
        <span class="dn-chart-note is-event" style="left: 44.6%">9月1日 调价</span>
        <span class="dn-chart-note is-end" style="top: 40%">月付 56%</span>
        <span class="dn-chart-note is-end is-label" style="top: 60%">年付 44%</span>
        <span class="dn-chart-note is-x" style="left: 0">7月</span><span class="dn-chart-note is-x" style="left: 44.6%">9月</span><span class="dn-chart-note is-x" style="left: 100%">11月</span>
      </div>
    </figure>
  </div>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 导航栏下放时间范围分段控件；关键数字两两一行；主图占满宽横向拖动查数，明细表改两列列表。

```swift
ScrollView {
    Picker("时间范围", selection: $range) { … }.pickerStyle(.segmented)
    LazyVGrid(columns: [GridItem(), GridItem()]) { ForEach(kpis) { KPIView(kpi: $0) } }
    Chart { … }.chartXSelection(value: $selectedDay)
}.navigationTitle("订阅概览")
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"></div>
      <h3 class="ex-ios-large">订阅概览</h3>
      <div class="dn-segmented" role="group" aria-label="时间范围"><button type="button" aria-pressed="false">7 天</button><button type="button" aria-pressed="true">30 天</button><button type="button" aria-pressed="false">90 天</button></div>
      <dl class="dn-kpis is-2">
        <div class="dn-kpi"><dt>付费用户</dt><dd class="dn-kpi-value">12,480</dd><dd class="dn-kpi-delta">+13%</dd></div>
        <div class="dn-kpi"><dt>年付占比</dt><dd class="dn-kpi-value">44%</dd><dd class="dn-kpi-delta">+13 个百分点</dd></div>
        <div class="dn-kpi"><dt>月收入</dt><dd class="dn-kpi-value">¥186,200</dd><dd class="dn-kpi-delta">+9%</dd></div>
        <div class="dn-kpi"><dt>退订率</dt><dd class="dn-kpi-value">2.1%</dd><dd class="dn-kpi-delta">−0.4 个百分点</dd></div>
      </dl>
      <figure class="dn-chart">
        <figcaption class="dn-chart-title">年付占比在 9 月调价后上升</figcaption>
        <div class="dn-chart-plot" role="img" aria-label="年付占比从 31% 升到 44%，月付占比从 69% 降到 56%">
        <svg viewBox="0 0 560 160" preserveAspectRatio="none" aria-hidden="true">
          <line class="is-grid" x1="0" y1="0" x2="560" y2="0"/><line class="is-grid" x1="0" y1="80" x2="560" y2="80"/><line class="is-grid" x1="0" y1="160" x2="560" y2="160"/>
          <line class="is-event" x1="250" y1="0" x2="250" y2="160"/>
          <polyline class="is-ref" points="0,29 60,27 120,29 180,29 250,29 310,40 370,48 430,56 490,61 560,64"/>
          <polyline class="is-main" points="0,131 60,133 120,131 180,131 250,131 310,120 370,109 430,101 490,98 560,96"/>
        </svg>
        <span class="dn-chart-note is-y" style="top: 0">80%</span><span class="dn-chart-note is-y" style="top: 50%">50%</span><span class="dn-chart-note is-y" style="top: 100%">20%</span>
        <span class="dn-chart-note is-event" style="left: 44.6%">9月1日 调价</span>
        <span class="dn-chart-note is-end" style="top: 40%">月付 56%</span>
        <span class="dn-chart-note is-end is-label" style="top: 60%">年付 44%</span>
        <span class="dn-chart-note is-x" style="left: 0">7月</span><span class="dn-chart-note is-x" style="left: 44.6%">9月</span><span class="dn-chart-note is-x" style="left: 100%">11月</span>
        </div>
      </figure>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 数据不足 | 写「—」加「需要 7 天的数据」，主图画空坐标轴加同一句话 |
| 加载中 | 数字与主图对应[骨架](../../../deernova-style/references/components/skeleton.md) |
| 部分延迟 | 旁放 `ink-tertiary` 圆点，悬停「今天的数据 2 小时后更新」 |
| 出现异常 | 仅异常数用 `danger` 加原因或「查看明细」 |
| 无权限 | 该格写「需要管理员权限」，其余正常 |

## 不要

- 一墙带图标箭头的彩色统计卡或 8 个以上关键数字。
- 孤立数字不写对比基准、单位与时间范围。
- 饼图、仪表盘、3D 图，或超三类的饼图。
- 多色系列配图例，或红绿分好坏。
- 放无关图表，或加渐变填充、阴影与动画入场。

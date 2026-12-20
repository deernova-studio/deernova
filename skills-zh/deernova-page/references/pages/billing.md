# 账单与订阅

已付费用户查看当前方案、下次扣款、付款方式、发票或取消订阅。未购买用户看[定价](pricing.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 扣款失败 | 顶部 `danger` [横幅](../../../deernova-style/references/components/banner.md)：失败日期、原因、宽限截止日与「更新付款方式」 | 失败时 |
| 当前方案 | 方案名、周期、下次扣款（「2027年1月1日扣款 ¥3,600」）与「更换方案」 | 是 |
| 用量 | 席位、存储等配额的进度条与「已用 / 总量」 | 有额度时 |
| 付款方式 | 支付宝、微信或银行卡一行说明加「更换」 | 是 |
| 账单记录 | [表格](../../../deernova-style/references/components/table.md)：日期、说明、金额、状态、发票下载 | 是 |
| 发票信息 | 抬头、税号、收票邮箱 | 需要开票时 |
| 取消订阅 | 页面末组：后果说明加「取消订阅」 | 是 |

- **先写含税实付金额。** 首屏一眼给出下次扣款日期和金额，年付先写总额再写折合每月（不写「¥300/月起」）。
- **扣款失败置顶并给宽限期。** 写清原因与截止日（「11月15日前更新付款方式，之后变成只读」），不在第一天锁死。
- **换方案先算差价。** 升级弹窗写明当天实付差价与后续年费；降级写明生效日。
- **取消只弹一次确认。** 放页面最后，原因选填，写清停用日、保留内容与到期前随时可恢复，不藏进客服或连环挽留。
- **状态写文字标签、金额右对齐等宽数字。** 用「已支付」「失败（`danger`）」「退款 −¥240」，不只画彩色圆点。

## 网页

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
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>账单与订阅</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-billing">
        <div class="dn-billing-plan"><p>团队版，按年付</p><p>2027年1月1日扣款 <strong>¥3,600</strong>，10 个席位，折合每席位每月 ¥30。</p><button class="dn-button is-sm" type="button">更换方案</button></div>
        <section aria-label="用量">
          <h3>用量</h3>
          <dl class="dn-meters">
            <div class="dn-meter"><dt>席位</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="席位"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div>
            <div class="dn-meter"><dt>存储</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="存储"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 GB / 100 GB</span></dd></div>
          </dl>
        </section>
        <section aria-label="付款方式">
          <h3>付款方式</h3>
          <div class="dn-pay dn-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg><span class="dn-item-text"><span class="dn-item-title">招商银行储蓄卡</span><span class="dn-item-detail">尾号 4242</span></span><button class="dn-button is-plain is-sm dn-item-end" type="button">更换</button></div>
        </section>
        <section aria-label="账单">
          <h3>账单</h3>
          <div class="dn-table-wrap dn-billing-bills">
            <table class="dn-table">
              <thead><tr><th scope="col">日期</th><th scope="col">说明</th><th class="is-number" scope="col">金额</th><th scope="col">状态</th><th class="is-actions" scope="col"><span class="sr-only">发票</span></th></tr></thead>
              <tbody>
                <tr><td class="is-date">2026年11月3日</td><td class="is-primary">增加 2 个席位</td><td class="is-number">¥120</td><td class="is-status">已支付</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg>发票</button></span></td></tr>
                <tr><td class="is-date">2026年1月1日</td><td class="is-primary">团队版，2026 年</td><td class="is-number">¥2,880</td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>失败：余额不足</span></td><td class="is-actions"></td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section class="dn-billing-end" aria-label="取消订阅">
          <h3>取消订阅</h3>
          <p>取消后团队版用到 2027年1月1日，之后变成免费版。文档都保留；超过 3 人的部分，成员变成只读。</p>
          <button class="dn-button is-sm" type="button">取消订阅…</button>
        </section>
      </div>
    </div>
  </div>
</div>
```

扣款失败横幅与单步取消弹窗：

```html
<div class="dn-banner is-danger" role="alert">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg>
  <div class="dn-banner-text"><p class="dn-banner-title">1月1日扣款失败：银行卡余额不足</p><p class="dn-banner-body">1月15日前更新付款方式或补扣成功即可，在那之前一切照常；之后团队会变成只读。</p></div>
  <button class="dn-button is-sm" type="button">更新付款方式</button>
</div>
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-labelledby="ex-cancel-title" aria-describedby="ex-cancel-desc">
  <div class="dn-sheet-head"><div class="dn-sheet-heading"><h3 class="dn-sheet-title" id="ex-cancel-title">取消团队版</h3><p class="dn-sheet-description" id="ex-cancel-desc">团队版用到 2027年1月1日，到期前随时可以恢复。之后变成免费版：文档都保留，超过 3 人的部分成员变成只读，不会再扣款。</p></div></div>
  <div class="dn-sheet-content">
    <div class="dn-field">
      <label class="dn-field-label" for="ex-cancel-why">为什么取消 <span class="dn-optional">（可选）</span></label>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-billing-1-options" id="ex-cancel-why">不说了</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-billing-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">不说了</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">太贵了</span></div></div></span>
    </div>
  </div>
  <div class="dn-sheet-actions"><button class="dn-button is-danger" type="button">取消订阅</button><button class="dn-button is-primary" type="button">保留团队版</button></div>
</div>
```

### 窄屏和手机浏览器

- 单列排布：进度条放到名称和数字下方占满宽度，「更换方案」占满宽度，账单行左放说明与日期、右放金额与状态（点行下载发票）。
- 跳支付宝或微信付款后返回本页并在顶部显示结果。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 放设置窗口「账单」标签页（分组 `Form`），付款、发票与取消交由 App Store（`manageSubscriptionsSheet`）或跳转网页，不在应用内嵌付款表单。

```swift
Form {
    Section { LabeledContent("方案", value: "团队版，按年付"); LabeledContent("下次扣款", value: "2027年1月1日，¥3,600") }
    Section("用量") { LabeledContent("席位") { ProgressView(value: 8, total: 10) { EmptyView() } currentValueLabel: { Text("8 / 10") } } }
    Section { if purchasedThroughAppStore { Button("在 App Store 管理订阅") { showManageSubscriptions = true } } else { Link("在网页上管理付款和发票", destination: billingURL) } }
}.formStyle(.grouped).manageSubscriptionsSheet(isPresented: $showManageSubscriptions)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">账单</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="设置分类"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>账户</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>成员</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg>账单</button></div>
  <div class="ex-mac-form">
    <ul class="dn-list"><li class="dn-list-row">方案<span class="dn-list-value">团队版，按年付</span></li><li class="dn-list-row">下次扣款<span class="dn-list-value">2027年1月1日，¥3,600</span></li></ul>
    <section class="dn-list-section"><dl class="dn-meters is-grouped"><div class="dn-meter"><dt>席位</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="席位"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div><div class="dn-meter"><dt>存储</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="存储"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 / 100 GB</span></dd></div></dl></section>
    <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">在网页上管理付款和发票<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-external"/></svg></li></ul></section>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 分组 `List`：方案与下次扣款、用量、账单记录（点行看详情与分享 PDF）及「管理订阅」「恢复购买」；扣款失败时首组上方红字提示加「更新付款方式」。

```swift
List {
    Section { LabeledContent("方案", value: "团队版，按年付"); LabeledContent("下次扣款", value: "1月1日，¥3,600") }
    Section("用量") { MeterRow(title: "席位", used: 8, total: 10); MeterRow(title: "存储", used: 34, total: 100, unit: "GB") }
    Section { Button("管理订阅") { showManageSubscriptions = true }; Button("恢复购买", action: restore) }
}.navigationTitle("账单与订阅").manageSubscriptionsSheet(isPresented: $showManageSubscriptions)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button></div>
      <h3 class="ex-ios-large">账单与订阅</h3>
      <ul class="dn-list"><li class="dn-list-row">方案<span class="dn-list-value">团队版，按年付</span></li><li class="dn-list-row">下次扣款<span class="dn-list-value">1月1日，¥3,600</span></li></ul>
      <section class="dn-list-section"><dl class="dn-meters is-grouped"><div class="dn-meter"><dt>席位</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="席位"><div class="dn-progress-bar" style="width: 80%"></div></div><span class="dn-meter-text">8 / 10</span></dd></div><div class="dn-meter"><dt>存储</dt><dd><div class="dn-progress-track" role="progressbar" aria-valuenow="34" aria-valuemin="0" aria-valuemax="100" aria-label="存储"><div class="dn-progress-bar" style="width: 34%"></div></div><span class="dn-meter-text">34 GB</span></dd></div></dl></section>
      <ul class="dn-list"><li class="dn-list-row">账单记录<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row ex-link-row">管理订阅</li><li class="dn-list-row ex-link-row">恢复购买</li></ul>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 免费版 | 卡片写「免费版，最多 3 人、5 GB」与「升级」；隐藏付款与账单 |
| 试用中 | 写清剩余天数与结束日；无付款方式时写「结束后变成免费版，不会自动扣款」 |
| 扣款失败 | 顶部 `danger` 横幅写原因与截止日；账单标 `danger`；截止日前照常使用 |
| 已取消未到期 | 写清到期日与降级说明，按钮改为「恢复订阅」 |
| 额度将满 | 进度后标 `warning`「还剩 5%」，并写清用完后停用或按量收费 |
| 无权限 | 只显示方案名与「账单由林一管理」，其余隐藏 |
| 退款 | 新增账单行写「−¥240」与「已退回原付款方式」 |

## 不要

- 进页先铺功能介绍和升级广告把下次扣款藏起来，或宣传「低至 ¥30/月」却按年扣 ¥3,600。
- 把取消藏进客服流程、连弹挽留弹窗，或使用制造内疚的按钮文案。
- 扣款失败当天锁死团队、只发邮件不在页内提示，或账单状态只用彩色圆点区分。

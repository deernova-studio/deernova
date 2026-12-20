# 定价

访客来这里决定选哪个版本、花多少钱、有什么限制。数字要真实、可比、看得懂，避免推销感。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 页眉 | 官网页眉，「定价」标为当前；同[主页](home.md) | 是 |
| 标题 | 宋体标题配一句话（「个人免费，团队按人数」） | 是 |
| 计费周期 | 「按月」「按年」[分段控件](../../../deernova-style/references/components/segmented.md)，默认按年，旁注省多少金额 | 有年付时 |
| 方案 | 两三个等宽方案：名称、适用对象、价格、1 个按钮、4–6 条具体区别 | 是 |
| 对比表 | 按功能分组的[表格](../../../deernova-style/references/components/table.md)，表头吸顶 | 超两个方案时 |
| 常见问题 | 退款、发票、换方案、优惠折叠问答，每题一句 | 否 |

- **只推荐一个。** 用 1px `ink` 描边和「多数人选这个」[标签](../../../deernova-style/references/components/tag.md)，不放大、不加阴影、不改底色。
- **价格与付法分两行**，等宽数字并水平对齐；每卡一个具体按钮，写清数值区别，免费限制直接写在免费卡内。

## 网页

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

三个等宽方案、单一描边推荐、对比表与常见问题：

```html
<div class="dn-site ex-page is-auto" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#">更新记录</a><a href="#" aria-current="page">定价</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-pricing">
    <div class="dn-pricing-head">
      <div><h2>定价</h2><p>个人免费，团队按人数。</p></div>
      <div class="dn-pricing-period">按年付省 ¥48<div class="dn-segmented" role="group" aria-label="计费周期"><button type="button" aria-pressed="false">按月</button><button type="button" aria-pressed="true">按年</button></div></div>
    </div>
    <div class="dn-plans">
      <section class="dn-plan"><h3 class="dn-plan-name">免费版</h3><p class="dn-plan-for">一个人，一台设备</p><p class="dn-plan-price">¥0</p><p class="dn-plan-billing">不需要绑定付款方式</p><button class="dn-button is-lg" type="button">免费开始</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>500 条笔记</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>1 GB 附件</li></ul></section>
      <section class="dn-plan is-recommended"><h3 class="dn-plan-name">个人版<span class="dn-tag">多数人选这个</span></h3><p class="dn-plan-for">一个人，所有设备</p><p class="dn-plan-price">¥18 <small>/ 月</small></p><p class="dn-plan-billing">按年付 ¥216</p><button class="dn-button is-primary is-lg" type="button">开始 14 天试用</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>无限笔记</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>100 GB 附件</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>iCloud 同步与版本历史 1 年</li></ul></section>
      <section class="dn-plan"><h3 class="dn-plan-name">团队版</h3><p class="dn-plan-for">3 人以上的团队</p><p class="dn-plan-price">¥30 <small>/ 人 / 月</small></p><p class="dn-plan-billing">按年付，每人 ¥360</p><button class="dn-button is-lg" type="button">开始 14 天试用</button><ul><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>个人版的全部</li><li><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>共享文件夹和权限</li></ul></section>
    </div>
    <section class="dn-pricing-section">
      <h3>方案对比</h3>
      <div class="dn-compare-wrap"><table class="dn-table dn-compare">
        <colgroup><col><col><col><col></colgroup>
        <thead><tr><th scope="col">功能</th><th scope="col">免费版</th><th scope="col">个人版</th><th scope="col">团队版</th></tr></thead>
        <tbody>
          <tr class="dn-compare-group"><th colspan="4" scope="colgroup">笔记</th></tr>
          <tr><th scope="row">笔记数量</th><td>500 条</td><td>无限</td><td>无限</td></tr>
          <tr><th scope="row">每人附件</th><td>1 GB</td><td>100 GB</td><td>100 GB</td></tr>
          <tr class="dn-compare-group"><th colspan="4" scope="colgroup">设备与团队</th></tr>
          <tr><th scope="row">多台设备同步</th><td class="is-none" aria-label="不包含">—</td><td><svg class="dn-icon" role="img" aria-label="包含"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="包含"><use href="#dn-check"/></svg></td></tr>
          <tr><th scope="row">共享文件夹和权限</th><td class="is-none" aria-label="不包含">—</td><td class="is-none" aria-label="不包含">—</td><td><svg class="dn-icon" role="img" aria-label="包含"><use href="#dn-check"/></svg></td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="dn-pricing-section">
      <h3>常见问题</h3>
      <div class="dn-faq">
        <details open><summary>可以退款吗？<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary><p>付款后 14 天内可以全额退款，在「设置 › 账单」里申请。</p></details>
        <details><summary>可以随时取消吗？<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary><p>可以。取消后用到这个周期结束，笔记一条都不会删除。</p></details>
      </div>
    </section>
  </main>
</div>
```

### 窄屏和手机浏览器

窄于 `breakpoint-md` 时方案竖排、推荐项排第一且计费周期在上方；对比表首列 40% 并允许换行，方案更多时改为两两下拉切换对比。

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body is-web"><div class="dn-site" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <main class="dn-pricing">
    <div class="dn-pricing-head"><div><h2>定价</h2><p>个人免费，团队按人数。</p></div><div class="dn-pricing-period"><div class="dn-segmented" role="group" aria-label="计费周期"><button type="button" aria-pressed="false">按月</button><button type="button" aria-pressed="true">按年</button></div>按年付省 ¥48</div></div>
    <div class="dn-plans">
      <section class="dn-plan is-recommended"><h3 class="dn-plan-name">个人版<span class="dn-tag">多数人选这个</span></h3><p class="dn-plan-for">一个人，所有设备</p><p class="dn-plan-price">¥18 <small>/ 月</small></p><p class="dn-plan-billing">按年付 ¥216</p><button class="dn-button is-primary is-lg" type="button">开始 14 天试用</button></section>
      <section class="dn-plan"><h3 class="dn-plan-name">免费版</h3><p class="dn-plan-for">一个人，一台设备</p><p class="dn-plan-price">¥0</p><button class="dn-button is-lg" type="button">免费开始</button></section>
    </div>
  </main>
</div></div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 已登录 / 地区 | 当前方案禁用并标「当前方案」，其余写「升级」「降级」；按地区显示含税本地货币并可切换 |
| 优惠 / 调价 | 优惠写清原价、活动价与截止日期；调价前顶部放[横幅](../../../deernova-style/references/components/banner.md)说明日期和老用户影响 |

## 不要

- 多处标「推荐」、放大或阴影/彩色卡片，或配图标插画和「性价比之王」口号。
- 缺单位或年付总价；虚假划线原价或无截止日期的限时优惠。
- 写「更多功能」「高级支持」空话，或把免费版限制藏到表尾。

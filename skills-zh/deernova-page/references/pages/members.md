# 成员与权限

团队或项目里有谁、各自能做什么。管理员在此邀请成员、改角色、移除离职人员；普通成员查看名录。席位与付费见[账单与订阅](billing.md)，个人设置见[设置页](settings.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「成员」与「邀请」（仅可邀请者可见） | 是 |
| 席位 | 「已用 8 个席位，共 10 个」及「增加席位」；免费版隐藏 | 按席位收费时 |
| 筛选行 | 按名字或邮箱搜索、按角色筛选 | 多于 20 人时 |
| 成员表 | [表格](../../../deernova-style/references/components/table.md)（`is-tall`）：成员（`is-lg` [头像](../../../deernova-style/references/components/avatar.md)、名字、邮箱）、角色、最近活跃、行尾「更多」 | 是 |
| 待接受的邀请 | 独立分组：邮箱、角色、邀请人、过期时间、「重新发送」「撤销」 | 有邀请时 |
| 角色说明 | 「角色能做什么」，点开展示角色权限对照表 | 是 |
| 邀请链接 | 可复制链接、有效期与默认角色，可随时重置 | 否 |

- **三四个清晰角色。** 所有者、管理员、成员、访客；对照表里一行写全，避免猜「编辑者」和「协作者」的区别。
- **行内直接改角色。** 下拉选择立即生效并轻提示「周舟现在是管理员」加「撤销」，不进详情页。
- **降权与移除先交代后果。** 给自己降级或离开需弹窗确认；禁用最后一位所有者的「移除」「降级」（「先把所有权转给别人」）；移除时说明文档交接与分享链接照常有效（不删账户）。
- **自己那行标「你」**，行尾「移除」换为「离开团队」。
- **快过期用 `warning`。** 「明天过期」用 `warning`，已过期写「已过期」加「重新发送」；最近活跃只写时间，不打分不排名。

## 网页

```css
.dn-members { display: grid; align-content: start; gap: var(--space-3); width: 100%; max-width: var(--wide-max); margin-inline: auto; }
.dn-members > h3 { display: flex; align-items: baseline; gap: var(--space-2); margin: var(--space-6) 0 0; font: var(--type-headline); }
.dn-members > h3 > span { color: var(--ink-tertiary); font-weight: var(--weight-regular); }
.dn-seats { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-4); margin: 0; color: var(--ink-secondary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-seats > .dn-progress-track { flex: none; width: 120px; }
.dn-members .dn-table-bar { justify-content: space-between; }
.dn-members .dn-table-bar > .dn-input-group { width: min(100%, 280px); }
.dn-members .dn-table-cell { gap: var(--space-3); }
.dn-members .dn-select { width: 128px; }
.dn-members .is-soon { color: var(--warning); }
.dn-roles td:not(:first-child), .dn-roles th:not(:first-child) { width: 88px; text-align: center; }
.dn-roles th[scope="row"] { font-weight: var(--weight-regular); }
.dn-roles .dn-icon { color: var(--ink); vertical-align: middle; }
.dn-members td.is-actions > .dn-table-cell { gap: var(--gap-stack); }
.dn-members-fixed { padding-left: var(--field-padding-x); color: var(--ink-secondary); }
@media (max-width: 760px) {
  .dn-members :is(table, tbody) { display: block; }
  .dn-members :is(thead, .is-meta, .dn-item-detail) { display: none; }
  .dn-members tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-members tbody td, .dn-members td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-members .dn-avatar { grid-column: 1; grid-row: 1 / span 2; }
  .dn-members .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-members td.is-role > * { grid-column: 2; grid-row: 2; justify-self: start; }
  .dn-members-fixed { padding-left: 0; }
  .dn-members td.is-actions > .dn-table-cell { display: flex; grid-column: 3; grid-row: 1 / span 2; }
  .dn-invites tbody tr { grid-template-columns: auto minmax(0, 1fr) auto; }
  .dn-members .dn-invites tbody td:not(.is-meta) { display: block; width: auto; height: auto; padding: 0; border: 0; }
  .dn-invites td.is-actions { grid-column: 3; grid-row: 1 / span 2; }
  .dn-invites td.is-primary { grid-column: 1 / 3; grid-row: 1; }
  .dn-invites td.is-role { grid-column: 1; grid-row: 2; color: var(--ink-secondary); }
  .dn-invites td.is-expiry { grid-column: 2; grid-row: 2; }
  .dn-invites :is(td.is-role, td.is-expiry) { font: var(--type-footnote); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>成员</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-button is-plain" type="button">角色能做什么</button><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>邀请</button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-members">
        <div class="dn-seats"><div class="dn-progress-track" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="席位"><div class="dn-progress-bar" style="width: 80%"></div></div>已用 8 / 10 个席位，含 2 个待接受的邀请<a class="dn-button is-plain is-sm" href="#">增加席位</a></div>
        <div class="dn-table-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索名字或邮箱" aria-label="搜索成员"></label>
          <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-1-options" aria-label="按角色筛选">所有角色</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">所有角色</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">管理员</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">成员</span></div></div></span>
        </div>
        <div class="dn-table-wrap">
          <table class="dn-table is-tall">
            <thead><tr><th scope="col">成员</th><th scope="col">角色</th><th class="is-meta" scope="col">最近活跃</th><th class="is-actions" scope="col"><span class="sr-only">操作</span></th></tr></thead>
            <tbody>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一 <span class="dn-tag">你</span></span><span class="dn-item-detail">lin@example.com</span></span></span></td><td class="is-role"><span class="dn-members-fixed">所有者</span></td><td class="is-meta">刚刚</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">周</span><span class="dn-item-text"><span class="dn-item-title">周舟</span><span class="dn-item-detail">zhou@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-2-options" aria-label="周舟的角色">成员</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">管理员</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">成员</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">访客</span></div></div></span></td><td class="is-meta">2 小时前</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
              <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">沈</span><span class="dn-item-text"><span class="dn-item-title">沈遥</span><span class="dn-item-detail">shen@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-3-options" aria-label="沈遥的角色">管理员</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">管理员</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">成员</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">访客</span></div></div></span></td><td class="is-meta">昨天</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-icon-button" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
            </tbody>
          </table>
        </div>
        <h3>待接受的邀请<span>2</span></h3>
        <div class="dn-table-wrap dn-invites">
          <table class="dn-table">
            <thead><tr><th scope="col">邮箱</th><th scope="col">角色</th><th class="is-meta" scope="col">邀请人</th><th scope="col">过期</th><th class="is-actions" scope="col"><span class="sr-only">操作</span></th></tr></thead>
            <tbody>
              <tr><td class="is-primary">gu@example.com</td><td class="is-role">成员</td><td class="is-meta">林一</td><td class="is-expiry is-soon">明天过期</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button">重新发送</button><button class="dn-button is-plain is-sm" type="button">撤销</button></span></td></tr>
              <tr><td class="is-primary">he@studio.cn</td><td class="is-role">访客</td><td class="is-meta">沈遥</td><td class="is-expiry">还有 6 天</td><td class="is-actions"><span class="dn-table-cell"><button class="dn-button is-plain is-sm" type="button">重新发送</button><button class="dn-button is-plain is-sm" type="button">撤销</button></span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>
```

「角色能做什么」对照表：

```html
<div class="dn-table-wrap">
  <table class="dn-table dn-roles">
    <thead><tr><th scope="col">操作</th><th scope="col">所有者</th><th scope="col">管理员</th><th scope="col">成员</th><th scope="col">访客</th></tr></thead>
    <tbody>
      <tr><th scope="row">查看共享给他的项目</th><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td></tr>
      <tr><th scope="row">新建和编辑文档</th><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td></td></tr>
      <tr><th scope="row">邀请和移除成员</th><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td></td><td></td></tr>
      <tr><th scope="row">管理账单和席位</th><td><svg class="dn-icon" role="img" aria-label="可以"><use href="#dn-check"/></svg></td><td></td><td></td><td></td></tr>
    </tbody>
  </table>
</div>
```

### 窄屏和手机浏览器

- 成员行改为头像和名字在上、行内角色在下（隐藏邮箱和最近活跃），「更多」留在行尾；待接受的邀请放最后，邮箱在上、角色与过期在下。
- 对照表横着放不下时，改成每个角色一块列出权限。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 放设置窗口「成员」标签页，分组 `Form` 配 `Table` 与行内 `Picker`，支持多选改角色与右键菜单（「复制邮箱」「转让所有权」「移除」），底部 `ControlGroup` 放「+」「−」和席位数。

```swift
Form {
    Section {
        Table(members, selection: $selection) {
            TableColumn("成员") { MemberCell(member: $0) }
            TableColumn("角色") { m in Picker("角色", selection: binding(for: m)) { ForEach(Role.allCases) { Text($0.title).tag($0) } }.labelsHidden().disabled(m.isLastOwner) }
            TableColumn("最近活跃") { Text($0.lastActive, format: .relative(presentation: .named)) }
        }.contextMenu(forSelectionType: Member.ID.self) { MemberActions(ids: $0) }
    } footer: {
        HStack { ControlGroup { Button("邀请", systemImage: "plus", action: invite); Button("移除", systemImage: "minus", action: removeSelected) }; Spacer(); Text("已用 8 个席位，共 10 个").foregroundStyle(.secondary) }
    }
}.formStyle(.grouped)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">成员</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="设置分类"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>账户</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>成员</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-card"/></svg>账单</button></div>
  <div class="ex-mac-form">
    <div class="dn-members">
      <table class="dn-table is-tall">
        <thead><tr><th scope="col">成员</th><th scope="col">角色</th></tr></thead>
        <tbody>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一（你）</span><span class="dn-item-detail">lin@example.com</span></span></span></td><td class="is-role"><span class="dn-members-fixed">所有者</span></td></tr>
          <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><span class="dn-avatar is-lg" aria-hidden="true">周</span><span class="dn-item-text"><span class="dn-item-title">周舟</span><span class="dn-item-detail">zhou@example.com</span></span></span></td><td class="is-role"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-members-5-options" aria-label="周舟的角色">成员</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-members-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">管理员</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">成员</span></div></div></span></td></tr>
        </tbody>
      </table>
      <div class="dn-seats"><span class="dn-plusminus"><button class="dn-icon-button" type="button" aria-label="邀请"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button class="dn-icon-button" type="button" aria-label="移除选中的成员"><svg class="dn-icon" aria-hidden="true"><use href="#dn-minus"/></svg></button></span>已用 8 个席位，共 10 个</div>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 分组 `List` 分成员（行尾标角色）和待接受邀请；点进成员详情改角色或红字「从团队移除」，右上角「+」开邀请 sheet（邮箱或系统分享）。

```swift
List {
    Section { ForEach(members) { m in NavigationLink(value: m) { MemberRow(member: m) } } } footer: { Text("已用 8 个席位，共 10 个") }
    Section("待接受的邀请") { ForEach(invites) { InviteRow(invite: $0) } }
}.navigationTitle("成员").toolbar { Button("邀请", systemImage: "plus") { inviting = true } }.sheet(isPresented: $inviting) { InviteSheet() }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><button class="dn-icon-button" type="button" aria-label="邀请"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">成员</h3>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">林一（你）<span class="dn-list-value">所有者</span></li><li class="dn-list-row">周舟<span class="dn-list-value">成员</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">沈遥<span class="dn-list-value">管理员</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">已用 8 个席位，共 10 个。</p></section>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">gu@example.com<span class="dn-list-value is-soon">明天过期</span></li><li class="dn-list-row">he@studio.cn<span class="dn-list-value">还有 6 天</span></li></ul><p class="dn-list-footer">待接受的邀请。左滑重新发送或撤销。</p></section>
    </div>
  </div>
</div>
```

```css
.dn-plusminus { display: inline-flex; border: var(--stroke-line) solid var(--line); border-radius: var(--radius-sm); }
.dn-plusminus > .dn-icon-button + .dn-icon-button { border-left: var(--stroke-line) solid var(--line); border-radius: 0; }
.dn-list-value.is-soon { color: var(--warning); }
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 只有自己 | 单行加「邀请同事一起用」、邀请按钮与可复制链接 |
| 席位用完 | 邀请仍可点；弹窗写「会多用一个席位，每月 ¥30」与「去增加席位」（免费版写「最多 3 人」） |
| 无管理权限 | 角色列为纯文字；隐藏邀请按钮与席位 |
| SSO 托管 | 顶部提示「成员由你公司的单点登录管理，在那边加人和移除」；表格只读 |
| 发送失败 | 过期列标 `danger`「没有送达：邮箱不存在」加「修改」 |
| 移除成员 | 弹窗交代文档转交与分享链接状态；主按钮为 `is-danger`「移除沈遥」 |

## 不要

- 用「协作者」「贡献者」「编辑者」等含糊角色名却不给对照表。
- 改角色还要进详情页再保存，或移除时只问「确定移除吗？」不交代文档去向。
- 允许移除最后一位所有者、给成员打分排名，或配彩色头像底（头像仅首字 `ink` 配 `fill-selected`）。

# 分享与权限

点文档右上角「分享」弹出的面板：当前可见范围、邀请、继承权限、链接访问与发布到网页。访问链接看到[分享只读页](share.md)，团队角色见[成员与权限](members.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 现状 | 顶部一句话写清当前可见范围：「山间工作室的所有人可以查看，2 个人可以编辑」 | 是 |
| 邀请 | 名字或邮箱框、权限下拉、「邀请」 | 是 |
| 有权限的人 | 头像、名字、权限；继承自上级写「来自“产品”」 | 是 |
| 一般访问 | 仅受邀者、工作室所有人、有链接的任何人（后两档右选查看/评论） | 是 |
| 发布到网页 | 开关、公开地址、「允许搜索引擎收录」 | 否 |
| 底部 | 左「复制链接」，右「完成」 | 是 |

- **先写现状、三档权限。** 第一行回答现在谁能看，权限只有编辑、评论、查看（所有者只读）；红字「移除」收在权限下拉最后，不放行尾叉。
- **标出继承与后果。** 改过单人权限后在现状后写「和“产品”不同」加「恢复成一样」；选「有链接的任何人」提示「不用登录就能打开，包括 3 个子页面」；发布确认公开地址；「复制链接」显示「已复制」两秒且不改权限。

## 网页

```css
.dn-access { display: grid; gap: var(--space-4); width: min(100%, 440px); padding: var(--space-4); border: var(--stroke-line) solid var(--line); border-radius: var(--sheet-radius); background: var(--surface-raised); box-shadow: var(--shadow-float); }
.dn-access h3 { margin: 0; font: var(--type-headline); }
.dn-access-now { margin: calc(-1 * var(--space-3)) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-access-invite { display: flex; gap: var(--space-2); }
.dn-access-invite > .dn-input { flex: 1; min-width: 0; }
.dn-access-invite > .dn-select { width: 112px; }
.dn-access-list { display: grid; gap: var(--space-1); margin: 0; padding: 0; list-style: none; }
.dn-access-list > li { display: grid; grid-template-columns: auto minmax(0, 1fr) 120px; align-items: center; gap: var(--space-3); min-height: var(--row-height); }
.dn-access-list .dn-select > :is(select, button) { height: var(--button-height-sm); border-color: transparent; background: none; }
.dn-access-role { padding-left: var(--field-padding-x); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-access-general { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-1) var(--space-3); padding-top: var(--space-4); border-top: var(--stroke-line) solid var(--line); }
.dn-access-general > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-access-general > p { grid-column: 2 / -1; margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-access .dn-access-general .dn-select > :is(select, button) { border-color: transparent; background: none; font-weight: var(--weight-medium); }
.dn-access-foot { display: flex; align-items: center; gap: var(--gap-stack); }
.dn-access-foot > :last-child { margin-left: auto; }
.dn-access-now a { color: var(--link); text-decoration: none; }
.dn-access-general > .dn-select:first-of-type { justify-self: start; }
.dn-access-general > p { padding-left: var(--field-padding-x); }
.dn-access > .dn-list > .dn-list-row { padding-inline: 0; }
/* The panel opens under the toolbar's 分享 button, over the page it shares. */
.dn-sharing-host { position: relative; }
.dn-sharing-host > .dn-access { position: absolute; top: calc(var(--toolbar-height) + var(--space-1)); right: var(--space-3); z-index: var(--z-overlay); }
.dn-sharing-scrim, .dn-access-system { display: none; }
/* Narrow: a sheet rising from the bottom, same order; the invite role drops under the field. */
@media (max-width: 760px) {
  .dn-sharing-scrim { display: block; position: absolute; inset: 0; z-index: var(--z-overlay); background: var(--scrim); }
  .dn-sharing-host > .dn-access { inset: auto 0 0; width: auto; max-height: calc(100% - var(--space-8)); overflow-y: auto; padding: var(--space-6) var(--page-margin) calc(var(--space-4) + env(safe-area-inset-bottom)); border-width: var(--stroke-line) 0 0; border-radius: var(--sheet-radius) var(--sheet-radius) 0 0; }
  .dn-access-invite { flex-wrap: wrap; }
  .dn-access-invite > .dn-input { flex-basis: 100%; }
  .dn-access-invite > .dn-select { flex: 1; width: auto; }
  .dn-access-system { display: inline-flex; }
}
```

从「产品」继承权限并单独给许明加评论权限：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main dn-sharing-host">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>产品</button><div class="dn-toolbar-actions"><button class="dn-button" type="button" aria-expanded="true">分享</button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
  <div class="dn-editor-scroll"><article class="dn-doc"><h1>需求文档</h1><p>设置页按账户、通知、外观分组；搜索框放到顶栏中间。</p></article></div>
  <div class="dn-sharing-scrim" aria-hidden="true"></div>
  <div class="dn-access" role="dialog" aria-label="分享「需求文档」">
    <h3>分享「需求文档」</h3>
    <p class="dn-access-now">山间工作室的所有人可以查看，2 个人可以编辑。和「产品」不同 <a href="#">恢复成一样</a></p>
    <div class="dn-access-invite">
      <input class="dn-input" placeholder="名字或邮箱" aria-label="邀请">
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-1-options" aria-label="邀请的权限">可以编辑</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以编辑</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以评论</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以查看</span></div></div></span>
      <button class="dn-button is-primary" type="button">邀请</button>
    </div>
    <ul class="dn-access-list" aria-label="有权限的人">
      <li><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一（你）</span><span class="dn-item-detail">lin@example.com</span></span><span class="dn-access-role">所有者</span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">周</span><span class="dn-item-text"><span class="dn-item-title">周舟</span><span class="dn-item-detail">来自「产品」</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-2-options" aria-label="周舟的权限">可以编辑</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以编辑</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以评论</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以查看</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">移除</span></div></div></span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">许</span><span class="dn-item-text"><span class="dn-item-title">许明</span><span class="dn-item-detail">xu@agency.cn</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-4-options" aria-label="许明的权限">可以评论</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-4-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以编辑</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以评论</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以查看</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">移除</span></div></div></span></li>
    </ul>
    <div class="dn-access-general">
      <svg class="dn-icon" aria-hidden="true"><use href="#dn-team"/></svg>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-5-options" aria-label="一般访问">山间工作室的所有人</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">只有被邀请的人</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">山间工作室的所有人</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">有链接的任何人</span></div></div></span>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-6-options" aria-label="一般访问的权限">可以查看</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-6-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以查看</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以评论</span></div></div></span>
      <p>工作室里的人在搜索和页面树里都能找到这一页。</p>
    </div>
    <div class="dn-access-foot"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>复制链接</button><button class="dn-icon-button dn-access-system" type="button" aria-label="用系统分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-button is-plain" type="button">完成</button></div>
  </div>
</div></div>
```

「有链接的任何人」与「发布到网页」开关：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main dn-sharing-host">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>产品</button><div class="dn-toolbar-actions"><button class="dn-button" type="button" aria-expanded="true">分享</button></div></header>
  <div class="dn-editor-scroll"><article class="dn-doc"><h1>需求文档</h1><p>设置页按账户、通知、外观分组；搜索框放到顶栏中间。</p></article></div>
  <div class="dn-sharing-scrim" aria-hidden="true"></div>
  <div class="dn-access" role="dialog" aria-label="分享「需求文档」">
    <h3>分享「需求文档」</h3>
    <p class="dn-access-now">有链接的任何人可以查看，2 个人可以编辑。</p>
    <div class="dn-access-general">
      <svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-7-options" aria-label="一般访问">有链接的任何人</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-7-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">只有被邀请的人</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">山间工作室的所有人</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">有链接的任何人</span></div></div></span>
      <span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-sharing-8-options" aria-label="一般访问的权限">可以查看</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-sharing-8-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以查看</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以评论</span></div></div></span>
      <p>不用登录就能打开，包括 3 个子页面。</p>
    </div>
    <ul class="dn-list"><li class="dn-list-row"><label for="ex-share-publish">发布到网页</label><input class="dn-switch" id="ex-share-publish" type="checkbox" role="switch"></li></ul>
    <div class="dn-access-foot"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>复制链接</button><button class="dn-icon-button dn-access-system" type="button" aria-label="用系统分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-button is-plain" type="button">完成</button></div>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 变成底部升起的整屏表单；邀请权限下拉放到输入框下一行，复制链接旁加系统分享。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 「分享」打开 `440pt` `popover` 配分组 `Form`、`Picker`（分隔线后放移除）和 `ShareLink`，改动即时生效。

```swift
Button("分享") { showsShare = true }.popover(isPresented: $showsShare, arrowEdge: .bottom) {
    Form {
        Text(accessSummary).foregroundStyle(.secondary); InviteField(onInvite: invite)
        Section { ForEach(people) { PersonAccessRow(person: $0) } }; Section { GeneralAccessPicker(access: $page.generalAccess) }
        HStack { ShareLink("通过…发送", item: page.url); Spacer(); Button("复制链接", action: copyLink) }
    }.formStyle(.grouped).frame(width: 440)
}
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 系统分享面板首行「权限设置」推入分组表单；点成员选权限，右上角 `+` 搜索邀请。

```swift
NavigationStack { Form {
    Section { Text(accessSummary) }
    Section("有权限的人") { ForEach(people) { p in NavigationLink(value: p) { LabeledContent(p.name, value: p.role.title) } } }
    Section("一般访问") { Picker("谁能打开", selection: $page.generalAccess) { ForEach(GeneralAccess.allCases) { Text($0.title).tag($0) } } }
    Section { Toggle("发布到网页", isOn: $page.isPublished) }
}.navigationTitle("分享").toolbar { Button("邀请", systemImage: "person.badge.plus", action: invite) } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button">完成</button><span class="ex-ios-nav-title">分享</span><button class="dn-icon-button" type="button" aria-label="邀请"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  <p class="dn-access-now">山间工作室的所有人可以查看，2 个人可以编辑。</p>
  <section class="dn-list-section"><p class="dn-list-header">有权限的人</p><ul class="dn-list"><li class="dn-list-row">周舟<span class="dn-list-value">可以编辑</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">许明<span class="dn-list-value">可以评论</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">lin@luye.studio<span class="dn-list-value">等对方接受</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">邀请 7 天内有效。</p></section>
  <section class="dn-list-section"><p class="dn-list-header">一般访问</p><ul class="dn-list"><li class="dn-list-row">谁能打开<span class="dn-list-value">工作室所有人</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row"><label for="ex-ios-publish">发布到网页</label><input class="dn-switch" id="ex-ios-publish" type="checkbox" role="switch"></li></ul><p class="dn-list-footer">发布后，没有账户的人也能看到这一页。</p></section>
</div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 待接受 | 显示邮箱与「等对方接受」；7 天后变 `warning`「邀请已过期」加「重新发送」 |
| 无权分享 / 禁公开 | 仅「复制链接」与提示，现状照常显示；禁用「有链接的任何人」并说明团队策略 |
| 改权限 / 已发布 | 轻提示「许明现在可以评论」加「撤销」；已发布展开公开地址、复制、收录开关与取消发布 |

## 不要

- 一打开面板先堆开关下拉，要用户自己推算谁能看。
- 点「复制链接」时顺手把页面改成公开，或看不出子页面与上级的权限差异。
- 每行放红色叉号误删成员，或拆分出多档意思重复的权限。

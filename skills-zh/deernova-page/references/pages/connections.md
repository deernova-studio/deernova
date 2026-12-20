# 工具与连接

智能体可接入的外部服务：展示账户、操作权限上限、依赖的智能体与授权状态，用于新增连接、处理过期授权或收回权限。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 已连接 | 一行一个服务（标记、名字、账户、使用智能体数）；异常项写明并给处理按钮 | 是 |
| 可以连接 | 小卡片网格：标记、名字、一句话能力说明、「连接」 | 是 |
| 自定义工具 | 填地址和密钥接入团队工具，放页面末尾 | 否 |
| 连接详情 | 账户、授权时间、每项操作权限上限、使用方（含更紧限制）、「断开连接」 | 是 |

- **先说明能力再授权。** 点「连接」先弹[弹窗](../../../deernova-style/references/components/sheet.md)列明可做事项，再跳授权页。
- **按最小权限申请。** 默认只申读取，发送/删除用到再申请。
- **连接定上限，智能体只收不放。** 与[智能体配置](agent-settings.md)统一用「每次询问」「总是允许」「不允许」。
- **授权过期明确标出。** 行尾给「重新授权」，[智能体列表](agents.md)同步标出错；服务图标用单色。

## 网页

桌面和手机浏览器的布局写法；标记见[智能体列表](agents.md)，权限行见[智能体配置](agent-settings.md)。

```css
.dn-connect { display: grid; gap: var(--space-8); max-width: var(--content-max); margin-inline: auto; }
.dn-connect h3 { margin: 0 0 var(--space-1); font: var(--type-headline); }
.dn-connect-note { margin: var(--space-2) 0 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-connect section > .dn-connect-note:has(+ .dn-button) { margin: 0 0 var(--space-3); }
/* 异常连接行：警示说明加行尾按钮 */
.dn-connect .dn-rows-detail.is-warning { color: var(--warning); }
.dn-connect-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--space-3); margin-top: var(--space-3); }
.dn-connect-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); }
.dn-connect-head { display: flex; align-items: center; gap: var(--space-3); }
.dn-connect-head h3 { margin: 0; }
.dn-connect-head p { margin: 0; color: var(--ink-secondary); font: var(--type-callout); }
```

已连接一行一个（异常行尾直接给按钮），未连接排成卡片，自定义工具放最后：

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>工具与连接</span></h2></header>
  <div class="dn-app-content"><div class="dn-connect">
    <section>
      <h3>已连接</h3>
      <ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-web"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">帮助中心</span><span class="dn-rows-detail is-warning">需要重新授权：授权在 11月15日过期，客服回复现在读不到它</span></a><button class="dn-button is-sm" type="button">重新授权</button></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">邮件</span><span class="dn-rows-detail">lin@example.com，3 个智能体在用</span></a><button class="dn-button is-plain is-sm" type="button">管理</button></li>
      </ul>
    </section>
    <section>
      <h3>可以连接</h3>
      <div class="dn-connect-grid">
        <div class="dn-connect-card"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-cloud"/></svg></span><span class="dn-item-text"><span class="dn-item-title">网盘</span><span class="dn-item-detail">读取共享文件夹里的文件</span></span><button class="dn-button is-sm" type="button">连接</button></div>
        <div class="dn-connect-card"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-table"/></svg></span><span class="dn-item-text"><span class="dn-item-title">表格</span><span class="dn-item-detail">读写你指定的几张表</span></span><button class="dn-button is-sm" type="button">连接</button></div>
      </div>
    </section>
    <section><h3>自定义工具</h3><p class="dn-connect-note">填写服务地址和密钥，把团队自己的工具接给智能体。</p><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>添加自定义工具</button></section>
  </div></div>
</div></div>
```

连接详情（账户、权限上限、使用方与断开影响）：

```html
<div class="dn-app ex-page is-auto"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>工具与连接</button></header>
  <div class="dn-app-content"><div class="dn-connect">
    <div class="dn-connect-head"><span class="dn-mark is-lg" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><div><h3>邮件</h3><p>lin@example.com，11月2日授权</p></div></div>
    <section>
      <h3>它能做什么</h3>
      <ul class="dn-list">
        <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">读取邮件</span><span class="dn-item-detail">搜索和读取收件箱里的邮件</span></span><span class="dn-list-control"><div class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-connections-1-options" aria-label="读取邮件的权限">总是允许</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-connections-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">总是允许</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">每次询问</span></div></div></div></span></li>
        <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">发送邮件</span><span class="dn-item-detail">以 lin@example.com 的名义发出</span></span><span class="dn-list-control"><div class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-connections-3-options" aria-label="发送邮件的权限">每次询问</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-connections-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">每次询问</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">不允许</span></div></div></div></span></li>
      </ul>
      <p class="dn-connect-note">这是所有智能体的上限；每个智能体可以在自己的配置里再收紧。</p>
    </section>
    <section>
      <h3>谁在用</h3>
      <ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">票</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">发票整理</span><span class="dn-rows-detail">读取邮件</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">客服回复</span><span class="dn-rows-detail">读取邮件；发送邮件收紧为不允许</span></a></li>
      </ul>
    </section>
    <section><button class="dn-button is-danger" type="button">断开连接…</button><p class="dn-connect-note">断开后，发票整理和客服回复将读不到邮件。</p></section>
  </div></div>
</div></div>
```

### 窄屏和手机浏览器

- 可以连接的卡片一行一张；详情下拉留在行尾；授权在新标签页打开，回来自动变为已连接。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 放在设置窗口（⌘,）的「连接」标签，详情在同一窗口推进；授权用 `ASWebAuthenticationSession`，过期发系统通知直达。

```swift
struct ConnectionsSettings: View {
    var body: some View {
        NavigationStack {
            Form {
                Section("已连接") { ForEach(connected) { c in NavigationLink(value: c) { LabeledContent { ConnectionStatus(c) } label: { Label(c.name, systemImage: c.symbol); Text(c.account) } } } }
                Section("可以连接") { ForEach(available) { s in LabeledContent(s.name) { Button("连接") { connect(s) } } } }
            }.formStyle(.grouped).navigationDestination(for: Connection.self) { ConnectionDetail(connection: $0) }
        }
    }
}
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">连接</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="设置分类"><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>账户</button><button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg>连接</button><button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg>通知</button></div>
  <div class="ex-mac-form">
    <section class="dn-list-section"><p class="dn-list-header">已连接</p><ul class="dn-list"><li class="dn-list-row">帮助中心<span class="dn-list-control"><button class="dn-button is-sm" type="button">重新授权</button></span></li><li class="dn-list-row">邮件<span class="dn-list-value">lin@example.com</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">帮助中心的授权已过期，客服回复现在读不到它。</p></section>
    <section class="dn-list-section"><p class="dn-list-header">可以连接</p><ul class="dn-list"><li class="dn-list-row">网盘<span class="dn-list-control"><button class="dn-button is-sm" type="button">连接</button></span></li><li class="dn-list-row">表格<span class="dn-list-control"><button class="dn-button is-sm" type="button">连接</button></span></li></ul></section>
  </div>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 设置里的「连接」分已连接和可以连接（不放自定义工具），点入详情和权限选择，授权用 `ASWebAuthenticationSession`。

```swift
Form {
    Section("已连接") { ForEach(connected) { c in NavigationLink { ConnectionDetail(connection: c) } label: { LabeledContent(c.name) { ConnectionStatus(c) } } } }
    Section("可以连接") { ForEach(available) { s in LabeledContent(s.name) { Button("连接") { connect(s) } } } }
}.navigationTitle("连接")
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>设置</button></div>
    <h3 class="ex-ios-large">连接</h3>
    <section class="dn-list-section"><p class="dn-list-header">已连接</p><ul class="dn-list"><li class="dn-list-row">帮助中心<span class="dn-list-control"><button class="dn-button is-sm" type="button">重新授权</button></span></li><li class="dn-list-row">邮件<span class="dn-list-value">3 个智能体</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">帮助中心的授权已过期，客服回复现在读不到它。</p></section>
    <section class="dn-list-section"><p class="dn-list-header">可以连接</p><ul class="dn-list"><li class="dn-list-row">网盘<span class="dn-list-control"><button class="dn-button is-sm" type="button">连接</button></span></li><li class="dn-list-row">表格<span class="dn-list-control"><button class="dn-button is-sm" type="button">连接</button></span></li></ul><p class="dn-list-footer">连接时会先问你给多大的权限，之后可以在这里改。</p></section>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 还没有连接 | 只显示「可以连接」，上附「连接一个服务，智能体就能替你读邮件、查日历」 |
| 正在授权 | 按钮变成「等你在授权页完成…」加「取消」，完成后变为已连接 |
| 授权失败 | 卡片下写原因，按钮恢复「连接」 |
| 授权过期 | 写过期时间、受影响智能体加「重新授权」，[智能体列表](agents.md)同步标出错 |
| 管理员禁用 | 卡片置灰写「团队管理员关闭了这个服务」，无「连接」 |
| 断开连接 | 说明受影响的智能体，确认后断开并撤销授权 |

## 不要

- 点「连接」直接跳授权页不先说明能力，或一上来申全部权限。
- 用彩色大图标墙把已连接挤到下面。
- 授权过期静默失败，或连接与智能体权限说法不一/突破上限。

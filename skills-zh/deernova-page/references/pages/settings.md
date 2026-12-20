# 设置页

快速定位设置项、看懂后果并立即生效。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 分类 | 左栏分类（账户、通用、外观……），当前标 `fill-selected`，顶放「返回应用」；少于两屏不用分类 | 设置多时 |
| 搜索 | 分类栏顶搜索设置名，直跳并短暂标出 | 超 30 项时 |
| 账户卡 | 账户首组：`is-lg` 头像、名字、邮箱与方案、行尾「更换头像」 | 有账户时 |
| 分组 | [分组列表](../../../deernova-style/references/components/list.md)，每组 2–5 项（名左值/控件右）；危险组不写标题 | 是 |
| 说明 | 仅给有后果或不明显项在组下写一句 | 否 |
| 危险操作 | 末组整行按钮（`dn-list-row is-action`）；退出不确认，删除加 `is-danger` 并先确认 | 有时 |

- **改了即生效**：开关、单选、下拉立即保存；短文字行内改（`dn-input is-inline`）失焦保存，需验证项进下一页。
- **行尾写实情**：「外观 跟随系统 ›」「已开启，验证器应用」「3 个月前改过」「上次同步：2 分钟前」；多子项用箭头进下一页。
- **右侧 `form-max` 居中**：每类写满该有项（账户含资料、安全、退出与删除）；用名词不用问句。

## 网页

```css
.dn-settings { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-settings-nav { display: flex; flex-direction: column; gap: var(--row-gap); min-height: 0; overflow-y: auto; padding: var(--space-2); border-right: var(--stroke-line) solid var(--line); background: var(--surface); }
.dn-settings-cats { display: flex; flex-direction: column; gap: var(--row-gap); }
/* 返回和搜索之后空一点，再是分类 */
.dn-settings-nav > .dn-input-group { margin-block: var(--space-2); }
.dn-settings-main { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-8) max(var(--page-margin), calc((100% - var(--form-max)) / 2)) var(--space-12); }
.dn-settings-main h2 { margin: 0 0 var(--gap-group); font: var(--type-title); }
.dn-settings-main > :is(.dn-list, .dn-list-section) + :is(.dn-list, .dn-list-section) { margin-top: var(--gap-group); }
@media (max-width: 959.98px) {
  .dn-settings { display: flex; flex-direction: column; overflow-y: auto; }
  .dn-settings-nav { flex: none; gap: var(--space-2); overflow: visible; padding: var(--space-2) var(--page-margin); border-right: 0; border-bottom: var(--stroke-line) solid var(--line); }
  /* 分类排成一行，横向滑动，滑到窗口边上才被裁掉 */
  .dn-settings-cats { flex-direction: row; margin-inline: calc(-1 * var(--page-margin)); padding-inline: var(--page-margin); overflow-x: auto; scrollbar-width: none; }
  .dn-settings-cats > .dn-sidebar-item { flex: none; }
  .dn-settings-main { flex: none; overflow: visible; padding-top: var(--space-6); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <div class="dn-settings">
      <nav class="dn-settings-nav" aria-label="设置">
        <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg><span class="dn-sidebar-label">返回应用</span></a>
        <div class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" aria-label="搜索设置" placeholder="搜索设置"></div>
        <div class="dn-settings-cats">
          <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">账户</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg><span class="dn-sidebar-label">通用</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg><span class="dn-sidebar-label">外观</span></a>
          <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span></a>
        </div>
      </nav>
      <div class="dn-settings-main">
        <h2>账户</h2>
        <ul class="dn-list">
          <li class="dn-list-row has-lead"><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一</span><span class="dn-item-detail">lin@example.com · 个人版</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">更换头像</button></span></li>
        </ul>
        <section class="dn-list-section">
          <h3 class="dn-list-header">个人资料</h3>
          <ul class="dn-list">
            <li class="dn-list-row"><label for="ex-settings-name">名字</label><input class="dn-input is-inline" id="ex-settings-name" value="林一"></li>
            <li><a class="dn-list-row" href="#">邮箱<span class="dn-list-value">lin@example.com</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
          </ul>
        </section>
        <section class="dn-list-section">
          <h3 class="dn-list-header">登录与安全</h3>
          <ul class="dn-list">
            <li><a class="dn-list-row" href="#">密码<span class="dn-list-value">3 个月前改过</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
            <li><a class="dn-list-row" href="#">两步验证<span class="dn-list-value">已开启，验证器应用</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></a></li>
          </ul>
        </section>
        <section class="dn-list-section">
          <h3 class="dn-list-header">同步</h3>
          <ul class="dn-list">
            <li class="dn-list-row"><span class="dn-item-text"><label class="dn-item-title" for="ex-settings-sync">iCloud 同步</label><span class="dn-item-detail">上次同步：2 分钟前</span></span><input class="dn-switch" id="ex-settings-sync" type="checkbox" role="switch" checked></li>
          </ul>
          <p class="dn-list-footer">关闭后，新笔记只保存在这台设备上。</p>
        </section>
        <section class="dn-list-section">
          <ul class="dn-list">
            <li><button class="dn-list-row is-action" type="button">退出登录</button></li>
            <li><button class="dn-list-row is-action is-danger" type="button">删除账户…</button></li>
          </ul>
          <p class="dn-list-footer">删除后，笔记和对话会在 30 天后永久清除。</p>
        </section>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 分类放顶部横向滑动并整页滚动（保留 `page-margin`）；空间不足先截断行尾值。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 独立 `Settings` 窗口（⌘,），六类以内用 `TabView` 顶部标签，更多用侧边栏；`.formStyle(.grouped)` 定宽、改后即存。

```swift
Settings {
    TabView {
        AccountSettings().tabItem { Label("账户", systemImage: "person.crop.circle") }
        NotificationSettings().tabItem { Label("通知", systemImage: "bell") }
        AppearanceSettings().tabItem { Label("外观", systemImage: "circle.lefthalf.filled") }
    }.frame(width: 480)
}
// 标签内：Form { Section { Toggle("iCloud 同步", isOn: $sync) } footer: { … } }.formStyle(.grouped)
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">账户</span></div>
  <div class="ex-mac-tabs" role="group" aria-label="设置分类">
    <button type="button" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg>账户</button>
    <button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg>通知</button>
    <button type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg>外观</button>
  </div>
  <div class="ex-mac-form">
    <ul class="dn-list"><li class="dn-list-row">名字<span class="dn-list-value">林一</span></li><li class="dn-list-row">邮箱<span class="dn-list-value">lin@example.com</span></li></ul>
    <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row"><label for="ex-mac-sync">iCloud 同步</label><input class="dn-switch" id="ex-mac-sync" type="checkbox" role="switch" checked></li></ul><p class="dn-list-footer">关闭后，新笔记只保存在这台设备上。</p></section>
  </div>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 分组 `Form` 列表，行尾带值与箭头推入下一页；开关即刻生效，末组放退出和删除。

```swift
NavigationStack {
    Form {
        Section {
            NavigationLink { AccountView() } label: { LabeledContent("账户", value: "林一") }
            NavigationLink { AppearanceView() } label: { LabeledContent("外观", value: "跟随系统") }
        }
        Section { Toggle("iCloud 同步", isOn: $sync) } footer: { Text("关闭后，新笔记只保存在这台设备上。") }
        Section { Button("删除账户…", role: .destructive, action: confirmDelete) }
    }.navigationTitle("设置")
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"></div>
      <h3 class="ex-ios-large">设置</h3>
      <ul class="dn-list">
        <li class="dn-list-row">账户<span class="dn-list-value">林一</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
        <li class="dn-list-row">外观<span class="dn-list-value">跟随系统</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
        <li class="dn-list-row">关于<span class="dn-list-value">0.3.12</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row"><label for="ex-ios-sync">iCloud 同步</label><input class="dn-switch" id="ex-ios-sync" type="checkbox" role="switch" checked></li></ul><p class="dn-list-footer">关闭后，新笔记只保存在这台设备上。</p></section>
      <ul class="dn-list"><li><button class="dn-list-row is-action" type="button">退出登录</button></li><li><button class="dn-list-row is-action is-danger" type="button">删除账户…</button></li></ul>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 保存失败 | 回退控件，行下写「没有保存，网络断开了」加「重试」 |
| 需重启生效 | 项下说明，改后组下现「重新启动」按钮（不弹窗） |
| 管理员设置 | 纯文字当前值加「由你的团队管理员设置」 |
| 搜索无结果 | 「没有叫“字体大小”的设置」加外观分类入口 |
| 删除账户 | [弹窗](../../../deernova-style/references/components/sheet.md)说明删掉什么与可否恢复，聚焦邮箱输对才可用 |

## 不要

- 每项配功能介绍式说明（「开启后你可以随时随地……」）。
- 切开关后再点「保存所有设置」或离开弹窗问保存。
- 用渐变图标卡片网格，或放「即将推出」占位项。
- 把删除账户混进普通组，或一点就删。
- 设置名写成问句。

# 通知

社区里别人对你的互动：回复、提到、转发、喜欢、关注。需回应的单列，只计数量的合并。后台任务等系统通知见 style 的[通知](../../../deernova-style/references/components/notification.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「通知」、范围（全部、提及）、右「通知设置」 | 是 |
| 分组 | 今天、本周、更早 | 是 |
| 合并通知 | 喜欢、转发、关注：类型图标、最多 3 个叠放头像、「沈遥和另外 23 人喜欢了你的帖子」、原帖首行、时间 | 是 |
| 回复与提及 | 单条不合并：上方灰字引原帖，下方完整回复带回复与喜欢 | 是 |
| 新关注 | 头像、名字、简介、「回关」（已互关写「互相关注」） | 是 |
| 未读 | 左侧 `ink` 圆点，打开本页几秒后自动消去 | 是 |

- **需回应单列，纯数量合并。** 回复与提及直接可回；喜欢、转发按帖合并，关注按天合并。
- **头像最多叠三个。** 超出写成「和另外 23 人」，点开看全名单。
- **类型图标统一用灰。** 左列用 `ink-secondary` 区分类型，不配彩底。
- **每条直达来源。** 喜欢进原帖，关注进[个人主页](profile.md)，回复定位到该条。
- **不设「全部标为已读」。** 打开即看过，同步清掉侧栏和标签栏计数。

## 网页

头像与操作行写法同[图文信息流](feed.md)，窄屏规则见本节末。

```css
.dn-notifs { max-width: var(--content-max); margin-inline: auto; }
.dn-notifs-group { margin: var(--space-5) 0 0; padding-bottom: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-notif { position: relative; display: grid; grid-template-columns: var(--icon-size-md) minmax(0, 1fr) auto; gap: var(--space-3); padding: var(--space-3) 0; border-bottom: var(--stroke-line) solid var(--line); color: var(--ink); text-decoration: none; }
.dn-notif.is-unread::before { content: ""; position: absolute; top: calc(var(--space-3) + (var(--type-body-line) - var(--badge-dot-size)) / 2); left: calc(var(--space-4) * -1); width: var(--badge-dot-size); height: var(--badge-dot-size); border-radius: var(--radius-full); background: var(--ink); }
.dn-notif-type { width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-notif-text { margin: var(--space-2) 0 0; font: var(--type-body); }
.dn-notif-text:first-child { margin-top: 0; }
.dn-notif-text b { font-weight: var(--weight-medium); }
.dn-notif-text a { color: var(--link); text-decoration: none; }
.dn-notif-quote { margin: 2px 0 0; overflow: hidden; color: var(--ink-tertiary); font: var(--type-callout); text-overflow: ellipsis; white-space: nowrap; }
.dn-notif-time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; line-height: var(--type-body-line); white-space: nowrap; }
.dn-notif-person { display: flex; align-items: center; gap: var(--space-3); }
.dn-notif-person p:not(.dn-notif-text) { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-notif-person .dn-notif-text { margin: 0; }
.dn-notifs-narrow { display: none; }
/* Narrow: the time floats over the first line so the text keeps the full width; settings move into 更多. */
@media (max-width: 760px) {
  .dn-notif-time { position: absolute; top: var(--space-3); right: 0; }
  .dn-notif > div:not(.dn-notif-person) > :first-child:not(.dn-avatar-stack) { padding-right: calc(var(--space-12) + var(--space-2)); }
  .dn-notifs-wide { display: none; }
  .dn-notifs-narrow { display: inline-flex; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>通知</span></h2>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">提及</button></div>
        <button class="dn-icon-button dn-notifs-wide" type="button" aria-label="通知设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button>
        <button class="dn-icon-button dn-notifs-narrow" type="button" aria-label="更多：通知设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-notifs">
        <p class="dn-notifs-group">今天</p>
        <div class="dn-notif is-unread">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
          <div>
            <p class="dn-notif-quote">回复了你：设置页的交互稿周五评审，欢迎来挑刺。</p>
            <p class="dn-notif-text"><b>周舟</b> 分组那一块我有点意见，<a href="#">@林一</a> 评审前能先聊十分钟吗？</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>回复</button><button class="dn-entry-action" type="button" aria-label="喜欢"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></button></div>
          </div>
          <span class="dn-notif-time">12 分钟</span>
        </div>
        <a class="dn-notif is-unread" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
          <div>
            <div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">沈</span><span class="dn-avatar">周</span><span class="dn-avatar">陈</span></div>
            <p class="dn-notif-text"><b>沈遥</b>和另外 23 人喜欢了你的帖子</p>
            <p class="dn-notif-quote">设置页的交互稿周五评审，欢迎来挑刺。</p>
          </div>
          <span class="dn-notif-time">1 小时</span>
        </a>
        <div class="dn-notif">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
          <div class="dn-notif-person"><span class="dn-entry-avatar" aria-hidden="true">陈</span><div><p class="dn-notif-text"><b>陈澈</b> 关注了你</p><p>做独立游戏，在杭州</p></div></div>
          <button class="dn-button is-sm" type="button">回关</button>
        </div>
        <p class="dn-notifs-group">本周</p>
        <a class="dn-notif" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-repost"/></svg>
          <div>
            <div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">林</span><span class="dn-avatar">周</span></div>
            <p class="dn-notif-text"><b>林一</b>和<b>周舟</b>转发了你的帖子</p>
            <p class="dn-notif-quote">0.4.0 发布：按钮按下时会轻轻一缩。</p>
          </div>
          <span class="dn-notif-time">周二</span>
        </a>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 列表满宽、未读圆点放左边距；「通知设置」收进顶栏右边「更多」。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 侧边栏「通知」显未读数，打开同步清掉侧栏和 Dock 角标。
- 系统通知按帖归组（`threadIdentifier`）支持直接回复；`List` 回复行原地展开输入框。

```swift
List {
    ForEach(groups) { group in
        Section(group.title) {
            ForEach(group.items) { item in
                switch item.kind {
                case .reply, .mention: ReplyNotificationRow(item: item)
                case .likes, .reposts: GroupedNotificationRow(item: item)
                case .follows: FollowNotificationRow(item: item)
                }
            }
        }
    }
}
.navigationTitle("通知")
.toolbar { Picker("范围", selection: $scope) { Text("全部").tag(Scope.all); Text("提及").tag(Scope.mentions) }.pickerStyle(.segmented) }
.onAppear { notifications.markSeen() }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="导航">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span><span class="dn-sidebar-count">3</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">我</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">通知</span><div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">提及</button></div></div>
    <div class="ex-mac-body dn-notifs">
      <p class="dn-notifs-group">今天</p>
      <div class="dn-notif is-unread">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
        <div><p class="dn-notif-quote">回复了你：设置页的交互稿周五评审</p><p class="dn-notif-text"><b>周舟</b> 评审前能先聊十分钟吗？</p></div>
        <span class="dn-notif-time">12 分钟</span>
      </div>
      <a class="dn-notif is-unread" href="#">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
        <div><div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">沈</span><span class="dn-avatar">周</span><span class="dn-avatar">陈</span></div><p class="dn-notif-text"><b>沈遥</b>和另外 23 人喜欢了你的帖子</p></div>
        <span class="dn-notif-time">1 小时</span>
      </a>
      <div class="dn-notif">
        <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
        <div><p class="dn-notif-text"><b>陈澈</b> 关注了你</p></div>
        <button class="dn-button is-sm" type="button">回关</button>
      </div>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 标签栏「通知」带角标，顶部「全部 / 提及」分段控件；推送按帖归组且锁屏长按可直回。
- 左滑单条「不再接收这类通知」，即时生效并给撤销。

```swift
NavigationStack {
    List { NotificationSections(groups: groups) }
        .listStyle(.plain)
        .navigationTitle("通知")
        .safeAreaInset(edge: .top) { Picker("范围", selection: $scope) { Text("全部").tag(Scope.all); Text("提及").tag(Scope.mentions) }.pickerStyle(.segmented).padding(.horizontal) }
        .refreshable { await notifications.reload() }
}
.badge(notifications.unseenCount)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="通知设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button></div>
      <h3 class="ex-ios-large">通知</h3>
      <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">提及</button></div>
      <div class="dn-notifs">
        <p class="dn-notifs-group">今天</p>
        <div class="dn-notif is-unread">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-chat"/></svg>
          <div><p class="dn-notif-quote">回复了你的帖子</p><p class="dn-notif-text"><b>周舟</b> 评审前能先聊十分钟吗？</p></div>
          <span class="dn-notif-time">12 分钟</span>
        </div>
        <a class="dn-notif is-unread" href="#">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-heart"/></svg>
          <div><div class="dn-avatar-stack" aria-hidden="true"><span class="dn-avatar">沈</span><span class="dn-avatar">周</span><span class="dn-avatar">陈</span></div><p class="dn-notif-text"><b>沈遥</b>和另外 23 人喜欢了你的帖子</p></div>
          <span class="dn-notif-time">1 小时</span>
        </a>
        <div class="dn-notif">
          <svg class="dn-icon dn-notif-type" aria-hidden="true"><use href="#dn-user"/></svg>
          <div><p class="dn-notif-text"><b>陈澈</b> 关注了你</p></div>
          <button class="dn-button is-sm" type="button">回关</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 暂无通知 | [空状态](../../../deernova-style/references/components/empty-state.md)「有人回复、提到或关注你时，会出现在这里」，无按钮 |
| 无提及 | 灰字「还没有人提到你」 |
| 多人喜欢 | 原位合并更新人数，顶到最前并重标未读 |
| 原帖已删 | 引用行写「原帖已删除」，保留该条 |
| 关某类通知 | 顶部灰字「已关闭喜欢的通知」加「通知设置」 |
| 账号安全 | 新登录、改密走顶部[横幅](../../../deernova-style/references/components/banner.md)与系统通知 |

## 不要

- 每个喜欢单占一行淹没需回复的消息。
- 彩色圆形图标底或红色 `99+` 角标。
- 要求手动「全部标为已读」才清数字。
- 混入推荐、推广或「你可能认识」。
- 回复只显「周舟回复了你」而不露正文。

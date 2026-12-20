# 私信

人与人之间的私下对话，左为会话列表、右为当前对话。与 [AI 对话页](chat.md)不同，双方均有头像与气泡，需看清说话人、时刻与已读状态。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 会话列表 | 头像、名字、末条、时间；未读名字半粗并带行尾 `ink` 圆点 | 是 |
| 消息请求 | 顶行「3 条消息请求」收非关注者来信，接受前不回执已读 | 有时 |
| 对话顶栏 | 对方头像与名字连向[个人主页](profile.md)；右「更多」收静音、屏蔽、举报、删除 | 是 |
| 消息 | 对方靠左在组末放头像，自己靠右；间隔超 15 分钟插一行时间 | 是 |
| 分享内容 | 帖子、视频、链接缩成气泡内小卡 | 否 |
| 状态 | 自己末条下灰字「已读」或「已送达」；对方输入显「周舟正在输入」 | 是 |
| 输入框 | 底部附件、图片、文字、发送（回车发送、⇧回车换行） | 是 |

- **靠深浅分双方。** 对方 `surface-raised`、自己 `fill-selected`，均用 `ink` 字，不用彩泡。
- **头像只在每组末条。** 同人连发间距 `2`，换人拉到 `space-3`。
- **不每条挂时间。** 间隔超 15 分钟居中插时间，悬停气泡看具体时刻。
- **已读只标末条。** 不每条挂对勾；对方关回执时只写「已送达」。
- **陌生人先走请求。** 未关注者不进主列表，拒绝不通知对方。

## 网页

头像同[图文信息流](feed.md)，输入框见 style 的 [AI 输入框](../../../deernova-style/references/components/composer.md)，窄屏规则见本节末。

```css
.dn-dm { display: grid; grid-template-columns: var(--pane-width) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-dm-list { display: flex; flex-direction: column; min-height: 0; overflow-y: auto; padding: var(--space-2); border-right: var(--stroke-line) solid var(--line); }
.dn-dm-row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 2px var(--space-3); padding: var(--space-2); border-radius: var(--radius-sm); color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-dm-row:hover { background: var(--fill-hover); } }
.dn-dm-row[aria-current="true"] { background: var(--fill-selected); }
.dn-dm-row > .dn-entry-avatar { grid-row: span 2; }
.dn-dm-name { overflow: hidden; font: var(--type-body); text-overflow: ellipsis; white-space: nowrap; }
.dn-dm-row.is-unread .dn-dm-name { font-weight: var(--weight-semibold); }
.dn-dm-time { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-dm-last { overflow: hidden; color: var(--ink-tertiary); font: var(--type-footnote); text-overflow: ellipsis; white-space: nowrap; }
.dn-dm-row.is-unread .dn-dm-last { color: var(--ink-secondary); }
.dn-dm-row .dn-dot { justify-self: end; }
.dn-dm-requests { display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-2); padding: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-dm-chat { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-dm-head { display: flex; flex: none; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-6); border-bottom: var(--stroke-line) solid var(--line); }
.dn-dm-head > div { display: grid; flex: 1; min-width: 0; }
.dn-dm-head > div > b { font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-dm-head > div > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-dm-scroll { display: flex; flex: 1; flex-direction: column; gap: 2px; min-height: 0; overflow-y: auto; padding: var(--space-4) var(--space-6); }
.dn-dm-when { align-self: center; margin: var(--space-3) 0 var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-msg { display: flex; align-items: flex-end; gap: var(--space-2); max-width: min(75%, 520px); }
.dn-msg.is-mine { align-self: flex-end; flex-direction: row-reverse; }
.dn-msg:not(.is-mine) + .dn-msg.is-mine, .dn-msg.is-mine + .dn-msg:not(.is-mine), .dn-dm-status + .dn-msg { margin-top: var(--space-3); }
.dn-msg > .dn-entry-avatar { width: var(--button-height-sm); height: var(--button-height-sm); font-size: var(--type-caption-size); }
.dn-msg > .is-spacer { flex: none; width: var(--button-height-sm); }
.dn-bubble { padding: var(--space-2) var(--space-3); border-radius: var(--radius-lg); background: var(--surface-raised); color: var(--ink); font: var(--type-body); }
.dn-msg.is-mine .dn-bubble { background: var(--fill-selected); }
.dn-bubble .dn-entry-link { margin-top: var(--space-2); background: var(--canvas); }
.dn-dm-status { align-self: flex-end; margin-top: 2px; color: var(--ink-tertiary); font: var(--type-caption); }
.dn-dm-typing { margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-dm-dock { padding: 0 var(--space-6) var(--space-4); }
@media (max-width: 760px) {
  .dn-dm { grid-template-columns: minmax(0, 1fr); }
  .dn-dm-list { border-right: 0; }
  .dn-dm-chat { display: none; }
  .dn-dm-row[aria-current="true"] { background: none; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>私信</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="新私信"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg></button></div></header>
    <div class="dn-dm">
      <nav class="dn-dm-list" aria-label="会话">
        <a class="dn-dm-requests" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg>3 条消息请求</a>
        <a class="dn-dm-row" href="#" aria-current="true"><span class="dn-entry-avatar" aria-hidden="true">周</span><span class="dn-dm-name">周舟</span><span class="dn-dm-time">14:06</span><span class="dn-dm-last">好，那周五见</span></a>
        <a class="dn-dm-row is-unread" href="#"><span class="dn-entry-avatar" aria-hidden="true">沈</span><span class="dn-dm-name">沈遥</span><span class="dn-dm-time">11:20</span><span class="dn-dm-last">照片发你了，原图在网盘里</span><span class="dn-dot" aria-label="未读"></span></a>
        <a class="dn-dm-row" href="#"><span class="dn-entry-avatar" aria-hidden="true">设</span><span class="dn-dm-name">设计组（5 人）</span><span class="dn-dm-time">周一</span><span class="dn-dm-last">陈澈：我先把侧边栏的稿子放上来</span></a>
      </nav>
      <section class="dn-dm-chat" aria-label="和周舟的对话">
        <header class="dn-dm-head"><span class="dn-entry-avatar" aria-hidden="true">周</span><div><b>周舟</b><span>@zhouzhou · 你们互相关注</span></div><button class="dn-icon-button" type="button" aria-label="对话设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></header>
        <div class="dn-dm-scroll">
          <span class="dn-dm-when">今天 13:58</span>
          <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">评审前能先聊十分钟吗？</div></div>
          <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">周</span><div class="dn-bubble">主要是分组那一块，我觉得「外观」应该单独一组<a class="dn-entry-link" href="#">设置页的交互稿周五评审，欢迎来挑刺。<span>林一的帖子</span></a></div></div>
          <div class="dn-msg is-mine"><div class="dn-bubble">可以，周五上午十点？</div></div>
          <div class="dn-msg is-mine"><div class="dn-bubble">我把会议室订好</div></div>
          <span class="dn-dm-status">已读</span>
          <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">周</span><div class="dn-bubble">好，那周五见</div></div>
          <p class="dn-dm-typing">周舟正在输入</p>
        </div>
        <div class="dn-dm-dock">
          <div class="dn-composer">
            <button class="dn-icon-button" type="button" aria-label="添加图片或文件"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
            <textarea rows="1" aria-label="消息" placeholder="发消息给周舟"></textarea>
            <button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
          </div>
        </div>
      </section>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-sm` 时列表为主页，点进对话带返回；键盘弹出时输入框贴键盘上方并滚到底。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 三栏 `NavigationSplitView`（侧栏、会话列表、对话）；可拖出独立小窗，系统通知支持直接回复。
- ⌘N 新私信、⌘F 搜会话内消息；回车发送、⇧回车换行。

```swift
NavigationSplitView {
    SidebarView(section: $section)
} content: {
    List(conversations, selection: $selected) { ConversationRow(conversation: $0) }
        .toolbar { Button("新私信", systemImage: "square.and.pencil", action: newMessage).keyboardShortcut("n") }
} detail: {
    ScrollView { LazyVStack(spacing: 2) { ForEach(selected?.messageGroups ?? []) { MessageGroupView(group: $0) } } }
        .defaultScrollAnchor(.bottom)
        .safeAreaInset(edge: .bottom) { MessageComposer(conversation: selected) }
        .navigationTitle(selected?.title ?? "")
}
```

```html
<div class="ex-mac has-list">
  <nav class="ex-mac-sidebar" aria-label="导航">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">私信</span><span class="dn-sidebar-count">1</span></a>
  </nav>
  <div class="ex-mac-col">
    <a class="dn-dm-row" href="#" aria-current="true"><span class="dn-entry-avatar" aria-hidden="true">周</span><span class="dn-dm-name">周舟</span><span class="dn-dm-time">14:06</span><span class="dn-dm-last">好，那周五见</span></a>
    <a class="dn-dm-row is-unread" href="#"><span class="dn-entry-avatar" aria-hidden="true">沈</span><span class="dn-dm-name">沈遥</span><span class="dn-dm-time">11:20</span><span class="dn-dm-last">照片发你了</span><span class="dn-dot" aria-label="未读"></span></a>
    <a class="dn-dm-row" href="#"><span class="dn-entry-avatar" aria-hidden="true">设</span><span class="dn-dm-name">设计组（5 人）</span><span class="dn-dm-time">周一</span><span class="dn-dm-last">陈澈：我先把侧边栏的稿子放上来</span></a>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">周舟</span></div>
    <div class="ex-mac-body dn-dm-scroll">
      <span class="dn-dm-when">今天 13:58</span>
      <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">评审前能先聊十分钟吗？</div></div>
      <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">周</span><div class="dn-bubble">主要是分组那一块，我觉得「外观」应该单独一组<a class="dn-entry-link" href="#">设置页的交互稿周五评审，欢迎来挑刺。<span>林一的帖子</span></a></div></div>
      <div class="dn-msg is-mine"><div class="dn-bubble">可以，周五上午十点？</div></div>
      <span class="dn-dm-status">已读</span>
      <p class="dn-dm-typing">周舟正在输入</p>
    </div>
    <div class="ex-mac-dock"><div class="dn-composer"><textarea rows="1" aria-label="消息" placeholder="发消息给周舟"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 会话列表推入对话，顶部居中对方名字头像并连主页；输入框浮底随键盘上移。
- 长按消息出回应（心形）、回复、复制、撤回；左滑会话静音/删除；推送支持直接回复。

```swift
NavigationStack {
    List(conversations) { conversation in
        NavigationLink(value: conversation) { ConversationRow(conversation: conversation) }
            .swipeActions { Button("静音", systemImage: "bell.slash") { mute(conversation) } }
    }
    .navigationTitle("私信")
    .navigationDestination(for: Conversation.self) { conversation in
        ScrollView { LazyVStack(spacing: 2) { ForEach(conversation.messageGroups) { MessageGroupView(group: $0) } } }
            .defaultScrollAnchor(.bottom)
            .safeAreaInset(edge: .bottom) { MessageComposer(conversation: conversation) }
            .toolbar { ToolbarItem(placement: .principal) { PersonTitle(person: conversation.other) } }
    }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-ios-nav-title">周舟</span><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <div class="dn-dm-scroll ex-dm-phone">
        <span class="dn-dm-when">今天 13:58</span>
        <div class="dn-msg"><span class="is-spacer"></span><div class="dn-bubble">评审前能先聊十分钟吗？</div></div>
        <div class="dn-msg"><span class="dn-entry-avatar" aria-hidden="true">周</span><div class="dn-bubble">主要是分组那一块，我觉得「外观」应该单独一组<a class="dn-entry-link" href="#">设置页的交互稿周五评审，欢迎来挑刺。<span>林一的帖子</span></a></div></div>
        <div class="dn-msg is-mine"><div class="dn-bubble">可以，周五上午十点？</div></div>
        <span class="dn-dm-status">已读</span>
        <p class="dn-dm-typing">周舟正在输入</p>
      </div>
    </div>
    <div class="ex-ios-dock"><div class="dn-composer"><button class="dn-icon-button" type="button" aria-label="添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><textarea rows="1" aria-label="消息" placeholder="发消息"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 暂无私信 | [空状态](../../../deernova-style/references/components/empty-state.md)「给关注的人发一条私信」+「新私信」 |
| 发送中、失败 | 发送中淡一档；失败旁显 `danger` 图标、「没有发出去」+「重试」 |
| 消息请求 | 顶显「周舟还没有关注你」，底放「接受」「删除」「屏蔽」，接受前不可回 |
| 撤回 | 原位灰字「你撤回了一条消息」（2 分钟内） |
| 被屏蔽 | 输入框换「你不能给这个账号发私信」 |
| 群聊 | 对方每组首条上写名字；顶栏显「设计组（5 人）」 |

## 不要

- 自己气泡用彩色渐变，或每条挂时间和双对勾。
- 陌生人来信混进主会话列表。
- 「正在输入」用跳动三点占整只气泡。
- 发送失败只放红点不给重试。
- 混淆删除、屏蔽、举报、静音，或删除时不说明只删己方。

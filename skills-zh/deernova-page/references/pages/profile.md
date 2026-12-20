# 个人主页

人在社区里的主页：身份、发过的内容与关注状态。看别人主操作为「关注」，看自己为「编辑资料」。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 头部 | 头像、名字、账号、简介、所在地、链接、加入时间、关注与被关注数 | 是 |
| 主操作 | 看别人：「关注」（悬停已关注变「取消关注」）+「私信」；看自己：「编辑资料」。「更多」收分享、屏蔽、举报 | 是 |
| 关系 | 互关标「关注了你」；共同关注写「林一、周舟也关注了他」 | 有时 |
| 分栏 | 帖子、回复、视频、喜欢（「喜欢」仅自己可见） | 是 |
| 置顶 | 帖子栏首条标「置顶」 | 否 |
| 内容 | 帖子与回复同[图文信息流](feed.md)；视频为三列竖图网格，左下写播放次数 | 是 |

- **不做名片海报。** 无大封面、渐变底或徽章墙，用字号分层次。
- **`content-max` 单栏。** 与信息流等宽，点进后视线不跳。
- **数字可点。** 半粗数字配 `ink-secondary` 标签，点开看名单。
- **可点文本用靛青。** 简介链接、@、# 用 `link`；元信息用间距隔开，不用「·」。
- **自看与他看一致。** 自己看只多「编辑资料」「喜欢」与「以访客身份查看」，不另做「个人中心」。

## 网页

头像与帖子写法同[图文信息流](feed.md)，窄屏规则见本节末。

```css
.dn-profile { max-width: var(--content-max); margin-inline: auto; }
.dn-profile-head { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--space-4); align-items: start; padding: var(--space-4) 0; }
.dn-profile-avatar { display: grid; place-items: center; width: calc(var(--button-height-md) * 2); height: calc(var(--button-height-md) * 2); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-semibold) var(--type-title-size)/1 var(--font-sans); }
.dn-profile-name { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin: 0; font: var(--type-title); }
.dn-profile-handle { margin: 0; color: var(--ink-tertiary); font: var(--type-callout); }
.dn-profile-actions { display: flex; gap: var(--gap-stack); }
.dn-profile-bio { grid-column: 1 / -1; margin: 0; color: var(--ink); font: var(--type-body); }
.dn-profile-bio a { color: var(--link); text-decoration: none; }
.dn-profile-meta { display: flex; flex-wrap: wrap; grid-column: 1 / -1; gap: var(--space-1) var(--space-4); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-profile-meta > span { display: inline-flex; align-items: center; gap: var(--space-1); }
.dn-profile-meta .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-profile-meta a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--link); text-decoration: none; }
.dn-profile-stats { display: flex; gap: var(--space-5); grid-column: 1 / -1; margin-block: calc(var(--space-2) * -1); }
.dn-profile-stats a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-profile-stats b { margin-right: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); font-variant-numeric: tabular-nums; }
.dn-profile-mutual { grid-column: 1 / -1; margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-profile .dn-panel-tabs { height: auto; padding: var(--space-2) 0; }
.dn-pinned { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-pinned .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-video-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; margin-top: var(--space-3); }
.dn-video-tile { position: relative; display: block; aspect-ratio: 9 / 16; overflow: hidden; background: var(--surface-sunken); }
.dn-video-tile > img { width: 100%; height: 100%; object-fit: cover; }
.dn-video-tile > span { position: absolute; left: var(--space-2); bottom: var(--space-2); display: inline-flex; align-items: center; gap: 2px; padding: 2px var(--space-1); border-radius: var(--radius-xs); background: var(--scrim); color: var(--knob); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-video-tile .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
/* Narrow: the actions drop under the bio, 关注 filling the row with 私信 and 更多 beside it. */
@media (max-width: 760px) {
  .dn-profile-head { grid-template-columns: auto minmax(0, 1fr); align-items: center; }
  .dn-profile-actions { order: 1; grid-column: 1 / -1; }
  .dn-profile-actions > .dn-button:last-child { order: -1; flex: 1; }
  .dn-profile-actions > .dn-icon-button { order: 1; }
  .dn-profile .dn-panel-tabs { position: sticky; top: calc(var(--space-6) * -1); z-index: var(--z-sticky); background: var(--canvas); }
}
```

访客视角：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>首页</button></header>
    <div class="dn-app-content">
      <div class="dn-profile">
        <div class="dn-profile-head">
          <span class="dn-profile-avatar" aria-hidden="true">沈</span>
          <div><h2 class="dn-profile-name">沈遥<span class="dn-tag">关注了你</span></h2><p class="dn-profile-handle">@shenyao</p></div>
          <div class="dn-profile-actions"><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-button" type="button">私信</button><button class="dn-button is-primary" type="button">关注</button></div>
          <p class="dn-profile-bio">拍野生动物，偶尔写字。这一季在 <a href="#">#东北雪原</a>，和 <a href="#">@林一</a> 一起。</p>
          <div class="dn-profile-meta"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg>杭州</span><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg><a href="#">shenyao.photo</a></span><span>2023 年 4 月加入</span></div>
          <div class="dn-profile-stats"><a href="#"><b>368</b>关注</a><a href="#"><b>1.2 万</b>被关注</a></div>
          <p class="dn-profile-mutual">林一、周舟也关注了她</p>
        </div>
        <div class="dn-panel-tabs" role="tablist" aria-label="内容">
          <button type="button" role="tab" aria-selected="true" id="ex-profile-posts-tab" aria-controls="ex-profile-posts-tab-panel">帖子</button>
          <button type="button" role="tab" aria-selected="false">回复</button>
          <button type="button" role="tab" aria-selected="false">视频</button>
        </div>
        <div role="tabpanel" id="ex-profile-posts-tab-panel" aria-labelledby="ex-profile-posts-tab">
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">沈</span>
            <div>
              <span class="dn-pinned"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pin"/></svg>置顶</span>
              <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">10月3日</span></div>
              <p class="dn-entry-text">今年冬天的计划：在雪原上等一头麋鹿回头。拍到了就发在这里。</p>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，86"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>86</button><button class="dn-entry-action" type="button" aria-label="转发，41"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>41</button><button class="dn-entry-action" type="button" aria-label="喜欢，2,310"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>2,310</button><button class="dn-entry-action is-end" type="button" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">沈</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">2 小时</span><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">早上六点的雪原，它走了二十分钟才发现我。完整的视频放在主页的视频栏。</p>
              <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="雪原上的麋鹿"></div>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，128"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>128</button><button class="dn-entry-action" type="button" aria-label="转发，64"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>64</button><button class="dn-entry-action" type="button" aria-label="喜欢，8,902"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>8,902</button><button class="dn-entry-action is-end" type="button" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </div>
</div>
```

自己主页（「编辑资料」、私密「喜欢」栏与三列视频网格）：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>我</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-profile">
        <div class="dn-profile-head">
          <span class="dn-profile-avatar" aria-hidden="true">林</span>
          <div><h2 class="dn-profile-name">林一</h2><p class="dn-profile-handle">@linyi</p></div>
          <div class="dn-profile-actions"><button class="dn-button" type="button">编辑资料</button></div>
          <p class="dn-profile-bio">做 Acme 的设计。周末去山里走路，路线发在 <a href="#">#周末去哪儿</a>。</p>
          <div class="dn-profile-meta"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg>杭州</span><span>2022 年 9 月加入</span></div>
          <div class="dn-profile-stats"><a href="#"><b>212</b>关注</a><a href="#"><b>3,480</b>被关注</a></div>
        </div>
        <div class="dn-panel-tabs" role="tablist" aria-label="内容">
          <button type="button" role="tab" aria-selected="false">帖子</button>
          <button type="button" role="tab" aria-selected="false">回复</button>
          <button type="button" role="tab" aria-selected="true" id="ex-profile-video-tab" aria-controls="ex-profile-video-tab-panel">视频</button>
          <button type="button" role="tab" aria-selected="false">喜欢</button>
        </div>
        <div role="tabpanel" id="ex-profile-video-tab-panel" aria-labelledby="ex-profile-video-tab" class="dn-video-grid">
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="雪原上的麋鹿" style="object-position: 30% 20%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>8.6 万</span></a>
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-light.png" alt="茶田里的小路" style="object-position: 60% 40%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>1.2 万</span></a>
          <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="清晨的树林" style="object-position: 90% 70%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>3,402</span></a>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 头像保持 `is-xl`，操作行落到简介下方（关注占满行）；分栏吸顶；视频仍三列。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 内容区推入带返回，内容居中、宽 `content-max`；工具栏中间放分栏分段控件，关注/私信留头部；右键出复制、屏蔽、举报。

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space4) {
        ProfileHeader(user: user)
        switch tab {
        case .posts: ForEach(user.posts) { PostRow(post: $0) }
        case .videos: LazyVGrid(columns: Array(repeating: GridItem(spacing: 2), count: 3), spacing: 2) { ForEach(user.videos) { VideoTile(video: $0) } }
        default: EmptyView()
        }
    }
    .frame(maxWidth: Deernova.contentMax).frame(maxWidth: .infinity)
}
.toolbar { ToolbarItem(placement: .principal) { Picker("内容", selection: $tab) { ProfileTabs(isMe: user.isMe) }.pickerStyle(.segmented) } }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="导航">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">我</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">林一</span><div class="dn-segmented" role="group" aria-label="内容"><button type="button" aria-pressed="true">帖子</button><button type="button" aria-pressed="false">视频</button><button type="button" aria-pressed="false">喜欢</button></div></div>
    <div class="ex-mac-body dn-profile">
      <div class="dn-profile-head">
        <span class="dn-profile-avatar" aria-hidden="true">林</span>
        <div><h2 class="dn-profile-name">林一</h2><p class="dn-profile-handle">@linyi</p></div>
        <div class="dn-profile-actions"><button class="dn-button" type="button">编辑资料</button></div>
        <p class="dn-profile-bio">做笔记应用的设计。周末在山里。写过 <a href="#">#设计复盘</a> 和 <a href="#">#深色主题</a>。</p>
        <div class="dn-profile-stats"><a href="#"><b>212</b>关注</a><a href="#"><b>3,480</b>被关注</a></div>
      </div>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">林</span><div><div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-entry-meta">昨天</span></div><p class="dn-entry-text">设置页的交互稿周五评审，欢迎来挑刺。</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">林</span><div><div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-entry-meta">周二</span></div><p class="dn-entry-text">0.4.0 发布：按钮按下时会轻轻一缩，深色主题的对比度也重新调过。</p></div></article>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 点头像推入，顶放返回和「更多」，滚时名字进栏中间；简介下放满宽「关注」+「私信」。
- 分栏分段控件吸顶；点视频进[短视频流](video-feed.md)从该条起播。

```swift
ScrollView {
    LazyVStack(alignment: .leading, spacing: Deernova.space4, pinnedViews: .sectionHeaders) {
        ProfileHeader(user: user)
        Section { ProfileContent(user: user, tab: tab) } header: { Picker("内容", selection: $tab) { ProfileTabs(isMe: user.isMe) }.pickerStyle(.segmented).background(.bar) }
    }
    .padding(.horizontal, Deernova.pageMargin)
}
.navigationTitle(user.name).navigationBarTitleDisplayMode(.inline)
.toolbar { Menu("更多", systemImage: "ellipsis") { ProfileMenu(user: user) } }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <div class="dn-profile-head">
        <span class="dn-profile-avatar" aria-hidden="true">沈</span>
        <div><h2 class="dn-profile-name">沈遥</h2><p class="dn-profile-handle">@shenyao</p></div>
        <span></span>
        <p class="dn-profile-bio">拍野生动物，偶尔写字。这一季在 <a href="#">#东北雪原</a>。</p>
        <div class="dn-profile-stats"><a href="#"><b>368</b>关注</a><a href="#"><b>1.2 万</b>被关注</a></div>
        <div class="dn-profile-actions ex-profile-actions"><button class="dn-button is-primary" type="button">关注</button><button class="dn-button" type="button">私信</button></div>
      </div>
      <div class="dn-segmented" role="group" aria-label="内容"><button type="button" aria-pressed="false">帖子</button><button type="button" aria-pressed="true">视频</button><button type="button" aria-pressed="false">回复</button></div>
      <div class="dn-video-grid">
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="雪原上的麋鹿" style="object-position: 30% 20%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>8.6 万</span></a>
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-light.png" alt="茶田里的小路" style="object-position: 60% 40%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>1.2 万</span></a>
        <a class="dn-video-tile" href="#"><img src="assets/examples/halftone-dark.png" alt="清晨的树林" style="object-position: 90% 70%"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>3,402</span></a>
      </div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 暂无帖子 | 看别人：灰字「沈遥还没有发过帖子」；看自己：[空状态](../../../deernova-style/references/components/empty-state.md)「发第一条帖子」+「发布」 |
| 私密账号 | 头部照常，内容写「这个账号只给关注的人看」，按钮变「申请关注」→「已申请」 |
| 已屏蔽对方 | 头部照常，写「你屏蔽了沈遥」+「取消屏蔽」，隐藏内容 |
| 被对方屏蔽 | 仅显名字和账号，写「你看不到这个账号的内容」，无关注 |
| 账号不存在 | 按[整页错误](error.md)：「这个账号不存在」加搜索框 |
| 取消关注 | 悬停「已关注」变「取消关注」，点击即生效并给「撤销」，不弹窗 |

## 不要

- 铺大封面图、渐变底，或一排彩色认证与等级徽章。
- 把关注、获赞、作品数做成大号统计卡片。
- 自己主页另做塞满设置、钱包、草稿的「个人中心」。
- 名字、所在地、加入时间用「·」串行。
- 取消关注弹确认窗，或关注后弹「关注成功」。

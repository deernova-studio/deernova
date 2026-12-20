# 图文信息流

按时间刷新的短内容流（文字、图片、链接），可回复、转发、喜欢。读得舒服、不丢位置，且随时能停下。全屏竖屏短视频见[短视频流](video-feed.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 导航 | 首页、搜索、通知、私信、收藏、个人主页；「发布」放最底（宽屏顶部有写帖框时不重复放） | 是 |
| 顶栏 | 「首页」及来源切换：为你推荐、关注 | 是 |
| 发布框 | 最上一行：头像 +「写点什么」，点进展开；发后排第一条 | 是 |
| 新内容提示 | 顶部浮出「12 条新内容」，点击才插入并回顶 | 是 |
| 帖子 | 大档[头像](../../../deernova-style/references/components/avatar.md)、名字、账号、时间、正文、图或链接卡、操作行与计数 | 是 |
| 侧栏 | 宽屏右侧：搜索、正在讨论、可能认识的人、页脚 | 否 |

- **一栏居中 `content-max`。** 帖子间用细线分隔，不装卡片。
- **不自动插新帖。** 新内容收进顶部提示；刷新、返回、切标签保持原位置。
- **头像是唯一大图形。** 名字 `weight-medium` 墨色，账号与时间 `ink-tertiary` 用间距隔开，不用「·」。
- **可点文本用靛青。** @、# 和链接用 `link`，其余均为墨色。
- **操作行保持轻。** 五个等距操作，喜欢变实心墨色心形，无彩色动效；计数缩写（「1.2 万」），精确数字放悬停提示。
- **图片保比例。** 单图最高不超屏高六成，2–4 张成网格进[图片查看器](gallery.md)；超 8 行折叠为「展开」。
- **页脚可到达。** 无限加载时把关于、帮助、隐私放侧栏底部。

## 网页

桌面与窄屏共用写法，窄屏规则见本节末。

```css
.dn-feed-page { display: grid; grid-template-columns: minmax(0, var(--content-max)) 240px; justify-content: center; align-items: start; gap: var(--space-8); }
.dn-feed { position: relative; min-width: 0; }
.dn-feed-new { position: sticky; top: var(--space-3); z-index: 1; display: flex; justify-content: center; padding: var(--space-3) 0 0; pointer-events: none; }
.dn-feed-new > .dn-button { box-shadow: var(--shadow-float); pointer-events: auto; }
.dn-feed-compose { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--space-3); padding: var(--space-3) 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-feed-compose > input { min-width: 0; padding: 0; border: 0; background: transparent; color: var(--ink); font: var(--type-body); outline: none; }
.dn-feed-compose > input::placeholder { color: var(--ink-tertiary); }
.dn-entry { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--space-3); padding: var(--space-4) 0 var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
.dn-entry-avatar { display: grid; place-items: center; width: var(--button-height-md); height: var(--button-height-md); border-radius: var(--radius-full); background: var(--fill-selected); color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/1 var(--font-sans); }
.dn-entry-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--space-2); }
.dn-entry-name { color: var(--ink); font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-entry-meta { color: var(--ink-tertiary); font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-entry-head > .dn-icon-button { margin-left: auto; }
.dn-entry-text { margin: 2px 0 0; color: var(--ink); font: var(--type-body); }
.dn-entry-text a { color: var(--link); text-decoration: none; }
.dn-entry-media { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; margin-top: var(--space-3); overflow: hidden; border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); }
.dn-entry-media > img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }
.dn-entry-media > img:only-child { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
.dn-entry-link { display: grid; gap: 2px; margin-top: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--card-radius); color: var(--ink); text-decoration: none; }
.dn-entry-link > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-entry-actions { display: flex; gap: var(--space-10); margin: var(--space-2) calc(var(--space-2) * -1) 0; }
.dn-entry-action.is-end { margin-left: auto; }
.dn-entry-action { display: inline-flex; align-items: center; gap: var(--gap-inline); height: var(--button-height-md); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-full); background: transparent; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-footnote-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; cursor: pointer; }
@media (hover: hover) { .dn-entry-action:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-entry-action[aria-pressed="true"] { color: var(--ink); }
.dn-entry-action[aria-pressed="true"] .dn-icon { fill: currentColor; }
.dn-feed-aside { position: sticky; top: var(--space-3); display: grid; gap: var(--space-5); }
.dn-feed-aside h3 { margin: 0 0 var(--space-2); font: var(--type-headline); }
.dn-trends { display: grid; gap: var(--space-3); margin: 0; padding: 0; list-style: none; }
.dn-trends a { display: grid; color: var(--link); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); text-decoration: none; }
.dn-trends a > span { color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-feed-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--space-3); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-feed-foot > a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: inherit; text-decoration: none; }
/* Narrow-only: the bottom row of destinations and the round compose button. */
.dn-feed-main { position: relative; }
.dn-feed-tabs, .dn-feed-fab { display: none; }
.dn-feed-tabs { flex: none; justify-content: space-around; padding: var(--space-1) var(--page-margin) env(safe-area-inset-bottom); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-feed-tabs > a { position: relative; display: grid; place-items: center; width: var(--hit-min); height: var(--hit-min); color: var(--ink-tertiary); }
.dn-feed-tabs > a[aria-current="page"] { color: var(--ink); }
.dn-feed-tabs .dn-badge { position: absolute; top: 2px; left: calc(50% + 2px); }
.dn-feed-fab { position: absolute; right: var(--page-margin); bottom: calc(var(--hit-min) + var(--space-6) + env(safe-area-inset-bottom)); z-index: var(--z-sticky); place-items: center; width: 52px; height: 52px; border: 0; border-radius: var(--radius-full); background: var(--ink); color: var(--canvas); box-shadow: var(--shadow-float); cursor: pointer; }
@media (max-width: 1120px) {
  .dn-feed-page { grid-template-columns: minmax(0, var(--content-max)); }
  .dn-feed-aside { display: none; }
}
@media (max-width: 760px) {
  .dn-feed-compose { display: none; }
  .dn-entry-actions { gap: var(--gap-stack); margin-inline: calc(var(--space-1) * -1); }
  .dn-entry-action { padding: 0 var(--space-1); }
  .dn-feed-tabs { display: flex; }
  .dn-feed-fab { display: grid; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <nav class="dn-sidebar" aria-label="导航">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span><span class="dn-sidebar-count">3</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">私信</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">我</span></a>
    </div>
  </nav>
  <div class="dn-app-main dn-feed-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>首页</span></h2>
      <div class="dn-toolbar-actions"><div class="dn-segmented" role="group" aria-label="来源"><button type="button" aria-pressed="true">为你推荐</button><button type="button" aria-pressed="false">关注</button></div></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-feed-page">
        <div class="dn-feed">
          <div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">林</span><input type="text" placeholder="写点什么" aria-label="写点什么"><button class="dn-button is-primary is-sm" type="button" disabled>发布</button></div>
          <div class="dn-feed-new"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-up"/></svg>12 条新内容</button></div>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">周</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">@zhouzhou</span><span class="dn-entry-meta">12 分钟</span><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">改版第二周的数据出来了：找不到「归档」的人从 5/7 降到 1/7。把它挪到侧边栏底部这件事，比我们想的重要得多。<a href="#">#设计复盘</a></p>
              <a class="dn-entry-link" href="#">更新记录：0.4.0<span>example.com</span></a>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="转发，8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="喜欢，132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button><button class="dn-entry-action is-end" type="button" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
          <article class="dn-entry">
            <span class="dn-entry-avatar" aria-hidden="true">沈</span>
            <div>
              <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">@shenyao</span><span class="dn-entry-meta">1 小时</span><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
              <p class="dn-entry-text">周末在龙井村走了一圈，九点前到人还很少。谢谢 <a href="#">@林一</a> 推荐的路线。</p>
              <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="龙井村的茶田"></div>
              <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，6"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>6</button><button class="dn-entry-action" type="button" aria-label="转发，2"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>2</button><button class="dn-entry-action" type="button" aria-pressed="false" aria-label="喜欢，1.2 万"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>1.2 万</button><button class="dn-entry-action is-end" type="button" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
            </div>
          </article>
        </div>
        <aside class="dn-feed-aside" aria-label="侧栏">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索" aria-label="搜索"></label>
          <section>
            <h3>正在讨论</h3>
            <ul class="dn-trends">
              <li><a href="#">#设计复盘<span>1,284 条</span></a></li>
              <li><a href="#">#周末去哪儿<span>862 条</span></a></li>
              <li><a href="#">#深色主题<span>311 条</span></a></li>
            </ul>
          </section>
          <nav class="dn-feed-foot" aria-label="页脚"><a href="#">关于</a><a href="#">帮助</a><a href="#">隐私</a><span>© 2026 Acme</span></nav>
        </aside>
      </div>
    </div>
    <button class="dn-feed-fab" type="button" aria-label="发布"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <nav class="dn-feed-tabs" aria-label="导航">
      <a href="#" aria-current="page" aria-label="首页"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></a>
      <a href="#" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></a>
      <a href="#" aria-label="通知，3 条新的"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-badge" aria-hidden="true">3</span></a>
      <a href="#" aria-label="私信"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg></a>
      <a href="#" aria-label="我"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></a>
    </nav>
  </div>
</div>
```

### 窄屏和手机浏览器

- 去侧栏，导航落底成 `dn-feed-tabs`，「发布」变成右下角 `dn-feed-fab`。
- 信息流满宽留 `page-margin`；头像保持 `is-lg`；顶栏下滚收起。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 两栏：系统侧边栏 + 居中 `content-max` 信息流；工具栏分段控件切来源（⌘N 发布、⌘R 刷新）。
- 键盘浏览：`J`/`K` 上下一条，`L` 喜欢，`R` 回复，选中行用 `fill-selected`。

```swift
NavigationSplitView {
    List(selection: $section) { ForEach(Section.allCases) { Label($0.title, systemImage: $0.symbol) } }
} detail: {
    ScrollViewReader { proxy in
        List(feed.posts) { PostRow(post: $0).frame(maxWidth: Deernova.contentMax) }
            .listStyle(.plain)
            .overlay(alignment: .top) { if feed.newCount > 0 { NewPostsButton(count: feed.newCount) { feed.insertNew(); proxy.scrollTo(feed.posts.first?.id) } } }
    }
    .toolbar {
        ToolbarItem(placement: .principal) { Picker("来源", selection: $source) { Text("为你推荐").tag(Source.forYou); Text("关注").tag(Source.following) }.pickerStyle(.segmented) }
        ToolbarItem { Button("发布", systemImage: "square.and.pencil", action: compose).keyboardShortcut("n") }
    }
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="导航">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span><span class="dn-sidebar-count">3</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">私信</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">首页</span><div class="dn-segmented" role="group" aria-label="来源"><button type="button" aria-pressed="true">为你推荐</button><button type="button" aria-pressed="false">关注</button></div></div>
    <div class="ex-mac-body">
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">周</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">12 分钟</span></div>
          <p class="dn-entry-text">找不到「归档」的人从 5/7 降到 1/7。<a href="#">#设计复盘</a></p>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="转发，8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="喜欢，132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
        </div>
      </article>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">沈</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">1 小时</span></div>
          <p class="dn-entry-text">周末在龙井村走了一圈，九点前到人还很少。谢谢 <a href="#">@林一</a> 推荐的路线。</p>
          <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="龙井村的茶田"></div>
        </div>
      </article>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 底部系统标签栏 + 旁侧独立玻璃发布按钮；顶部「为你推荐 / 关注」可左右滑切换。
- 下滚收起栏位，仅手动下拉刷新；长按帖子出复制、不感兴趣、屏蔽、举报。

```swift
TabView {
    Tab("首页", systemImage: "house") {
        NavigationStack {
            List(feed.posts) { PostRow(post: $0) }
                .listStyle(.plain)
                .refreshable { await feed.reload() }
                .safeAreaInset(edge: .top) { SourcePicker(source: $source) }
        }
    }
    Tab("搜索", systemImage: "magnifyingglass", role: .search) { SearchView() }
    Tab("通知", systemImage: "bell") { NotificationsView() }.badge(3)
    Tab("我", systemImage: "person") { ProfileView() }
}
.tabBarMinimizeBehavior(.onScrollDown)
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="dn-segmented" role="group" aria-label="来源"><button type="button" aria-pressed="true">为你推荐</button><button type="button" aria-pressed="false">关注</button></div>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">周</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">12 分钟</span></div>
          <p class="dn-entry-text">找不到「归档」的人从 5/7 降到 1/7，比我们想的重要得多。<a href="#">#设计复盘</a></p>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，24"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>24</button><button class="dn-entry-action" type="button" aria-label="转发，8"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg>8</button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="喜欢，132"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>132</button></div>
        </div>
      </article>
      <article class="dn-entry">
        <span class="dn-entry-avatar" aria-hidden="true">沈</span>
        <div>
          <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">1 小时</span></div>
          <p class="dn-entry-text">周末在龙井村走了一圈，九点前到人还很少。</p>
          <div class="dn-entry-media"><img src="assets/examples/halftone-light.png" alt="龙井村的茶田"></div>
        </div>
      </article>
    </div>
    <div class="ex-ios-dock">
      <div class="dn-glass dn-glass-group" role="group" aria-label="标签栏">
        <button class="dn-glass-button" type="button" aria-label="首页" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="通知"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="我"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></button>
      </div>
      <button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="发布"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg></button>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 未关注任何人 | [空状态](../../../deernova-style/references/components/empty-state.md)「关注几个人，他们的新帖会出现在这里」，下附推荐人选与「关注」 |
| 加载与失败 | 末尾放两三条[骨架](../../../deernova-style/references/components/skeleton.md)；失败原位显「没有加载出来」加「重试」 |
| 有新内容 | 顶部浮「12 条新内容」，不挪动当前阅读位置 |
| 帖子被删除 | 原位灰字「这条内容已被作者删除」，保留串中占位 |
| 不适图片 | 模糊并覆「可能令人不适」加「查看」，不整条隐藏 |
| 离线 | 顶部[横幅](../../../deernova-style/references/components/banner.md)「现在没有网络，显示的是之前的内容」；新帖排队联网发送 |

## 不要

- 自动把新帖插到顶部推走阅读位置，或返回时跳回页首。
- 帖子包进带阴影的卡片并留大空隙。
- 计数精确到个位（「12,384」），或喜欢变红放烟花。
- 名字、账号、时间用「·」串行，或堆一排彩色认证徽章。
- 广告不标「推广」混充普通帖子。
- 无限加载让页脚永远够不着。

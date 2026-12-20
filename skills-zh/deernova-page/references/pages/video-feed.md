# 短视频流

竖屏视频单条满屏，上下滑切换。界面退到边上：文案压底，操作竖排右侧，开评论不中断播放。图文信息流见[图文信息流](feed.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 视频 | 9:16 竖屏单条；滑动、滚轮或方向键切换并预加载下条 | 是 |
| 来源 | 顶部居中：关注、推荐 | 是 |
| 作者与文案 | 压底：头像、名字、「关注」；最多两行文案（点开看全），# 与 @ 用靛青；末行声音来源 | 是 |
| 操作列 | 右侧竖排：喜欢、评论、收藏、分享，数字在图标下 | 是 |
| 进度 | 底边 2px 线，拖动显示时间 | 是 |
| 声音 | 网页默认静音，左上角「打开声音」，开启后延续 | 网页 |
| 评论 | 桌面右侧开栏，手机底部升起半屏 sheet，视频续播 | 是 |

- **固定深色。** 根元素写 `data-theme="dark"`，避免白边抢戏。
- **轻遮罩保可读性。** 上浅下深（到 88% `canvas`）纯为字迹清晰，不加装饰。
- **纯图标与数字。** `fill-selected` 圆底；喜欢变实心，不变红无特效；计数缩写（「1.2 万」）。
- **评论不打断播放。** 视频让出位置继续播，关闭后无缝复原。
- **键盘与按钮并存。** 网页支持 `↑`/`↓`、空格暂停、`M` 静音，并配上下按钮。
- **可停下。** 看满 40 分钟插一屏「已经看了 40 分钟」，给「继续」和「休息一下」。

## 网页

桌面与窄屏写法如下，头像同[图文信息流](feed.md)。

```css
.dn-reels { display: grid; grid-template-columns: minmax(0, 1fr) auto; flex: 1; min-height: 0; gap: var(--space-4); padding: var(--space-4) var(--space-6); background: var(--canvas); color: var(--ink); }
.dn-reels-stage { display: flex; justify-content: center; align-items: flex-end; gap: var(--space-4); height: 100%; min-height: 0; }
.dn-reel { position: relative; height: 100%; aspect-ratio: 9 / 16; overflow: hidden; border-radius: var(--card-radius); background: var(--surface-sunken); }
.dn-reel > :is(img, video) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.dn-reel::before { content: ""; position: absolute; inset: 0 0 auto; z-index: 1; height: 22%; background: linear-gradient(color-mix(in srgb, var(--canvas) 70%, transparent), transparent); pointer-events: none; }
.dn-reel::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, color-mix(in srgb, var(--canvas) 88%, transparent) 75%); pointer-events: none; }
.dn-reel-tabs { position: absolute; top: var(--space-2); left: 0; right: 0; z-index: 2; display: flex; justify-content: center; gap: var(--space-5); font: var(--weight-medium) var(--type-body-size)/1 var(--font-sans); }
.dn-reel-tabs a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); text-decoration: none; }
.dn-reel-tabs a[aria-current="page"] { color: var(--ink); }
.dn-reel-mute { position: absolute; top: var(--space-3); left: var(--space-3); z-index: 1; }
.dn-reel-info { position: absolute; left: var(--space-4); right: var(--space-4); bottom: var(--space-5); z-index: 1; display: grid; gap: var(--space-1); }
.dn-reel-author { display: flex; align-items: center; gap: var(--space-2); font: var(--weight-semibold) var(--type-body-size)/var(--type-body-line) var(--font-sans); }
.dn-reel-caption { display: -webkit-box; margin: 0; overflow: hidden; font: var(--type-callout); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-reel-caption a { color: var(--link); text-decoration: none; white-space: nowrap; }
.dn-reel-sound { display: flex; align-items: center; gap: var(--space-1); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-reel-sound > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-reel-progress { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; height: 2px; background: var(--fill-selected); }
.dn-reel-progress > i { display: block; height: 100%; background: var(--ink); }
.dn-reel-side { display: grid; justify-items: center; gap: var(--space-4); padding-bottom: var(--space-5); }
.dn-reel-action { display: grid; justify-items: center; gap: var(--space-1); padding: 0; border: 0; background: none; color: var(--ink); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; cursor: pointer; }
.dn-reel-action > span { display: grid; place-items: center; width: 44px; height: 44px; border-radius: var(--radius-full); background: var(--fill-selected); }
.dn-reel-action .dn-icon { width: var(--icon-size-lg); height: var(--icon-size-lg); }
.dn-reel-action[aria-pressed="true"] .dn-icon { fill: currentColor; }
.dn-reel > .dn-reel-side { position: absolute; right: var(--space-3); bottom: var(--space-12); z-index: 1; padding: 0; }
.dn-reel > .dn-reel-side ~ .dn-reel-info { right: 72px; }
.dn-reels-nav { display: grid; align-content: center; gap: var(--space-2); }
.dn-reel.is-full { width: 100%; height: 100%; aspect-ratio: auto; border-radius: 0; }
.dn-comments { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-comments-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: var(--space-2); border-bottom: var(--stroke-line) solid var(--line); font: var(--type-headline); }
.dn-comments ul { flex: 1; min-height: 0; overflow-y: auto; margin: 0; padding: 0; list-style: none; }
.dn-comment { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--space-2); padding: var(--space-3) 0; font: var(--type-callout); }
.dn-comment b { display: block; color: var(--ink-secondary); font: var(--type-footnote); }
.dn-comment-like { display: grid; justify-items: center; color: var(--ink-tertiary); font: var(--type-caption); }
/* Narrow: the video fills the screen; the actions sit on it, bottom right; the source tabs sit on its top. */
.dn-reels-stage > .dn-reel > .dn-reel-tabs { display: none; }
@media (max-width: 760px) {
  .dn-reels { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0; }
  .dn-reels-nav { display: none; }
  .dn-reels-stage { position: relative; display: block; }
  .dn-reels-stage > .dn-reel { width: 100%; aspect-ratio: auto; border-radius: 0; }
  .dn-reels-stage > .dn-reel > .dn-reel-tabs { display: flex; }
  .dn-reels-stage > .dn-reel-side { position: absolute; right: var(--space-3); bottom: var(--space-8); z-index: 1; padding: 0; }
  .dn-reels-stage .dn-reel-info { right: 72px; }
  .dn-reels-stage .dn-reel-mute { left: auto; right: var(--space-3); }
  .dn-reels-stage .dn-reel-tabs { top: var(--space-1); }
}
```

```html
<div class="dn-app ex-page is-tall" data-theme="dark">
  <nav class="dn-sidebar" aria-label="导航">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">推荐</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">关注</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg><span class="dn-sidebar-label">收藏</span></a>
    </div>
  </nav>
  <div class="dn-app-main">
    <div class="dn-reels">
      <div class="dn-reels-stage">
        <div class="dn-reel">
          <img src="assets/examples/halftone-dark.png" alt="一头麋鹿在雪地里走">
          <nav class="dn-reel-tabs" aria-label="来源"><a href="#" aria-current="page">推荐</a><a href="#">关注</a></nav>
          <button class="dn-button is-sm dn-reel-mute" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mute"/></svg>打开声音</button>
          <div class="dn-reel-info">
            <div class="dn-reel-author"><span class="dn-entry-avatar" aria-hidden="true">沈</span>沈遥<button class="dn-button is-sm" type="button">关注</button></div>
            <p class="dn-reel-caption">早上六点的雪原，它走了二十分钟才发现我。<a href="#">#野生动物</a> <a href="#">#冬天</a></p>
            <span class="dn-reel-sound"><svg class="dn-icon" aria-hidden="true"><use href="#dn-volume"/></svg>原声：沈遥</span>
          </div>
          <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
        </div>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="喜欢，1.2 万"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>1.2 万</button>
          <button class="dn-reel-action" type="button" aria-label="评论，368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="收藏，905"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></span>905</button>
          <button class="dn-reel-action" type="button" aria-label="分享"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>分享</button>
        </div>
      </div>
      <div class="dn-reels-nav">
        <button class="dn-icon-button" type="button" aria-label="上一条"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-up"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="下一条"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      </div>
    </div>
    <nav class="dn-feed-tabs" aria-label="导航">
      <a href="#" aria-current="page" aria-label="推荐"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></a>
      <a href="#" aria-label="关注"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></a>
      <a href="#" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></a>
      <a href="#" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></a>
    </nav>
  </div>
</div>
```

### 窄屏和手机浏览器

- 视频满屏无圆角，操作列压右下并给左下文案留出 72 宽。
- 来源标签居中顶部；导航改用 `dn-feed-tabs`（见[图文信息流](feed.md)）；首次点屏幕开声。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- `.preferredColorScheme(.dark)` 固定深色；评论放 `.inspector` 内，打开时视频左移续播。
- 触控板、↑ ↓、空格、M 与网页相同；全屏隐藏侧栏和工具栏。

```swift
NavigationSplitView {
    List(selection: $section) { ForEach(Section.allCases) { Label($0.title, systemImage: $0.symbol) } }
} detail: {
    ScrollView(.vertical) {
        LazyVStack(spacing: 0) { ForEach(feed.videos) { ReelView(video: $0).containerRelativeFrame(.vertical) } }
            .scrollTargetLayout()
    }
    .scrollTargetBehavior(.paging)
    .inspector(isPresented: $showsComments) { CommentsView(video: feed.current) }
}
.preferredColorScheme(.dark)
```

```html
<div class="ex-mac has-inspector" data-theme="dark">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">推荐</span></div>
    <div class="ex-mac-body">
      <div class="dn-reels-stage">
        <div class="dn-reel">
          <img src="assets/examples/halftone-dark.png" alt="一头麋鹿在雪地里走">
          <div class="dn-reel-info"><div class="dn-reel-author">沈遥</div><p class="dn-reel-caption">早上六点的雪原，它走了二十分钟才发现我。<a href="#">#野生动物</a></p></div>
          <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
        </div>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="喜欢，1.2 万"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>1.2 万</button>
          <button class="dn-reel-action" type="button" aria-label="评论，368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="分享"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>分享</button>
        </div>
      </div>
    </div>
  </div>
  <aside class="ex-mac-inspector dn-comments" aria-label="评论">
    <div class="dn-comments-head">368 条评论</div>
    <ul>
      <li class="dn-comment"><span class="dn-entry-avatar" aria-hidden="true">周</span><span><b>周舟</b>它回头那一下太好了</span><span class="dn-comment-like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>86</span></li>
      <li class="dn-comment"><span class="dn-entry-avatar" aria-hidden="true">沈</span><span><b>沈遥</b>回复 林一：东北，早上六点，零下二十度。</span><span class="dn-comment-like"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>9</span></li>
    </ul>
  </aside>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 满屏铺入状态栏；单击暂停、双击喜欢（点击处轻现一次心形）、长按出倍速和「不感兴趣」。
- 评论用底部半屏 sheet；开「减弱动态效果」时停在封面加播放按钮。

```swift
ScrollView(.vertical) {
    LazyVStack(spacing: 0) {
        ForEach(feed.videos) { ReelView(video: $0).containerRelativeFrame([.horizontal, .vertical]).onTapGesture(count: 2) { like($0) } }
    }
    .scrollTargetLayout()
}
.scrollTargetBehavior(.paging)
.ignoresSafeArea()
.sheet(isPresented: $showsComments) { CommentsView(video: feed.current).presentationDetents([.medium, .large]) }
.preferredColorScheme(.dark)
```

```html
<div class="ex-device">
  <div class="ex-phone is-media" data-density="touch" data-theme="dark">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="dn-reel is-full">
        <img src="assets/examples/halftone-dark.png" alt="一头麋鹿在雪地里走">
        <nav class="dn-reel-tabs" aria-label="来源"><a href="#">关注</a><a href="#" aria-current="page">推荐</a></nav>
        <div class="dn-reel-side">
          <button class="dn-reel-action" type="button" aria-pressed="true" aria-label="喜欢，1.2 万"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></span>1.2 万</button>
          <button class="dn-reel-action" type="button" aria-label="评论，368"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></span>368</button>
          <button class="dn-reel-action" type="button" aria-label="收藏，905"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></span>905</button>
          <button class="dn-reel-action" type="button" aria-label="分享"><span><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></span>分享</button>
        </div>
        <div class="dn-reel-info">
          <div class="dn-reel-author">沈遥<button class="dn-button is-sm" type="button">关注</button></div>
          <p class="dn-reel-caption">早上六点的雪原，它走了二十分钟才发现我。<a href="#">#野生动物</a> <a href="#">#冬天</a></p>
          <span class="dn-reel-sound"><svg class="dn-icon" aria-hidden="true"><use href="#dn-volume"/></svg>原声：沈遥</span>
        </div>
        <div class="dn-reel-progress" aria-hidden="true"><i style="width: 38%"></i></div>
      </div>
    </div>
    <div class="ex-ios-dock">
      <div class="dn-glass dn-glass-group" role="group" aria-label="标签栏">
        <button class="dn-glass-button" type="button" aria-label="首页" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="消息"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg></button>
        <button class="dn-glass-button" type="button" aria-label="我"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg></button>
      </div>
      <button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="拍摄"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 下条未就绪 | 先显封面加居中 `spinner`，不黑屏 |
| 网络变慢 | 自动降画质，左上角短提示「已切到流畅」 |
| 已删或不可看 | 原位「这条视频已被作者删除」，1 秒后自动滑下一条 |
| 可能令人不适 | 封面模糊加「可能令人不适」与「仍要观看」 |
| 看了很久 | 看满 40 分钟插「已经看了 40 分钟」加「继续」「休息一下」 |
| 关注无新视频 | 「关注」显示「关注的人还没有新视频」加「去推荐里看看」 |

## 不要

- 网页开屏就出声，或每条都要重按「打开声音」。
- 操作加彩底、喜欢变红飘心，或堆贴纸、倒计时、抽奖浮层。
- 开评论就暂停或盖住视频。
- 文案无限换行或用大块深色渐变做遮罩。
- 网页只靠手势，不给键盘和按钮切换。
- 无止境连播，从不给停下来的提示。

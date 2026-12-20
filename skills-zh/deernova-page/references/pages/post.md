# 帖子详情

单条帖子的详情页：主帖、回复的上文以及下面回复串，看清谁在回谁且长讨论不迷路。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 返回、「帖子」 | 是 |
| 上文 | 若为回复，上方按序排它回复的条目并用竖线连起；超三条折成「还有 4 条」 | 有时 |
| 主帖 | 名字与账号、放大一档正文、图/链接、完整时间、可点计数、操作行 | 是 |
| 回复框 | 主帖下：自己头像 +「回复周舟」，点进展开 | 是 |
| 排序 | 「最相关」或「最新」 | 回复多时 |
| 回复 | 同[图文信息流](feed.md)；作者回复标「作者」；每条下最多露一层，其余折成「展开 3 条回复」 | 是 |
| 隐藏回复 | 低质或敏感回复折在末尾「显示更多回复」 | 否 |

- **竖线标「在回谁」。** 头像下 2px `line` 竖线连向下一头像，不用逐层缩进。
- **主帖字大一档。** 比 `type-body` 大一档，完整时间（「11月18日 14:02」）只此一处。
- **计数可点。** 半粗数字排成一行，点开看名单。
- **标出作者。** 名字旁加中性「作者」标签，作者参与的分支排前面。
- **打开停在主帖。** 有上文时主帖贴近视野顶部，上滚才看上文。

## 网页

头像、帖子、发布框写法同[图文信息流](feed.md)，窄屏规则见本节末。

```css
.dn-thread-page { max-width: var(--content-max); margin-inline: auto; }
.dn-entry.is-parent { position: relative; border-bottom: 0; }
.dn-entry.is-parent::before { content: ""; position: absolute; top: calc(var(--space-4) + 44px); bottom: calc(var(--space-2) * -1); left: 19px; width: 2px; border-radius: 1px; background: var(--line); }
.dn-thread-fold { display: flex; align-items: center; gap: var(--space-3); padding: 0 0 var(--space-2); color: var(--link); font: var(--type-callout); text-decoration: none; }
.dn-thread-fold::before { content: ""; width: 40px; height: 2px; }
.dn-focus { padding: var(--space-3) 0; border-bottom: var(--stroke-line) solid var(--line); }
.dn-focus-head { display: flex; align-items: center; gap: var(--space-3); }
.dn-focus-head > div { display: grid; }
.dn-focus-text { margin: var(--space-3) 0 0; color: var(--ink); font: var(--weight-regular) var(--type-headline-size)/1.6 var(--font-sans); }
.dn-focus-text a { color: var(--link); text-decoration: none; }
.dn-focus-time { margin: var(--space-3) 0 0; color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-focus-stats { display: flex; flex-wrap: wrap; gap: 0 var(--space-4); margin-top: var(--space-3); padding: var(--space-1) 0; border-block: var(--stroke-line) solid var(--line); }
.dn-focus-stats a { display: inline-flex; align-items: center; min-height: var(--hit-min); color: var(--ink-secondary); font: var(--type-callout); text-decoration: none; }
.dn-focus-stats b { margin-right: var(--space-1); color: var(--ink); font-weight: var(--weight-semibold); font-variant-numeric: tabular-nums; }
.dn-replies-bar { display: flex; align-items: center; justify-content: space-between; padding: var(--space-3) 0 var(--space-1); color: var(--ink-secondary); font: var(--type-callout); }
.dn-thread-page .dn-entry .dn-entry-actions { justify-content: flex-start; gap: var(--space-5); }
.dn-focus .dn-entry-actions { justify-content: space-between; gap: 0; }
/* Narrow-only: the context folded to one line, and the reply box as a bar under the page. */
.dn-thread-context-fold, .dn-thread-reply { display: none; }
@media (max-width: 760px) {
  .dn-entry.is-context { display: none; }
  .dn-thread-context-fold { display: flex; }
  .dn-focus-text { font: var(--type-body); }
  .dn-thread-reply { display: grid; flex: none; padding: var(--space-2) var(--page-margin) calc(var(--space-2) + env(safe-area-inset-bottom)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
  .dn-thread-reply > .dn-feed-compose { display: grid; padding: 0; border: 0; }
}
.dn-replies-more { display: block; margin: 0 0 var(--space-2) calc(var(--button-height-md) + var(--space-3)); padding: var(--space-1) 0; color: var(--link); font: var(--type-callout); text-decoration: none; }
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>帖子</button></header>
    <div class="dn-app-content">
      <div class="dn-thread-page">
        <a class="dn-thread-fold dn-thread-context-fold" href="#">回复给 @林一</a>
        <article class="dn-entry is-parent is-context">
          <span class="dn-entry-avatar" aria-hidden="true">林</span>
          <div><div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-entry-meta">@linyi</span><span class="dn-entry-meta">3 小时</span></div><p class="dn-entry-text">设置页的交互稿周五评审，欢迎来挑刺。分组现在是账户、通知、外观、隐私。</p></div>
        </article>
        <article class="dn-focus">
          <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">周</span><div><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">@zhouzhou</span></div></div>
          <p class="dn-focus-text">我觉得「外观」应该排在「通知」前面：改主题的人比改通知的人多得多。上一版的点击数据在这里，<a href="#">@林一</a> 评审前可以先看看。</p>
          <p class="dn-focus-time">11月18日 14:02</p>
          <div class="dn-focus-stats"><a href="#"><b>24</b>回复</a><a href="#"><b>8</b>转发</a><a href="#"><b>132</b>喜欢</a></div>
          <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg></button><button class="dn-entry-action" type="button" aria-label="转发"><svg class="dn-icon" aria-hidden="true"><use href="#dn-repost"/></svg></button><button class="dn-entry-action" type="button" aria-pressed="true" aria-label="喜欢"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg></button><button class="dn-entry-action" type="button" aria-label="收藏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bookmark"/></svg></button><button class="dn-entry-action" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
        </article>
        <div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">林</span><input type="text" placeholder="回复周舟" aria-label="回复周舟"><button class="dn-button is-primary is-sm" type="button" disabled>回复</button></div>
        <div class="dn-replies-bar"><span>24 条回复</span><div class="dn-segmented" role="group" aria-label="排序"><button type="button" aria-pressed="true">最相关</button><button type="button" aria-pressed="false">最新</button></div></div>
        <article class="dn-entry is-parent">
          <span class="dn-entry-avatar" aria-hidden="true">林</span>
          <div>
            <div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-tag">作者</span><span class="dn-entry-meta">2 小时</span></div>
            <p class="dn-entry-text">有道理，数据我看了。周五把这两组的顺序换一下再讨论。</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，3"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>3</button><button class="dn-entry-action" type="button" aria-label="喜欢，18"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>18</button></div>
          </div>
        </article>
        <a class="dn-replies-more" href="#">展开 3 条回复</a>
        <article class="dn-entry">
          <span class="dn-entry-avatar" aria-hidden="true">沈</span>
          <div>
            <div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">40 分钟</span></div>
            <p class="dn-entry-text">外观放前面我同意。另外「通知」里的开关太多了，能不能先只留三个？</p>
            <div class="dn-entry-actions"><button class="dn-entry-action" type="button" aria-label="回复，1"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg>1</button><button class="dn-entry-action" type="button" aria-label="喜欢，6"><svg class="dn-icon" aria-hidden="true"><use href="#dn-heart"/></svg>6</button></div>
          </div>
        </article>
      </div>
    </div>
    <div class="dn-thread-reply"><div class="dn-feed-compose"><span class="dn-entry-avatar" aria-hidden="true">林</span><input type="text" placeholder="回复周舟" aria-label="回复周舟"><button class="dn-button is-primary is-sm" type="button" disabled>回复</button></div></div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 主帖正文回到 `type-body`，回复框贴底随键盘上移；上文折成「回复给 @林一」。

## Mac 应用

原生 macOS 外壳（SwiftUI），区块与变量同网页，尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 内容区推入带返回（双击新窗开）；`ScrollViewReader` 滚到主帖；`R` 原地展开回复；右键出复制、屏蔽、举报。

```swift
ScrollViewReader { proxy in
    ScrollView {
        LazyVStack(alignment: .leading, spacing: 0) {
            ForEach(post.ancestors) { PostRow(post: $0, connectsToNext: true) }
            FocusedPost(post: post).id(post.id)
            ReplyField(replyingTo: post.author)
            ForEach(replies) { ReplyThread(reply: $0, maxDepth: 1) }
        }
        .frame(maxWidth: Deernova.contentMax).frame(maxWidth: .infinity)
    }
    .onAppear { proxy.scrollTo(post.id, anchor: .top) }
}
.navigationTitle("帖子")
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="导航">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">通知</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-mac-title">帖子</span></div>
    <div class="ex-mac-body dn-thread-page">
      <article class="dn-focus">
        <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">周</span><div><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">@zhouzhou</span></div></div>
        <p class="dn-focus-text">我觉得「外观」应该排在「通知」前面：改主题的人比改通知的人多得多。</p>
        <p class="dn-focus-time">11月18日 14:02</p>
        <div class="dn-focus-stats"><a href="#"><b>24</b>回复</a><a href="#"><b>132</b>喜欢</a></div>
      </article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">林</span><div><div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-tag">作者</span><span class="dn-entry-meta">2 小时</span></div><p class="dn-entry-text">有道理，周五把这两组的顺序换一下再讨论。</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">沈</span><div><div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">1 小时</span></div><p class="dn-entry-text">同意。「外观」里的字号也常被改，可以一起往前放。</p></div></article>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI），区块与变量同网页；iPad 用 Mac 结构与触控尺寸。

- 从信息流推入；回复框浮底，点某条回复即切换目标；上文折成「回复给 @林一」。
- 长按回复出复制、屏蔽、举报（自己回复加删除）。

```swift
ScrollView {
    LazyVStack(alignment: .leading, spacing: 0) {
        if !post.ancestors.isEmpty { AncestorsDisclosure(posts: post.ancestors) }
        FocusedPost(post: post)
        ForEach(replies) { ReplyThread(reply: $0, maxDepth: 1) }
    }
    .padding(.horizontal, Deernova.pageMargin)
}
.navigationTitle("帖子").navigationBarTitleDisplayMode(.inline)
.safeAreaInset(edge: .bottom) { ReplyComposer(replyingTo: replyTarget ?? post.author) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-ios-nav-title">帖子</span><span></span></div>
      <a class="dn-thread-fold" href="#">回复给 @林一</a>
      <article class="dn-focus">
        <div class="dn-focus-head"><span class="dn-entry-avatar" aria-hidden="true">周</span><div><span class="dn-entry-name">周舟</span><span class="dn-entry-meta">@zhouzhou</span></div></div>
        <p class="dn-focus-text">我觉得「外观」应该排在「通知」前面：改主题的人比改通知的人多得多。</p>
        <p class="dn-focus-time">11月18日 14:02</p>
        <div class="dn-focus-stats"><a href="#"><b>24</b>回复</a><a href="#"><b>132</b>喜欢</a></div>
      </article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">林</span><div><div class="dn-entry-head"><span class="dn-entry-name">林一</span><span class="dn-tag">作者</span><span class="dn-entry-meta">2 小时</span></div><p class="dn-entry-text">有道理，周五把顺序换一下再讨论。</p></div></article>
      <article class="dn-entry"><span class="dn-entry-avatar" aria-hidden="true">沈</span><div><div class="dn-entry-head"><span class="dn-entry-name">沈遥</span><span class="dn-entry-meta">1 小时</span></div><p class="dn-entry-text">同意。「外观」里的字号也常被改，可以一起往前放。</p></div></article>
    </div>
    <div class="ex-ios-dock"><div class="dn-composer"><textarea rows="1" aria-label="回复周舟" placeholder="回复周舟"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 暂无回复 | 回复框下灰字「还没有回复」，无空状态插画 |
| 上文已删 | 原位写「这条内容已被作者删除」，竖线照常连接 |
| 主帖已删 | 按[整页错误](error.md)：「这条帖子不在了」加返回与作者主页 |
| 限制回复 | 回复框换灰字「只有周舟关注的人可以回复」 |
| 长讨论 | 显最相关 20 条后自动续载；「最新」顶部浮「5 条新回复」 |
| 隐藏回复 | 折叠在末尾「显示更多回复」 |

## 不要

- 逐层缩进把第四层挤成半屏窄条。
- 打开详情先落在最上面上文。
- 主帖和回复样式完全一样。
- 回复框埋在几十条回复最底部。
- 默认展开每条的全部嵌套回复。

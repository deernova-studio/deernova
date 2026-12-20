# 协作与评论

多人同时编辑一篇文档：在线头像、他人光标与选区、划词评论及评论栏。权限见[分享与权限](sharing.md)，提及通知见[通知](notifications.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 在线头像 | 顶栏右侧最多三个[头像](../../../deernova-style/references/components/avatar.md)（`dn-avatar-stack`，小档）加「+2」，点击跳到对方光标 | 有别人在时 |
| 别人的光标 | 细墨色竖线配名字签，停顿几秒收起名字签 | 有别人在编辑时 |
| 别人的选区 | 极浅灰底配底边细线，明显浅于本地选区 | 有别人在选时 |
| 评论锚点 | 文字下方靛蓝细线，打开的线程铺 `link-soft` 底 | 有评论时 |
| 评论栏 | 右栏对齐锚点：发起人（大档[头像](../../../deernova-style/references/components/avatar.md)、名字、时间）、内容、回复框、「解决」 | 有评论时 |
| 已解决 | 栏顶「已解决 3」可展开；已解决线程收起锚点 | 有已解决时 |

- **静默在场、统一墨色光标。** 不弹进出提示也不播声音；所有光标用墨色配名字签，不按人分色。
- **引用色锚点随正文滚动。** 锚点用 `link`/`link-soft`，拥挤线程向下错开并用细线连回锚点。
- **划词评论、解决不删记录。** 格式条末尾「评论」（⌘⌥M）；解决仅收起锚点并归入「已解决」（仅发起人可删），只通知被 `@`、参与线程者和作者。

## 网页

```css
.dn-cursor { position: relative; display: inline-block; width: 0; height: 1lh; margin: 0 -1px; border-left: var(--stroke-control) solid var(--ink); vertical-align: top; }
.dn-cursor > span { position: absolute; bottom: 100%; left: -2px; padding: 1px var(--space-1); border-radius: var(--radius-xs) var(--radius-xs) var(--radius-xs) 0; background: var(--ink); color: var(--canvas); font: var(--weight-medium) var(--type-caption-size)/1.3 var(--font-sans); white-space: nowrap; }
.dn-their-selection { background: var(--fill-hover); box-shadow: inset 0 calc(-1 * var(--stroke-line)) var(--ink-tertiary); }
.dn-anchor { border-bottom: var(--stroke-control) solid var(--link); }
.dn-anchor.is-open { background: var(--link-soft); }
.dn-collab { display: grid; grid-template-columns: minmax(0, 1fr) 300px; flex: 1; min-height: 0; overflow-y: auto; }
.dn-collab > .dn-editor-scroll { overflow: visible; }
.dn-rail { position: relative; display: grid; align-content: start; gap: var(--space-3); padding: var(--space-4) var(--space-4) var(--space-8) 0; }
.dn-rail-head { display: flex; justify-content: flex-end; }
.dn-thread-card { display: grid; gap: var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); }
.dn-thread-card.is-open { border-color: var(--line-control); box-shadow: var(--shadow-float); }
.dn-thread-card.is-quiet { padding-block: var(--space-2); color: var(--ink-secondary); }
.dn-comment-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px var(--space-2); font: var(--type-callout); }
.dn-comment-row > .dn-avatar { grid-row: span 2; }
.dn-comment-row > b { font-weight: var(--weight-medium); }
.dn-comment-row > b > span { margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); }
.dn-comment-row > p { margin: 0; color: var(--ink); }
.dn-thread-actions { display: flex; align-items: center; gap: var(--gap-stack); }
.dn-thread-actions > .dn-input { flex: 1; min-width: 0; height: var(--button-height-sm); }
/* Narrow-only: a comment count beside an anchored paragraph, the viewer count, a surname-only cursor. */
.dn-comment-count { display: none; float: right; align-items: center; gap: 2px; height: var(--hit-min); margin-left: var(--space-2); padding: 0 var(--space-1); border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; cursor: pointer; }
.dn-comment-count > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-collab-viewers { display: none; color: var(--ink-secondary); font: var(--type-footnote); white-space: nowrap; }
@media (max-width: 960px) {
  .dn-collab { grid-template-columns: minmax(0, 1fr); }
  .dn-rail { display: none; }
  .dn-comment-count { display: inline-flex; }
}
@media (max-width: 760px) {
  .dn-toolbar .dn-avatar-stack > .dn-avatar:not(:first-child) { display: none; }
  .dn-collab-viewers { display: inline; }
  .dn-cursor-rest { display: none; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>发布 2.0</button>
    <div class="dn-toolbar-actions"><div class="dn-avatar-stack" aria-label="正在看的人：周舟、沈遥、许明、另外 2 人"><span class="dn-avatar" aria-hidden="true">周</span><span class="dn-avatar" aria-hidden="true">沈</span><span class="dn-avatar" aria-hidden="true">许</span><span class="dn-avatar is-more" aria-hidden="true">+2</span></div><span class="dn-collab-viewers" aria-hidden="true">5 人在看</span><button class="dn-icon-button" type="button" aria-label="评论"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg></button><button class="dn-button" type="button">分享</button></div>
  </header>
  <div class="dn-collab">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>发布清单</h1>
      <p><button class="dn-comment-count" type="button" aria-label="2 条评论"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg>2</button>灰度从周三开始，<span class="dn-anchor is-open">先开 5% 的新用户</span>，观察两天的崩溃率。</p>
      <p><span class="dn-their-selection">回滚只需要关掉开关，旧版数据不会被改写。</span>迁移脚本提前一周跑完。<span class="dn-cursor"><span>周<span class="dn-cursor-rest">舟</span></span></span></p>
      <h2>对外</h2>
      <p><button class="dn-comment-count" type="button" aria-label="1 条评论"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg>1</button>更新记录和<span class="dn-anchor">帮助中心的迁移说明</span>同一天发。</p>
    </article></div>
    <aside class="dn-rail" aria-label="评论">
      <div class="dn-rail-head"><button class="dn-button is-plain is-sm" type="button">已解决 3</button></div>
      <div class="dn-thread-card is-open">
        <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">沈</span><b>沈遥<span>10 分钟前</span></b><p>5% 会不会太少，两天看不出问题？<span class="dn-mention">@林一</span> 你定一下。</p></div>
        <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">林</span><b>林一<span>刚刚</span></b><p>新用户一天大约 4,000 人，5% 够看崩溃率了。</p></div>
        <div class="dn-thread-actions"><input class="dn-input" placeholder="回复" aria-label="回复"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>解决</button></div>
      </div>
      <div class="dn-thread-card is-quiet"><div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">周</span><b>周舟<span>昨天</span></b><p>说明里加一张截图？</p></div></div>
    </aside>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 评论栏收成段落旁计数徽标并底部弹起线程；在线头像缩成一个加「5 人在看」，光标只留姓。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 评论栏用 `.inspector`（⌥⌘C），在线头像放工具栏，评论 ⌘⌥M，被 `@` 触发可直复的系统通知。

```swift
EditorView(document: $document, remoteCursors: session.cursors)
    .inspector(isPresented: $showsComments) { CommentList(threads: document.threads, focused: $focusedThread) }
    .toolbar { PresenceAvatars(people: session.viewers) { jump(to: $0) }; Button("评论", systemImage: "text.bubble") { showsComments.toggle() }.keyboardShortcut("c", modifiers: [.command, .option]) }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">发布清单</span><div class="dn-avatar-stack" aria-label="正在看的人：周舟、沈遥"><span class="dn-avatar" aria-hidden="true">周</span><span class="dn-avatar" aria-hidden="true">沈</span></div></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>发布清单</h1><p>灰度从周三开始，<span class="dn-cursor"><span>周<span class="dn-cursor-rest">舟</span></span></span><span class="dn-anchor is-open">先开 5% 的新用户</span>。</p><p><span class="dn-their-selection">回滚只需要关掉开关，旧版数据不会被改写。</span></p></article></div>
  </div>
  <aside class="ex-mac-inspector dn-rail" aria-label="评论"><div class="dn-thread-card is-open">
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">沈</span><b>沈遥<span>10 分钟前</span></b><p>5% 会不会太少，两天看不出问题？<span class="dn-mention">@林一</span> 你定一下。</p></div>
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">林</span><b>林一<span>刚刚</span></b><p>新用户一天大约 4,000 人，5% 够看崩溃率了。</p></div>
    <div class="dn-thread-actions"><input class="dn-input" placeholder="回复" aria-label="回复"></div>
  </div></aside>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 评论角标升起 `.fraction(0.4)` 表单并保持锚点可见；顶栏按钮按序列出全部线程，回复框吸在键盘上方。

```swift
EditorView(document: $document).sheet(item: $openThread) { t in ThreadView(thread: t).presentationDetents([.fraction(0.4), .large]).presentationBackgroundInteraction(.enabled(upThrough: .fraction(0.4))) }
    .toolbar { Button("评论", systemImage: "text.bubble") { showsAllComments = true } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>发布 2.0</button><button class="dn-icon-button" type="button" aria-label="全部评论"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg></button></div><article class="dn-doc"><h2>发布清单</h2><p>灰度从周三开始，<span class="dn-anchor is-open">先开 5% 的新用户</span>。</p></article></div>
  <div class="ex-sheet-panel">
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">沈</span><b>沈遥<span>10 分钟前</span></b><p>5% 会不会太少，两天看不出问题？<span class="dn-mention">@林一</span> 你定一下。</p></div>
    <div class="dn-comment-row"><span class="dn-avatar is-sm" aria-hidden="true">林</span><b>林一<span>刚刚</span></b><p>新用户一天大约 4,000 人，5% 够看崩溃率了。</p></div>
    <div class="dn-thread-actions"><input class="dn-input" placeholder="回复" aria-label="回复"><button class="dn-button is-sm" type="button">解决</button></div>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 只有自己 | 隐藏在线头像与评论栏 |
| 原文已删 | 线程留在原位，顶部灰字「评论的原文已删除」配原片段 |
| 并发 / 断线 | 按到达顺序合并输入不锁段；断线头像变淡提示联网后合并 |
| 仅评论 / 多线程 | 选中只出「评论」；只渲染视野内线程并可按「提到我的」「未解决」筛选 |

## 不要

- 按人分配彩虹光标色，或有人进出弹提示、播声音。
- 把评论堆在文档末尾，看不出对应哪一段。
- 让「解决」直接删除讨论记录。
- 编辑时锁住段落，或向所有读者群发每条评论通知。

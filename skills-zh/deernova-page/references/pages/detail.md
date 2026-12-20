# 详情页

打开一条记录整页查看和修改：任务、订单、联系人、项目。不同于[列表页](list.md)右侧的预览，它是完整一页，包含正文、属性和动态。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 左返回写列表名（中间无标题），右分享、更多 | 是 |
| 标题 | 可直接点改的记录名；下方一个状态[标签](../../../deernova-style/references/components/tag.md) | 是 |
| 正文 | 描述、清单、附件，宽不超 `content-max` | 是 |
| 属性栏 | 右栏（`pane-width`）：标签左、值右的可改字段 | 有属性时 |
| 动态 | 正文下按时间排修改记录与评论，输入框在末尾 | 否 |

- **主内容在左、属性栏在右（`pane-width`）**：独立滚动，不把属性堆在标题下挤占正文。
- **改了就存**：失焦或切换即存，不放「保存」；失败时字段下提示并保留输入（整表提交见[表单](../../../deernova-style/references/components/form.md)）。
- **整条操作进「更多」**：删除返回来处列表（「‹ 全部任务」，直链进来回默认列表）并出带「撤销」的[轻提示](../../../deernova-style/references/components/banner.md)。

## 网页

```css
.dn-detail { display: grid; grid-template-columns: minmax(0, 1fr) var(--pane-width); flex: 1; min-height: 0; }
.dn-detail-main { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-8) var(--page-margin) var(--space-12); }
.dn-detail-main > * { max-width: var(--content-max); margin-inline: auto; }
.dn-detail-title { margin: 0 0 var(--space-2); color: var(--ink); font: var(--type-title); }
.dn-detail-status { margin-bottom: var(--space-6); }
.dn-detail-main p { margin: 0 0 var(--space-3); font: var(--type-body); }
.dn-detail-aside { min-height: 0; overflow-y: auto; padding: var(--space-6) var(--space-4); border-left: var(--stroke-line) solid var(--line); }
.dn-props { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--space-1) var(--space-4); margin: 0; }
.dn-props dt { color: var(--ink-tertiary); font: var(--type-callout); }
.dn-props dd { display: flex; align-items: center; min-height: var(--row-height); margin: 0; padding: 0 var(--space-2); border-radius: var(--row-radius); color: var(--ink); font: var(--type-callout); }
@media (hover: hover) { .dn-props dd:hover { background: var(--fill-hover); } }
.dn-props dd > .dn-avatar { margin-right: var(--space-2); }
.dn-detail-summary { display: none; }
.dn-detail-section { margin-top: var(--space-8); }
.dn-detail-heading { display: flex; align-items: baseline; gap: var(--space-2); margin: 0 0 var(--space-2); color: var(--ink); font: var(--type-headline); }
.dn-detail-heading > span { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-activity-log { display: grid; gap: var(--space-4); margin: var(--space-3) 0 var(--space-5); padding: 0; list-style: none; }
.dn-activity-log time { margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-activity-change { display: grid; padding-left: calc(var(--icon-size-lg) + var(--space-3)); color: var(--ink-secondary); font: var(--type-callout); }
.dn-activity-comment { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px var(--space-3); }
.dn-activity-comment > .dn-avatar { grid-row: span 2; }
.dn-activity-comment > b { color: var(--ink); font: var(--type-callout); font-weight: var(--weight-medium); }
.dn-detail-main .dn-activity-comment > p { justify-self: start; margin: 0; }
.dn-detail-section > .dn-rows { margin-inline: calc(-1 * var(--row-padding-x)); }
.dn-comment-box { display: flex; align-items: center; gap: var(--space-3); }
/* 窄屏：属性栏收起，标题下面只留两项和「全部属性」；更窄时评论框贴在底部 */
@media (max-width: 960px) {
  .dn-detail { grid-template-columns: minmax(0, 1fr); }
  .dn-detail-aside { display: none; }
  .dn-detail-status { margin-bottom: var(--space-3); }
  .dn-detail-summary { display: grid; justify-items: start; gap: var(--space-1); margin-bottom: var(--space-6); }
  .dn-detail-summary > .dn-props { justify-self: stretch; }
}
@media (max-width: 760px) {
  .dn-detail-main { padding-bottom: 0; }
  .dn-comment-box { position: sticky; bottom: 0; margin-inline: calc(-1 * var(--page-margin)); padding: var(--space-2) var(--page-margin) calc(var(--space-2) + env(safe-area-inset-bottom)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>我的任务</button>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-detail">
      <article class="dn-detail-main">
        <div>
          <h2 class="dn-detail-title">设置页先出交互稿</h2>
          <div class="dn-detail-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>今天 18:00 到期</span></div>
          <div class="dn-detail-summary">
            <dl class="dn-props"><dt>负责人</dt><dd><span class="dn-avatar is-sm" aria-hidden="true">林</span>林一</dd><dt>截止</dt><dd>今天 18:00</dd></dl>
            <button class="dn-button is-plain is-sm" type="button" aria-expanded="false">全部属性<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          </div>
          <p>覆盖账户、通知、外观三组。iCloud 同步的开关要写清楚关掉以后会怎样，其余设置不加说明。</p>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">清单<span>1 / 2</span></h3>
            <ul class="dn-rows">
              <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：列出现在设置页的全部选项" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">列出现在设置页的全部选项</span></span></li>
              <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：写清 iCloud 同步关掉以后会怎样"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">写清 iCloud 同步关掉以后会怎样</span></span></li>
            </ul>
          </section>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">附件</h3>
            <ul class="dn-rows">
              <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">设置页结构.pdf</span></a><span class="dn-rows-meta">2.4 MB</span></li>
            </ul>
          </section>
          <section class="dn-detail-section">
            <h3 class="dn-detail-heading">动态</h3>
            <ol class="dn-activity-log">
              <li class="dn-activity-change"><span>林一 把截止日期从 12月4日 改成了今天<time>昨天</time></span></li>
              <li class="dn-activity-comment"><span class="dn-avatar is-sm" aria-hidden="true">周</span><b>周舟<time>今天 10:12</time></b><p>账户那组要不要放退出登录？</p></li>
            </ol>
            <div class="dn-comment-box"><span class="dn-avatar is-sm" aria-hidden="true">林</span><input class="dn-input" type="text" placeholder="写评论，@ 提到别人" aria-label="写评论"></div>
          </section>
        </div>
      </article>
      <aside class="dn-detail-aside" aria-label="属性">
        <dl class="dn-props">
          <dt>负责人</dt><dd><span class="dn-avatar is-sm" aria-hidden="true">林</span>林一</dd>
          <dt>截止</dt><dd>今天 18:00</dd>
          <dt>项目</dt><dd>设置页改版</dd>
        </dl>
      </aside>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 隐藏属性栏，标题下放 `.dn-detail-summary`（两三项属性加「全部属性」）。
- 窄于 `breakpoint-sm` 评论框吸底（`position: sticky`）并留安全区；返回列表名过长截断。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- `.inspector`（⌥⌘I）放属性；分栏无返回，独立窗口左写所在列表；更多操作放工具栏、右键及菜单栏。

```swift
TaskDetail(task: task)
    .inspector(isPresented: $showsProperties) {
        Form { LabeledContent("负责人", value: task.owner); LabeledContent("截止", value: task.due, format: .dateTime.month().day()) }
    }
    .toolbar { ShareLink(item: task.url); Menu("更多", systemImage: "ellipsis") { TaskActions(task: task) } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><div class="dn-glass dn-glass-group"><button class="dn-glass-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-glass-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></div>
    <div class="ex-mac-body dn-detail-main">
      <div>
        <h3 class="dn-detail-title">设置页先出交互稿</h3>
        <div class="dn-detail-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>今天 18:00 到期</span></div>
        <p>覆盖账户、通知、外观三组。iCloud 同步的开关要写清楚关掉以后会怎样。</p>
        <section class="dn-detail-section">
          <h3 class="dn-detail-heading">清单<span>1 / 2</span></h3>
          <ul class="dn-rows">
            <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：列出现在设置页的全部选项" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">列出现在设置页的全部选项</span></span></li>
            <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：写清 iCloud 同步关掉以后会怎样"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-rows-text"><span class="dn-rows-title">写清 iCloud 同步关掉以后会怎样</span></span></li>
          </ul>
        </section>
      </div>
    </div>
  </div>
  <aside class="ex-mac-inspector" aria-label="属性">
    <dl class="dn-props"><dt>负责人</dt><dd>林一</dd><dt>截止</dt><dd>今天 18:00</dd><dt>项目</dt><dd>设置页改版</dd></dl>
  </aside>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 标题下放两三行属性与「全部属性」进下一页；右上「更多」末位红字删除（回列表出「撤销」，不先确认）；评论框贴键盘上方。

```swift
ScrollView {
    VStack(alignment: .leading, spacing: Deernova.space3) {
        Text(task.title).font(.deernovaTitle); PropertySummary(task: task)
        NavigationLink("全部属性") { TaskProperties(task: task) }; Text(task.body)
    }.padding(.horizontal, Deernova.pageMargin)
}
.navigationBarTitleDisplayMode(.inline)
.toolbar { Menu("更多", systemImage: "ellipsis.circle") { TaskActions(task: task) } }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>我的任务</button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
      <h3 class="dn-detail-title">设置页先出交互稿</h3>
      <div><span class="dn-tag is-warning"><span class="dn-dot"></span>今天 18:00 到期</span></div>
      <ul class="dn-list">
        <li class="dn-list-row">负责人<span class="dn-list-value">林一</span></li>
        <li class="dn-list-row">截止<span class="dn-list-value">今天 18:00</span></li>
        <li class="dn-list-row">全部属性<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <p>覆盖账户、通知、外观三组。iCloud 同步的开关要写清楚关掉以后会怎样。</p>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 不存在或已删除 | 「这个任务已被删除」加「回到全部任务」（有回收站加「去回收站恢复」） |
| 没有权限 | 「这个任务属于设计组」加「申请访问」；可读时显示标题 |
| 只读 | 纯文字字段（无禁用框），属性栏写「只读」原因（无顶部横幅） |
| 同时编辑 | 对方修改字段旁显头像；冲突保留两份供选 |
| 加载中 | 标题、正文、属性栏对应[骨架](../../../deernova-style/references/components/skeleton.md) |

## 不要

- 顶栏和正文重复写标题，或标题下加「任务详情」。
- 标题下堆十几个属性挤掉正文。
- 字段旁放「编辑」或底部放「保存」「取消」。
- 常驻删除按钮、只用弹窗防误删，或整页灰掉的禁用框。
- 返回只写「返回」或直链打开无去处。

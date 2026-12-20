# 列表页

浏览同类条目并逐条处理：任务、订单、联系人、文件、笔记、邮件。默认用**单栏列表**（就地处理或打开[详情页](detail.md)）；需连续阅读（邮件、笔记、消息）时用**列表加详情**（左列表右正文）。属性多需比较时改用[表格](../../../deernova-style/references/components/table.md)，以图为主时用[卡片页](cards.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 范围名（「全部笔记」）、新建，最多加一个视图切换 | 是 |
| 筛选行 | 搜索、1–3 个常用筛选、排序；少于一屏时不要 | 否 |
| 已生效的筛选 | 可单独去掉的筛选标签，末尾「清除」 | 有筛选时 |
| 列表 | 主文字加一个次要值（时间/状态），等高；按时间分组，过期置顶用 `danger` | 是 |
| 行尾操作 | 最多一两个悬停出现（触屏常驻），其余进右键菜单 | 否 |
| 详情 | 列表加详情时放右侧，正文不超 `content-max` | 列表加详情时 |

- **单栏列表（默认）**：内容区居中（不超 `wide-max`），细线分隔不套卡片；点行进详情或就地勾选/切换（勾选与行尾操作不触发打开）。按[平铺列表](../../../deernova-style/references/components/list.md#平铺列表)对齐：勾选、状态图标和行尾值对齐首行，头像/标记居中，备注最多两行。
- **列表加详情**：`pane-width` 可拖宽列表与独立滚动详情；打开选中第一条，删后选中下一条。
- **通用**：筛选在左、排序在右；返回保留筛选、排序、滚动与选中；大列表滚动加载并配搜索。

## 网页

```css
.dn-rows-page { max-width: var(--wide-max); margin-inline: auto; }
.dn-rows-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-bottom: var(--space-4); }
.dn-rows-bar > .dn-input-group { width: min(100%, 320px); }
.dn-rows-bar > .dn-filter-sort { margin-left: auto; }
.dn-split { display: grid; grid-template-columns: var(--pane-width) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-split-list { display: flex; flex-direction: column; min-height: 0; border-right: var(--stroke-line) solid var(--line); }
.dn-split-scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 var(--space-2) var(--space-2); }
.dn-split-group { margin: 0; padding: var(--space-3) var(--row-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-split-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 2px var(--space-3); padding: var(--space-2) var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink); text-decoration: none; }
.dn-split-row-title { overflow: hidden; font: var(--weight-medium) var(--type-body-size)/var(--type-body-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-split-row-meta { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-split-row-detail { grid-column: 1 / -1; overflow: hidden; color: var(--ink-secondary); font: var(--type-callout); text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .dn-split-row:hover { background: var(--fill-hover); } }
.dn-split-row[aria-current="true"] { background: var(--fill-selected); }
.dn-split-detail { min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-6) var(--page-margin); }
.dn-split-detail > * { max-width: var(--content-max); margin-inline: auto; }
.dn-split-detail :is(h1, h2, h3) { margin: 0 0 var(--space-4); font: var(--type-title); }
.dn-split-detail p { margin: 0 0 var(--space-3); color: var(--ink); font: var(--type-body); }
.dn-split-detail :is(ul, ol) { margin: 0 0 var(--space-3); padding-left: 1.5em; color: var(--ink); font: var(--type-body); }
.dn-split-detail li + li { margin-top: var(--space-1); }
.dn-split-detail .dn-split-head { margin-bottom: var(--space-5); }
.dn-split-head > :is(h1, h2, h3) { margin-bottom: var(--space-1); }
.dn-split-head > p { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-split-detail.is-empty { display: grid; place-items: center; }
.dn-split-detail.is-empty > p { margin: 0; color: var(--ink-tertiary); font: var(--type-callout); }
.dn-split-empty { flex: 1; display: grid; align-content: start; padding-top: var(--space-8); }
.dn-split-empty :is(.dn-empty-title, .dn-empty-body) { text-wrap: balance; }
.dn-rows-meta.is-overdue { color: var(--danger); }
.dn-filter-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); padding: var(--space-2); }
.dn-filter-bar > .dn-input-group { flex: 1 1 100%; }
.dn-filter-end { margin-left: auto; }
.dn-filter-toggle { display: none; }
.dn-filter-toggle > .dn-badge { margin-left: var(--space-1); }
@media (max-width: 960px) {
  .dn-split { grid-template-columns: minmax(0, 1fr); }
  .dn-split:not(.is-detail-open) .dn-split-detail { display: none; }
  .dn-split.is-detail-open .dn-split-list { display: none; }
}
/* 窄屏：筛选和排序收进「筛选」按钮，按钮上是已生效的数量；搜索和它在同一行 */
@media (max-width: 760px) {
  :is(.dn-rows-bar, .dn-filter-bar) { flex-wrap: nowrap; }
  :is(.dn-rows-bar, .dn-filter-bar) > .dn-input-group { flex: 1 1 0; width: auto; min-width: 0; }
  :is(.dn-rows-bar, .dn-filter-bar) > :is(.dn-filter-chip, .dn-filter-sort) { display: none; }
  .dn-filter-toggle { display: inline-flex; }
}
```

单栏列表：

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>我的任务</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="新建任务"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-rows-page">
        <div class="dn-rows-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索任务" aria-label="搜索任务"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="去掉筛选：未完成">未完成<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-sort" type="button">截止日期<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="筛选和排序，已生效 1 个筛选">筛选<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <ul class="dn-rows">
          <li class="dn-rows-group">已过期</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：支付超时复盘的改进上线"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">支付超时复盘的改进上线</span><span class="dn-rows-detail">支付：重试间隔改成指数退避，上线前和风控确认阈值。</span></a><span class="dn-rows-meta is-overdue">11月28日</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
          <li class="dn-rows-group">今天</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：设置页先出交互稿"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">设置页先出交互稿</span><span class="dn-rows-detail">设置页改版</span></a><span class="dn-rows-meta">18:00</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
          <li class="dn-rows-group">本周</li>
          <li class="dn-rows-item"><span class="dn-choice-box"><input type="checkbox" aria-label="完成：评审新版定价页"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">评审新版定价页</span><span class="dn-rows-detail">官网改版</span></a><span class="dn-rows-meta">周五</span><button class="dn-icon-button dn-rows-actions" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

列表加详情：

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>全部笔记</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="新建笔记"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-split">
      <div class="dn-split-list">
        <div class="dn-filter-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索" aria-label="搜索笔记"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="去掉筛选：工作">工作<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-end dn-filter-sort" type="button">最近修改<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="筛选和排序，已生效 1 个筛选">筛选<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <div class="dn-split-scroll">
          <p class="dn-split-group">今天</p>
          <a class="dn-split-row" href="#" aria-current="true"><span class="dn-split-row-title">首页改版：第二轮反馈</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">导航层级是这轮反馈最集中的地方</span></a>
          <a class="dn-split-row" href="#"><span class="dn-split-row-title">设计周会纪要</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">设置页先出交互稿，周五评审</span></a>
          <p class="dn-split-group">本周</p>
          <a class="dn-split-row" href="#"><span class="dn-split-row-title">给官网的三条修改意见</span><span class="dn-split-row-meta">周二</span><span class="dn-split-row-detail">首屏标题太长，按钮文字不具体</span></a>
        </div>
      </div>
      <article class="dn-split-detail">
        <div>
          <div class="dn-split-head"><h3>首页改版：第二轮反馈</h3><p>工作 · 今天 14:03 修改</p></div>
          <p>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。下一版把它移到侧边栏底部，和「回收站」放在一起。</p>
          <ul><li>搜索反馈正面；按文件夹筛选先记下，不放这一版。</li><li>三位觉得深色模式下的分隔线不够明显。</li></ul>
        </div>
      </article>
    </div>
  </div>
</div>
```

筛选无结果时与「一条都没有」分开，保留搜索筛选并给出清除入口：

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>全部笔记</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="新建笔记"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-split">
      <div class="dn-split-list">
        <div class="dn-filter-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="季度预算" aria-label="搜索笔记"></label>
          <button class="dn-button dn-filter-chip" type="button" aria-label="去掉筛选：工作">工作<svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
          <button class="dn-button is-plain dn-filter-end dn-filter-sort" type="button">最近修改<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
          <button class="dn-button dn-filter-toggle" type="button" aria-haspopup="menu" aria-label="筛选和排序，已生效 1 个筛选">筛选<span class="dn-badge" aria-hidden="true">1</span></button>
        </div>
        <div class="dn-split-empty">
          <div class="dn-empty">
            <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
            <p class="dn-empty-title">没有符合条件的笔记</p>
            <p class="dn-empty-body">「工作」里没有包含「季度预算」的笔记。</p>
            <div class="dn-empty-actions"><button class="dn-button" type="button">清除筛选</button></div>
          </div>
        </div>
      </div>
      <div class="dn-split-detail is-empty"><p>没有选中的笔记</p></div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 切换 `.dn-split.is-detail-open` 分两页并保留滚动；窄于 `breakpoint-sm` 将筛选与排序收进带数量的「筛选」按钮。
- 行尾次要值不折行，空间不足先截断标题。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 单栏用两栏 `NavigationSplitView`（双击/回车推入，⌘ 双击新窗口）；列表加详情用三栏加 `List(selection:)`。
- 工具栏放 `.searchable`（⌘F）与排序菜单，新建 ⌘N，删除 ⌫ 配 ⌘Z 撤销。

```swift
NavigationSplitView {
    List(folders, selection: $folder) { Label($0.name, systemImage: "folder") }
} content: {
    List(notes, selection: $note) { NoteRow(note: $0) }
        .searchable(text: $query)
        .toolbar { Menu("排序", systemImage: "arrow.up.arrow.down") { SortPicker() } }
} detail: { NoteDetail(note: note) }
```

```html
<div class="ex-mac has-list">
  <nav class="ex-mac-sidebar" aria-label="文件夹">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span><span class="dn-sidebar-count">128</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">工作</span><span class="dn-sidebar-count">64</span></a>
  </nav>
  <div class="ex-mac-col">
    <a class="dn-split-row" href="#" aria-current="true"><span class="dn-split-row-title">首页改版：第二轮反馈</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">导航层级是这轮反馈最集中的地方</span></a>
    <a class="dn-split-row" href="#"><span class="dn-split-row-title">设计周会纪要</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">设置页先出交互稿，周五评审</span></a>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="dn-glass dn-glass-group"><button class="dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button class="dn-glass-button" type="button" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button></div></div>
    <div class="ex-mac-body dn-split-detail"><div>
      <div class="dn-split-head"><h3>首页改版：第二轮反馈</h3><p>工作 · 今天 14:03 修改</p></div>
      <p>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。</p>
    </div></div>
  </div>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- `NavigationStack` 返回保持原位；下拉出现搜索，筛选排序在右上角菜单；左右滑动操作，新建在右上或底部玻璃按钮。

```swift
NavigationStack {
    List(notes) { note in
        NavigationLink(value: note) { NoteRow(note: note) }
            .swipeActions { Button("删除", role: .destructive) { delete(note) } }
    }
    .navigationTitle("全部笔记").searchable(text: $query)
    .navigationDestination(for: Note.self) { NoteDetail(note: $0) }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="排序和筛选"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button></div>
      <h3 class="ex-ios-large">全部笔记</h3>
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索" aria-label="搜索笔记"></label>
      <div>
        <a class="dn-split-row" href="#"><span class="dn-split-row-title">首页改版：第二轮反馈</span><span class="dn-split-row-meta">14:03</span><span class="dn-split-row-detail">导航层级是这轮反馈最集中的地方</span></a>
        <a class="dn-split-row" href="#"><span class="dn-split-row-title">设计周会纪要</span><span class="dn-split-row-meta">09:30</span><span class="dn-split-row-detail">设置页先出交互稿，周五评审</span></a>
      </div>
    </div>
    <div class="ex-ios-dock"><span></span><button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="新建笔记"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 一条都没有 | 列表放[空状态](../../../deernova-style/references/components/empty-state.md)：「还没有笔记」加「新建笔记」 |
| 筛选无结果 | 「没有符合条件的笔记」加「清除筛选」；留着搜索筛选，详情置空 |
| 加载中 | 等高[骨架](../../../deernova-style/references/components/skeleton.md)，位置不跳 |
| 加载失败 | 原位「没有加载出来」加「重试」，顶栏和筛选可用 |
| 被别人删除 | 详情显示「这条笔记已被删除」，移除该行并选中下一条 |
| 标题很长 | 列表单行截断，详情看全文 |

## 不要

- 列表上方放统计卡片（数量放侧边栏计数）。
- 每行塞进头像、标签、多个按钮或常驻「编辑」「删除」。
- 条目极少也配全套搜索筛选，或返回时重置滚动与筛选。
- 空列表与无结果共用文案，或大列表没有搜索只靠无限滚动。

# 看板

按进度分列展示事项：待办、进行中、审核中、完成，便于发现阻塞并拖动推进。与[列表页](list.md)共用数据、顶栏切换；点卡片进[详情页](detail.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 项目切换（带箭头）、视图切换（列表、看板、日历）、筛选、新建 | 是 |
| 筛选条 | 可移除条件（「负责人：林一 ×」）加「清除」 | 有筛选时 |
| 列 | 3–6 个阶段列平分窗宽（每列 260–360px，超出横滚） | 是 |
| 列头 | 状态名（`headline`）、数量（设上限写「3 / 4」）、末尾「添加」 | 是 |
| 卡片 | 紧凑[卡片](../../../deernova-style/references/components/card.md)：正文字重标题、`radius-md`，底行最多三项（日期、一标签、头像），选中用 `fill-selected` | 是 |
| 完成列折叠 | 默认仅显示近 7 天，更早折为「还有 38 条更早完成的」 | 完成多时 |
| 泳道 | 按负责人或优先级横向分组 | 否 |

- **网页占满窗口**：进看板收起侧边栏（可按需展开横滚），项目在顶栏切换。
- **列是阶段而非分类**：卡片从左向右走到「完成」，分类用筛选或泳道；卡片只放标题、到期日与负责人。
- **列头与卡片不涂状态色**：颜色只给需注意项（过期/`danger` 阻塞、`warning` 三天内到期，普通标签用 `dn-tag`）。
- **卡片平放，拖放只画 2px 墨线**：提起用 `shadow-float`，原位留淡影，落点画 2px 墨线（不高亮整列、不晃动）。
- **超上限仅数字变 `warning`**（「5 / 4」）不拦截；拖入完成出带「撤销」的[轻提示](../../../deernova-style/references/components/banner.md)。

## 网页

```css
.dn-board { display: flex; align-items: flex-start; gap: var(--space-3); flex: 1; min-height: 0; overflow: auto hidden; padding: var(--space-4) var(--page-margin); }
/* 列一起分完窗口的宽度，每列 260 到 360；列多了放不下才横向滚动 */
.dn-board-col { display: flex; flex-direction: column; gap: var(--space-2); flex: 1 0 260px; max-width: 360px; max-height: 100%; padding: var(--space-2); border-radius: calc(var(--radius-md) + var(--space-2)); background: var(--surface-sunken); }
/* 没有「添加」的列头（完成）也一样高，各列的第一张卡片对齐 */
.dn-board-head { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); padding-left: var(--space-2); font: var(--type-headline); }
.dn-board-count { color: var(--ink-tertiary); font-weight: var(--weight-regular); font-variant-numeric: tabular-nums; }
.dn-board-count.is-over { color: var(--warning); }
.dn-board-head > .dn-icon-button { margin-left: auto; }
.dn-board-cards { display: grid; gap: var(--space-2); min-height: 0; margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.dn-board-card { display: grid; gap: var(--space-2); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); background: var(--surface); cursor: grab; position: relative; }
.dn-board-card > a { color: var(--ink); font: var(--type-body); text-decoration: none; }
.dn-board-card > a::after { content: ""; position: absolute; inset: 0; }
.dn-board-meta { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-sm); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-board-meta > .dn-avatar { margin-left: auto; }
.dn-board-due.is-late { color: var(--danger); }
.dn-board-due.is-soon { color: var(--warning); }
.dn-board-card.is-source { opacity: 0.4; }
.dn-board-card.is-lifted { box-shadow: var(--shadow-float); cursor: grabbing; }
.dn-board-card[aria-selected="true"] { background: var(--fill-selected); }
@media (hover: hover) { .dn-board-card:hover { border-color: var(--line-control); } }
.dn-board-drop { height: 2px; margin-block: calc(-1 * var(--space-1)); border-radius: var(--radius-full); background: var(--ink); }
.dn-board-inspect { margin: 0 0 var(--space-4); font: var(--type-headline); }
.dn-board-more { padding: var(--space-1) var(--space-2); border: 0; background: none; color: var(--ink-secondary); font: var(--type-footnote); text-align: left; cursor: pointer; }
.dn-board-more:hover { color: var(--ink); }
/* 列名标签和「更多」只在窄屏出现 */
.dn-board-tabs, .dn-board-overflow { display: none; }
@media (max-width: 760px) {
  .dn-board-views { display: none; }
  .dn-board-overflow { display: inline-grid; }
  .dn-panel-tabs.dn-board-tabs { display: flex; padding: var(--space-2) var(--space-4); }
  /* 列名和数量已经在上面的标签里，列头不再重复；新建用顶栏的按钮 */
  .dn-board-head { display: none; }
  .dn-board { gap: var(--space-2); padding: var(--space-2) var(--space-4) var(--space-4); scroll-snap-type: x mandatory; }
  .dn-board-col { flex: none; width: calc(100vw - var(--space-12)); max-width: none; scroll-snap-align: center; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-toolbar-title" type="button" aria-label="切换项目，当前是发布 2.0"><span>发布 2.0</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-segmented dn-board-views" role="group" aria-label="视图"><button type="button" aria-pressed="false">列表</button><button type="button" aria-pressed="true">看板</button><button type="button" aria-pressed="false">日历</button></div>
      <div class="dn-toolbar-actions">
        <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-filter"/></svg>筛选</button>
        <button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建</button>
        <button class="dn-icon-button dn-board-overflow" type="button" aria-label="更多：列表、日历视图"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-panel-tabs is-plain dn-board-tabs">
      <div class="dn-panel-tablist" role="tablist" aria-label="列">
        <button type="button" role="tab" aria-selected="true">待办 6</button>
        <button type="button" role="tab" aria-selected="false">进行中 3 / 4</button>
        <button type="button" role="tab" aria-selected="false">审核中 2</button>
        <button type="button" role="tab" aria-selected="false">完成 40</button>
      </div>
    </div>
    <div class="dn-board">
      <section class="dn-board-col" aria-label="待办">
        <h3 class="dn-board-head">待办<span class="dn-board-count">6</span><button class="dn-icon-button" type="button" aria-label="在待办里添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">导入旧版笔记时保留附件</a><div class="dn-board-meta"><span class="dn-board-due">11月28日</span><span class="dn-avatar" role="img" aria-label="周舟">周</span></div></li>
          <li class="dn-board-card"><a href="#">设置页加「跟随系统」外观</a><div class="dn-board-meta"><span class="dn-tag">设计</span><span class="dn-avatar" role="img" aria-label="林一">林</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="进行中">
        <h3 class="dn-board-head">进行中<span class="dn-board-count">3 / 4</span><button class="dn-icon-button" type="button" aria-label="在进行中里添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">搜索结果按最近编辑排序</a><div class="dn-board-meta"><span class="dn-board-due is-late">昨天到期</span><span class="dn-avatar" role="img" aria-label="沈遥">沈</span></div></li>
          <li class="dn-board-card is-source" aria-grabbed="true"><a href="#">分享链接设置有效期</a><div class="dn-board-meta"><span class="dn-board-due is-soon">后天</span><span class="dn-avatar" role="img" aria-label="林一">林</span></div></li>
          <li class="dn-board-card"><a href="#">同步冲突时保留两份</a><div class="dn-board-meta"><span class="dn-tag is-danger"><span class="dn-dot"></span>阻塞</span><span class="dn-avatar" role="img" aria-label="周舟">周</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="审核中">
        <h3 class="dn-board-head">审核中<span class="dn-board-count">2</span><button class="dn-icon-button" type="button" aria-label="在审核中里添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">新的图标集换进侧边栏</a><div class="dn-board-meta"><span class="dn-tag">设计</span><span class="dn-avatar" role="img" aria-label="沈遥">沈</span></div></li>
          <li class="dn-board-drop" aria-hidden="true"></li>
          <li class="dn-board-card"><a href="#">命令面板支持拼音</a><div class="dn-board-meta"><span class="dn-board-due">11月25日</span><span class="dn-avatar" role="img" aria-label="林一">林</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="完成">
        <h3 class="dn-board-head">完成<span class="dn-board-count">40</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">深色模式下的代码块配色</a><div class="dn-board-meta"><span>今天完成</span><span class="dn-avatar" role="img" aria-label="周舟">周</span></div></li>
        </ul>
        <button class="dn-board-more" type="button">还有 38 条更早完成的</button>
      </section>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 一屏一列左右滑动（露出下列边缘）；隐藏列头，顶栏下放带数量的 `is-plain` [面板标签](../../../deernova-style/references/components/toolbar.md)，视图切换进「更多」，卡片配「移到…」菜单与边缘自动翻列。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 侧边栏放项目、工具栏分段切换视图；原生拖放（⌘ 多选、跨项目、拖出为链接），空格开 `.inspector`、双击进详情、方向键导航、⌘→ 进下一列。

```swift
ScrollView(.horizontal) {
    LazyHStack(alignment: .top, spacing: Deernova.space3) {
        ForEach(columns) { column in
            BoardColumn(column: column) {
                ForEach(column.cards) { card in BoardCard(card: card).draggable(card.transferID) }
            }
            .dropDestination(for: Card.TransferID.self) { ids, loc in move(ids, to: column, at: loc) }.frame(width: 240)
        }
    }.padding(Deernova.pageMargin)
}
.inspector(isPresented: $showsInspector) { CardInspector(card: selectedCard) }
.toolbar {
    Picker("视图", selection: $view) { Text("列表").tag(ViewMode.list); Text("看板").tag(ViewMode.board); Text("日历").tag(ViewMode.calendar) }.pickerStyle(.segmented)
    Button("新建", systemImage: "plus", action: newCard)
}
```

```html
<div class="ex-mac has-aside">
  <nav class="ex-mac-sidebar" aria-label="项目">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">项目</p>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg><span class="dn-sidebar-label">发布 2.0</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg><span class="dn-sidebar-label">官网改版</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">发布 2.0</span><div class="dn-segmented" role="group" aria-label="视图"><button type="button" aria-pressed="false">列表</button><button type="button" aria-pressed="true">看板</button></div><button class="dn-glass dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="dn-board">
      <section class="dn-board-col" aria-label="待办">
        <h3 class="dn-board-head">待办<span class="dn-board-count">6</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">导入旧版笔记时保留附件</a><div class="dn-board-meta"><span class="dn-board-due">11月28日</span><span class="dn-avatar" role="img" aria-label="周舟">周</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="进行中">
        <h3 class="dn-board-head">进行中<span class="dn-board-count">3 / 4</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">搜索结果按最近编辑排序</a><div class="dn-board-meta"><span class="dn-board-due is-late">昨天到期</span><span class="dn-avatar" role="img" aria-label="沈遥">沈</span></div></li>
          <li class="dn-board-card" aria-selected="true"><a href="#">分享链接设置有效期</a><div class="dn-board-meta"><span class="dn-board-due is-soon">后天</span><span class="dn-avatar" role="img" aria-label="林一">林</span></div></li>
        </ul>
      </section>
    </div>
  </div>
  <aside class="ex-mac-inspector" aria-label="卡片">
    <h3 class="dn-board-inspect">分享链接设置有效期</h3>
    <dl class="dn-props"><dt>状态</dt><dd>进行中</dd><dt>负责人</dt><dd>林一</dd><dt>截止</dt><dd>11月21日</dd></dl>
  </aside>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 顶部状态标签点选或横滑换列；长按拖卡至屏边翻列配「移到…」菜单；点卡进详情，右上新建放当前列。

```swift
TabView(selection: $column) {
    ForEach(columns) { column in
        List(column.cards) { card in
            NavigationLink(value: card) { BoardCardRow(card: card) }.contextMenu { MoveMenu(card: card, columns: columns) }
        }.tag(column.id)
    }
}
.tabViewStyle(.page(indexDisplayMode: .never))
.safeAreaInset(edge: .top) { ColumnStrip(columns: columns, selection: $column) }
.navigationTitle("发布 2.0").toolbar { Button("新建", systemImage: "plus", action: newCard) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">发布 2.0</span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <div class="dn-panel-tabs is-plain" role="tablist" aria-label="列">
        <button type="button" role="tab" aria-selected="false">待办 6</button>
        <button type="button" role="tab" aria-selected="true" id="ex-board-col-tab" aria-controls="ex-board-col-tab-panel">进行中 3</button>
        <button type="button" role="tab" aria-selected="false">审核中 2</button>
        <button type="button" role="tab" aria-selected="false">完成</button>
      </div>
      <div role="tabpanel" id="ex-board-col-tab-panel" aria-labelledby="ex-board-col-tab">
      <ul class="dn-board-cards">
        <li class="dn-board-card"><a href="#">搜索结果按最近编辑排序</a><div class="dn-board-meta"><span class="dn-board-due is-late">昨天到期</span><span class="dn-avatar" role="img" aria-label="沈遥">沈</span></div></li>
        <li class="dn-board-card"><a href="#">同步冲突时保留两份</a><div class="dn-board-meta"><span class="dn-tag is-danger"><span class="dn-dot"></span>阻塞</span><span class="dn-avatar" role="img" aria-label="周舟">周</span></div></li>
      </ul>
      </div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 还没有卡片 | 照常画列，首列写「把要做的事加在这里」加「添加」，无插画 |
| 一列是空的 | 仅留列头，拖经时出落点墨线 |
| 筛选无结果 | 各列置空，上方「没有符合筛选的卡片」加「清除筛选」 |
| 拖动失败 | 退回原列，轻提示「没能移动，网络断开了」加「重试」 |
| 别人刚移动 | 平滑滑入新位，不打断正在拖的卡 |
| 无移动权限 | 禁拖（普通指针），隐藏列头「添加」 |

## 不要

- 按列配色或按状态涂底色。
- 卡片堆满评论、附件、子任务、优先级旗和点赞图标。
- 用分类做无流转关系的列，或让完成列无限堆积。
- 拖动时整列高亮、卡片晃动、弹跳动画，或超限弹窗阻断。

# 数据库

文档里的一张表：一行是一条记录也是一页，每列是一个属性。同一份数据可挂多个独立筛选、排序与分组的视图；具体视图见[看板](board.md)和[日历](calendar.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 标题 | 数据库名字和一句说明，路径写在顶栏 | 是 |
| 视图标签 | 各视图标签加末尾「+」，用 `is-plain` [标签](../../../deernova-style/references/components/toolbar.md) | 是 |
| 工具 | 同行右侧：筛选、排序、搜索、新建 | 是 |
| 筛选条 | 短句标签（「状态 是 进行中」），可点击修改或移除 | 有筛选时 |
| 表格 | 首列标题，表头只写属性名（类型进列菜单） | 表格视图 |
| 新建行 | 末行「新建」，点击原地输入标题 | 是 |
| 侧窗 | 点行标题从右侧滑出（上属性、下正文），可展开成整页 | 是 |
| 汇总 | 末行按列选计数、求和、平均、已填比例 | 否 |

- **视图只改看法，改共享视图要明示。** 删视图不删数据；个人调筛选排序时显示「只对你生效」「保存给所有人」「还原」。
- **点一行侧看，不跳走。** 侧窗占右三分之一，方向键上下切行；需要写长文时再展开整页。
- **按类型给控件，空格留空，标签无色。** 日期、成员、选项各用选择器，数字右对齐等宽；空单元格悬停才出灰字「添加」；[标签](../../../deernova-style/references/components/tag.md)仅语义状态（「阻塞」）带色；单击 1px 墨框选中，回车或双击编辑。

## 网页

```css
.dn-db { display: grid; align-content: start; gap: var(--space-3); width: 100%; min-width: 0; }
.dn-db-title { margin: 0; font: var(--type-display); letter-spacing: var(--type-display-tracking); }
.dn-db-lede { margin: calc(-1 * var(--space-2)) 0 var(--space-2); color: var(--ink-secondary); font: var(--type-callout); }
.dn-db-unsaved { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.dn-filter { display: inline-flex; align-items: center; gap: var(--space-1); height: var(--button-height-sm); padding: 0 var(--space-1) 0 var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-full); background: var(--surface); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-filter > b { color: var(--ink); font-weight: var(--weight-medium); }
.dn-filter > .dn-icon-button { width: calc(var(--button-height-sm) - var(--space-2)); height: calc(var(--button-height-sm) - var(--space-2)); }
.dn-db .dn-table-cell { gap: var(--space-2); }
.dn-db .dn-table-wrap { max-width: none; }
.dn-db-view-more { display: none; }
.dn-db td.is-empty { color: transparent; }
.dn-db tr:hover td.is-empty, .dn-db td.is-empty:focus-within { color: var(--ink-tertiary); }
.dn-db td.is-active { box-shadow: inset 0 0 0 var(--stroke-line) var(--ink); }
.dn-db-add > td { color: var(--ink-tertiary); }
.dn-db-add button { display: inline-flex; align-items: center; gap: var(--gap-inline); min-height: var(--hit-min); padding: 0; border: 0; background: none; color: inherit; font: var(--type-callout); cursor: pointer; }
.dn-db-sum > td { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-db-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 36%); flex: 1; min-height: 0; }
.dn-db-split > .dn-app-content { min-width: 0; }
.dn-peek { display: flex; flex-direction: column; gap: var(--space-4); min-height: 0; overflow-y: auto; padding: var(--space-3) var(--space-6) var(--space-8); border-left: var(--stroke-line) solid var(--line); background: var(--surface); }
.dn-peek-bar { display: flex; gap: var(--space-1); margin-inline: calc(-1 * var(--space-3)); }
.dn-peek-bar > :last-child { margin-left: auto; }
.dn-peek h2 { margin: var(--space-3) 0 0; font: var(--type-title); }
.dn-peek .dn-props { padding-bottom: var(--space-4); border-bottom: var(--stroke-line) solid var(--line); }
.dn-peek p { margin: 0; font: var(--type-body); }
@media (max-width: 760px) {
  /* Views fold into the current tab with a chevron; unsaved-filter actions wait for a wider window. */
  .dn-db .dn-panel-tabs [role="tab"]:not([aria-selected="true"]), .dn-db .dn-panel-tabs > .dn-icon-button, .dn-db-unsaved, .dn-db .dn-panel-actions > .dn-button.is-plain { display: none; }
  .dn-db-view-more { display: block; }
  /* The table becomes a list: the title on its own line, the key properties under it. */
  .dn-db .dn-table-wrap :is(table, tbody) { display: block; }
  .dn-db .dn-table thead { display: none; }
  .dn-db .dn-table tbody tr { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-db .dn-table tbody td { display: block; width: auto; height: auto; padding: 0; border: 0; box-shadow: none; }
  .dn-db .dn-table tbody :is(td.is-empty, td.is-est), .dn-db .dn-table .dn-db-sum > td:not(:first-child) { display: none; }
  .dn-db td.is-primary { flex: 1 0 100%; color: var(--ink); }
  .dn-db :is(td.is-owner, td.is-due) { font: var(--type-footnote); }
  .dn-db td.is-owner .dn-avatar { display: none; }
}
@media (max-width: 960px) {
  .dn-db-split { grid-template-columns: minmax(0, 1fr); }
  .dn-peek { position: fixed; inset: 0; z-index: var(--z-overlay); border-left: 0; box-shadow: var(--shadow-float); }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><span class="dn-toolbar-title"><span class="dn-ws-path">产品 /</span>需求池</span><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
  <div class="dn-app-content"><div class="dn-db">
    <h2 class="dn-db-title">需求池</h2><p class="dn-db-lede">所有提过的需求，排期在评审会上定。</p>
    <div class="dn-panel-tabs is-plain" role="tablist" aria-label="视图">
      <button type="button" role="tab" aria-selected="true" id="ex-db-view-tab" aria-controls="ex-db-view-tab-panel"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg>全部<svg class="dn-icon dn-db-view-more" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <button type="button" role="tab" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg>按状态</button>
      <button type="button" role="tab" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg>排期</button>
      <button class="dn-icon-button" type="button" aria-label="新建视图"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <div class="dn-panel-actions"><span class="dn-db-unsaved">只对你生效</span><button class="dn-button is-plain" type="button">保存给所有人</button><button class="dn-icon-button" type="button" aria-label="排序"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button><button class="dn-icon-button" type="button" aria-label="搜索"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建</button></div>
    </div>
    <div class="dn-filters"><span class="dn-filter">状态 不是 <b>已上线</b><button class="dn-icon-button" type="button" aria-label="移除这条筛选"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span><span class="dn-filter">版本 是 <b>2.0</b><button class="dn-icon-button" type="button" aria-label="移除这条筛选"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>筛选</button></div>
    <div role="tabpanel" id="ex-db-view-tab-panel" aria-labelledby="ex-db-view-tab" class="dn-table-wrap"><table class="dn-table">
      <thead><tr><th scope="col">名称</th><th scope="col">状态</th><th scope="col">负责人</th><th class="is-number" scope="col">截止</th><th class="is-number" scope="col">估时（天）</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">导入时保留附件</a></td><td class="is-status"><span class="dn-tag">进行中</span></td><td class="is-owner"><span class="dn-table-cell"><span class="dn-avatar is-sm" aria-hidden="true">周</span>周舟</span></td><td class="is-due is-number">12月11日</td><td class="is-est is-number">5</td></tr>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">分享链接设置有效期</a></td><td class="is-status"><span class="dn-tag">进行中</span></td><td class="is-owner"><span class="dn-table-cell"><span class="dn-avatar is-sm" aria-hidden="true">林</span>林一</span></td><td class="is-due is-number is-active">12月9日</td><td class="is-est is-number">3</td></tr>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">同步冲突时保留两份</a></td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>阻塞</span></td><td class="is-owner is-empty">添加</td><td class="is-due is-empty">添加</td><td class="is-est is-number">8</td></tr>
        <tr class="dn-db-add"><td colspan="5"><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建</button></td></tr>
        <tr class="dn-db-sum"><td>3 条</td><td></td><td></td><td></td><td class="is-number">合计 16</td></tr>
      </tbody>
    </table></div>
  </div></div>
</div></div>
```

点行标题滑出侧窗，表格留在左侧：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><span class="dn-toolbar-title"><span class="dn-ws-path">产品 /</span>需求池</span></header>
  <div class="dn-db-split">
    <div class="dn-app-content"><div class="dn-db"><div class="dn-table-wrap"><table class="dn-table">
      <thead><tr><th scope="col">名称</th><th scope="col">状态</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">导入时保留附件</a></td><td><span class="dn-tag">进行中</span></td></tr>
        <tr aria-selected="true"><td class="is-primary"><a class="dn-table-link" href="#">分享链接设置有效期</a></td><td><span class="dn-tag">进行中</span></td></tr>
      </tbody>
    </table></div></div></div>
    <aside class="dn-peek" aria-label="分享链接设置有效期">
      <div class="dn-peek-bar"><button class="dn-icon-button" type="button" aria-label="展开成整页"><svg class="dn-icon" aria-hidden="true"><use href="#dn-expand"/></svg></button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div>
      <h2>分享链接设置有效期</h2>
      <dl class="dn-props"><dt>状态</dt><dd><span class="dn-tag">进行中</span></dd><dt>负责人</dt><dd>林一</dd><dt>截止</dt><dd>12月9日</dd><dt>估时</dt><dd>3 天</dd></dl>
      <p>分享时可以选 7 天、30 天或永久。过期后打开链接的人看到「链接已过期」，可以向作者申请。</p>
    </aside>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 表格转为列表（标题配两三个核心属性），视图收成「全部 ▾」，侧窗变整屏带返回。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 用 `Table` 支持拖拽列宽、表头排序、多选批量改、回车/Tab 原地编辑及 `.inspector`（⌥⌘I）；视图与筛选放工具栏。

```swift
Table(rows, selection: $selection, sortOrder: $sortOrder, columnCustomization: $columns) {
    TableColumn("名称", value: \.title); TableColumn("状态") { OptionTag(option: $0.status) }; TableColumn("截止", value: \.due) { Text($0.due, format: .dateTime.month().day()) }
}.inspector(isPresented: $showsPeek) { RowInspector(row: selectedRow) }
.toolbar { Picker("视图", selection: $view) { ForEach(views) { Label($0.name, systemImage: $0.symbol).tag($0.id) } }; Menu("筛选", systemImage: "line.3.horizontal.decrease") { FilterMenu(view: $view) } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">需求池</span><div class="dn-segmented" role="group" aria-label="视图"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">按状态</button><button type="button" aria-pressed="false">排期</button></div></div>
    <div class="ex-mac-body"><div class="dn-db"><table class="dn-table">
      <thead><tr><th scope="col">名称</th><th scope="col">状态</th><th class="is-number" scope="col">截止</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><a class="dn-table-link" href="#">导入时保留附件</a></td><td><span class="dn-tag">进行中</span></td><td class="is-number">12月11日</td></tr>
        <tr aria-selected="true"><td class="is-primary"><a class="dn-table-link" href="#">分享链接设置有效期</a></td><td><span class="dn-tag">进行中</span></td><td class="is-number">12月9日</td></tr>
      </tbody>
    </table></div></div>
  </div>
  <aside class="ex-mac-inspector" aria-label="分享链接设置有效期"><dl class="dn-props"><dt>状态</dt><dd>进行中</dd><dt>负责人</dt><dd>林一</dd><dt>截止</dt><dd>12月9日</dd><dt>估时</dt><dd>3 天</dd></dl></aside>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 视图各自呈手机形态（列表、单列看板、日视图、两列画廊）；视图切换放 `toolbarTitleMenu`，筛选放标题下横滑短句，点行推入详情页。

```swift
List(rows) { row in NavigationLink(value: row) { VStack(alignment: .leading) { Text(row.title); Text("\(row.status.name)　\(row.owner?.name ?? "")").font(.footnote).foregroundStyle(.secondary) } } }
    .navigationTitle(view.name).toolbarTitleMenu { ForEach(views) { v in Button(v.name, systemImage: v.symbol) { view = v } } }.safeAreaInset(edge: .top) { FilterStrip(filters: $view.filters) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">全部<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
  <div class="dn-filters"><span class="dn-filter">版本 是 <b>2.0</b><button class="dn-icon-button" type="button" aria-label="移除这条筛选"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></span></div>
  <ul class="dn-rows"><li class="dn-rows-item"><a class="dn-rows-text" href="#"><span class="dn-rows-title">导入时保留附件</span><span class="dn-rows-detail">进行中　周舟</span></a></li><li class="dn-rows-item"><a class="dn-rows-text" href="#"><span class="dn-rows-title">分享链接设置有效期</span><span class="dn-rows-detail">进行中　林一</span></a></li></ul>
</div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 新建数据库 | 三列（名称、状态、日期）三行空行，光标在首行名称 |
| 筛选无结果 | 保留表头，下方「没有符合筛选的记录」加「清除筛选」 |
| 未保存视图 | 标签旁「只对你生效」加「保存给所有人」「还原」，切视图后仍保留 |
| 改属性类型 | 确认影响（「改成日期后，有 3 个值认不出来，会被清空」加「改」和「取消」） |
| 很多行 / 只读 | 虚拟化可视行（汇总统计全量）；只读隐藏新建与保存，个人筛选仍可用 |

## 不要

- 每个选项一种颜色，把表格变成彩虹。
- 点一行跳去新页面，或把筛选藏进弹窗表达式编辑器。
- 一个人调排序，全员视图跟着变。
- 空单元格填「空」「无」「—」，或所有属性退化成文本框。

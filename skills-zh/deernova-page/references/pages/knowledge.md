# 资料库

智能体可读的文件、文件夹与同步数据源：查看内容量、同步新鲜度、使用方，并实时试检。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「资料库」、添加菜单（上传文件、连接文件夹、同步数据源）；整页支持拖入文件 | 是 |
| 筛选行 | 搜索、类型（全部、文件、文件夹、数据源）、只看有问题的（带计数） | 多于一屏时 |
| 列表 | [表格](../../../deernova-style/references/components/table.md)：名称、多少（篇/页/条）、用在哪些智能体、状态 | 是 |
| 状态 | 正常写「同步于 10 分钟前」；处理中写进度条「正在处理 32 / 120」；异常写清具体原因 | 是 |
| 详情 | 右侧栏显示来源、同步频率、上次增改、谁能看、用在谁、「立即同步」「移除」 | 是 |
| 检索试试 | 详情里输一句测试，列出命中片段和出处 | 是 |

- **写出上次同步时间与进度。** 「同步于 3 天前」比绿点有用；处理中写数字进度，问题落到具体文件（「3 页是扫描件，读不出文字」）。
- **提供检索测试。** 列出原文片段与出处，命中词用 `fill-selected` 高亮。
- **写清使用方与可见范围。** 无人用的标灰字「没有智能体在用」，团队共享标明范围，移除前提示受影响的智能体。

## 网页

桌面和手机浏览器的布局写法，窄屏规则见本节末尾。

```css
.dn-library { display: grid; grid-template-columns: minmax(0, 1fr) var(--pane-width); flex: 1; min-height: 0; }
.dn-library-main { min-width: 0; min-height: 0; overflow: auto; padding: var(--space-3) var(--page-margin) var(--space-8); }
.dn-library-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); padding-block: var(--space-2) var(--space-3); }
.dn-library-filters > .dn-input-group { flex: 0 1 240px; }
.dn-library-filters > .dn-library-problems { margin-left: auto; }
.dn-library td.is-unused { color: var(--ink-tertiary); }
/* 处理中：短条加数字进度 */
.dn-library-progress { display: inline-flex; align-items: center; gap: var(--space-2); font-variant-numeric: tabular-nums; }
.dn-library-progress > .dn-progress-track { flex: none; width: 64px; }
.dn-library-progress .dn-progress-bar { display: block; }
.dn-library-aside { display: flex; flex-direction: column; gap: var(--space-5); min-height: 0; overflow-y: auto; padding: var(--space-4); border-left: var(--stroke-line) solid var(--line); }
.dn-library-aside h3 { margin: 0; font: var(--type-headline); }
.dn-library-aside h4 { margin: 0 0 var(--space-2); color: var(--ink-secondary); font: var(--type-footnote); }
.dn-library-actions { display: flex; gap: var(--gap-stack); }
.dn-hits { display: grid; gap: var(--space-2); margin: var(--space-2) 0 0; padding: 0; list-style: none; }
.dn-hit { padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--surface-sunken); color: var(--ink); font: var(--type-callout); }
.dn-hit mark { background: var(--fill-selected); color: inherit; }
.dn-hit-source { display: block; margin-top: var(--space-1); color: var(--ink-tertiary); font: var(--type-caption); }
@media (max-width: 960px) {
  .dn-library { grid-template-columns: minmax(0, 1fr); }
  .dn-library-aside { display: none; }
}
@media (max-width: 760px) {
  .dn-library-filters { flex-wrap: nowrap; }
  .dn-library-filters > .dn-input-group { flex: 1 1 0; min-width: 0; }
  .dn-library-filters > .dn-segmented { display: none; }
  /* 窄屏换列表：图标+名称一行，下方状态 */
  .dn-library :is(table, tbody) { display: block; }
  .dn-library :is(thead, td.is-number, td.is-used, .dn-item-detail) { display: none; }
  .dn-library tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--space-1) var(--space-3); padding: var(--space-3) var(--table-cell-padding-x); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-library tbody td, .dn-library td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-library .dn-table-cell > .dn-icon { grid-column: 1; grid-row: 1 / span 2; }
  .dn-library .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-library td.is-status > * { grid-column: 2; grid-row: 2; justify-self: start; max-width: 100%; }
  .dn-library td.is-status > :not(.dn-tag) { color: var(--ink-tertiary); font: var(--type-footnote); }
}
```

表格写清同步时间、进度与具体问题，右侧看详情与检索测试：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>资料库</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button" aria-haspopup="menu" aria-expanded="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>添加<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button></div></header>
  <div class="dn-library">
    <div class="dn-library-main">
      <div class="dn-library-filters">
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索资料" aria-label="搜索资料"></label>
        <div class="dn-segmented" role="group" aria-label="类型"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">文件</button><button type="button" aria-pressed="false">文件夹</button><button type="button" aria-pressed="false">数据源</button></div>
        <button class="dn-button is-plain dn-library-problems" type="button" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg>只看有问题的 2</button>
      </div>
      <div class="dn-table-wrap"><table class="dn-table is-tall">
        <thead><tr><th scope="col">名称</th><th class="is-number" scope="col">多少</th><th scope="col">用在</th><th scope="col">状态</th></tr></thead>
        <tbody>
          <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span class="dn-item-text"><span class="dn-item-title">帮助中心</span><span class="dn-item-detail">每小时同步</span></span></span></td><td class="is-number">1,284 篇</td><td class="is-used">客服回复</td><td class="is-status"><span>同步于 10 分钟前</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-item-text"><span class="dn-item-title">2026 年发票</span><span class="dn-item-detail">上传的文件夹</span></span></span></td><td class="is-number">120 个文件</td><td class="is-used">发票整理</td><td class="is-status"><span class="dn-library-progress"><span class="dn-progress-track" role="progressbar" aria-valuenow="27" aria-valuemin="0" aria-valuemax="100" aria-label="处理进度"><span class="dn-progress-bar" style="width: 27%"></span></span>正在处理 32 / 120</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-item-text"><span class="dn-item-title">产品规格.pdf</span><span class="dn-item-detail">上传的文件</span></span></span></td><td class="is-number">48 页</td><td class="is-used">代码审查、客服回复</td><td class="is-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>3 页是扫描件，读不出文字</span></td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-item-text"><span class="dn-item-title">竞品资料</span><span class="dn-item-detail">上传的文件夹</span></span></span></td><td class="is-number">18 个文件</td><td class="is-used is-unused">没有智能体在用</td><td class="is-status"><span>10月3日上传</span></td></tr>
        </tbody>
      </table></div>
    </div>
    <aside class="dn-library-aside" aria-label="帮助中心">
      <div><h3>帮助中心</h3><dl class="dn-props"><dt>来源</dt><dd>help.example.com</dd><dt>同步</dt><dd>每小时，10 分钟前</dd><dt>上次</dt><dd>新增 6 篇，更新 14 篇</dd><dt>谁能看</dt><dd>团队里的人都能让智能体读它</dd><dt>用在</dt><dd>客服回复</dd></dl></div>
      <div class="dn-library-actions"><button class="dn-button is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg>立即同步</button><button class="dn-button is-plain is-sm" type="button">移除</button></div>
      <section>
        <h4>检索试试</h4>
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="退款多久到账" aria-label="问一句试试"></label>
        <ol class="dn-hits"><li class="dn-hit">申请通过后，<mark>退款</mark>会在 1 到 3 个工作日内原路<mark>到账</mark>。<span class="dn-hit-source">退款与发票 / 退款需要多久</span></li></ol>
      </section>
    </aside>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 筛选行只留搜索和「只看有问题的」；表格换单行列表（图标、名称、状态），点行进详情与检索试试；「添加」只留上传文件与同步数据源。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 放在主窗口侧边栏，用 `Table` 加 `.inspector` 放详情和检索试试；支持访达拖入（文件夹默认同步）；右键含在访达显示、立即同步、移除。

```swift
Table(sources, selection: $selected) {
    TableColumn("名称") { SourceNameCell(source: $0) }; TableColumn("多少") { Text($0.countText) }
    TableColumn("用在") { Text($0.agentNames.formatted(.list(type: .and))) }; TableColumn("状态") { SourceStatus(source: $0) }
}
.dropDestination(for: URL.self) { urls, _ in add(urls) }
.inspector(isPresented: $showsDetail) { SourceDetail(source: selectedSource); RetrievalTest(source: selectedSource) }
.toolbar { Menu("添加", systemImage: "plus") { AddSourceMenu() } }
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">资料库</span><button class="dn-glass dn-glass-button" type="button" aria-label="添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body dn-library-main"><table class="dn-table">
      <thead><tr><th scope="col">名称</th><th class="is-number" scope="col">多少</th><th scope="col">状态</th></tr></thead>
      <tbody>
        <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span>帮助中心</span></span></td><td class="is-meta is-number">1,284 篇</td><td>同步于 10 分钟前</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span>2026 年发票</span></span></td><td class="is-meta is-number">120 个文件</td><td>正在处理 32 / 120</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span>产品规格.pdf</span></span></td><td class="is-meta is-number">48 页</td><td><span class="dn-tag is-warning"><span class="dn-dot"></span>3 页读不出</span></td></tr>
      </tbody>
    </table></div>
  </div>
  <aside class="ex-mac-inspector dn-library-aside" aria-label="帮助中心">
    <dl class="dn-props"><dt>同步</dt><dd>每小时</dd><dt>谁能看</dt><dd>团队</dd><dt>用在</dt><dd>客服回复</dd></dl>
    <section><h4>检索试试</h4><label class="dn-input-group"><input type="search" value="退款多久到账" aria-label="问一句试试"></label><ol class="dn-hits"><li class="dn-hit"><mark>退款</mark>会在 1 到 3 个工作日内原路<mark>到账</mark>。<span class="dn-hit-source">退款需要多久</span></li></ol></section>
  </aside>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 有问题置顶，点入看详情与检索试试；添加调 `.fileImporter` 或从网址同步，左滑「立即同步」「移除」。

```swift
NavigationStack {
    List(sources) { source in
        NavigationLink(value: source) { VStack(alignment: .leading) { Label(source.name, systemImage: source.symbol); SourceStatus(source: source).font(.footnote).foregroundStyle(.secondary) } }
            .swipeActions { Button("立即同步", systemImage: "arrow.clockwise") { sync(source) } }
    }.navigationTitle("资料库").navigationDestination(for: Source.self) { SourceDetail(source: $0) }
        .fileImporter(isPresented: $importing, allowedContentTypes: [.item], allowsMultipleSelection: true) { add($0) }
        .toolbar { Menu("添加", systemImage: "plus") { AddSourceMenu(importing: $importing) } }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="添加"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <h3 class="ex-ios-large">资料库</h3>
    <ul class="dn-rows">
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-hidden="true"><use href="#dn-warning"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">产品规格.pdf</span><span class="dn-rows-detail">3 页是扫描件，读不出文字</span></a></li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state" aria-hidden="true"><use href="#dn-web"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">帮助中心</span><span class="dn-rows-detail">1,284 篇，同步于 10 分钟前</span></a></li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state" aria-hidden="true"><use href="#dn-folder"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">2026 年发票</span><span class="dn-rows-detail">正在处理 32 / 120</span></a></li>
    </ul>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 资料库为空 | [空状态](../../../deernova-style/references/components/empty-state.md)「把文件拖到这里，智能体就能读」，主按钮「上传文件」，次按钮「同步数据源」 |
| 正在处理 | 进度条加「32 / 120」；已完成部分立即可检索 |
| 部分读不出 | 写原因和数量；点开列明文件/页码与「重新上传」 |
| 同步失败 | 写原因加「重新连接」；保留并标明旧版本可用 |
| 检索无结果 | 提示换个说法或检查其他资料 |
| 移除 | 先说明受影响的智能体，确认后移除，30 天内可恢复 |

## 不要

- 只用彩色圆点不写同步时间与问题原因。
- 上传后只转圈不报进度，或不指出读不出的页码。
- 无法测试检索命中，或移除前不警告受影响的智能体。
- 把切片、向量等底层结构暴露给用户。

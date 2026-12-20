# 智能体列表

多个智能体的总入口：查看忙碌或出错状态，点开去用，或新建、复制。使用打开 [AI 对话页](chat.md)或 [AI 任务页](task.md)，配置打开[智能体配置](agent-settings.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「智能体」、主按钮「新建」（打开[智能体配置](agent-settings.md)空白草稿） | 是 |
| 筛选行 | 搜索、范围（我的、团队共享）、排序（最近使用） | 多于一屏时 |
| 列表 | [表格](../../../deernova-style/references/components/table.md)：名字、状态、真实数据列（模型、30 天对话、最近使用）；标记和说明可选 | 是 |
| 状态 | 空闲不写；只写需注意的：「运行中 2」「等你确认 1」「出错：原因」 | 是 |
| 行尾操作 | 「设置」「更多」（复制、停用、删除）图标按钮，桌面悬停出现，触屏常显 | 是 |
| 从模板开始 | 少于三个时列表下放三四个模板，点选打开预填草稿 | 新用户时 |

- **点名字去用，设置在行尾。** 行尾只放悬停出现的图标按钮（`settings` 加 `more`），省去文字按钮列宽。
- **用表格，不用卡片。** 表格便于对比模型和用量；列只放产品真实有的数据。
- **前导标记和说明可选且全表统一。** 有图标/单字数据时用单色[标记](../../../deernova-style/references/components/avatar.md)（不用 AI 头像、渐变块或表情）；全有说明才用两行高 `is-tall`（56），否则用单行 40。
- **起功能名，不起人名**（如「周报助手」）。
- **运行中用朱砂，问题用状态色。** 运行中加朱砂加载动画不套标签，等你确认用 `warning`，出错用 `danger`；等你确认排最前，空闲不挂标签。

## 网页

桌面和手机浏览器的布局写法；无说明或统计数据时去掉 `is-tall`、`dn-item-detail` 与对应列。

```css
.dn-agents { display: grid; align-content: start; gap: var(--space-2); width: 100%; max-width: var(--wide-max); margin-inline: auto; }
.dn-agents .dn-table-bar > .dn-input-group { width: min(100%, 320px); }
.dn-agents .dn-table-cell { gap: var(--space-3); max-width: 440px; }
.dn-agent-running { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--ink-secondary); white-space: nowrap; }
.dn-agent-running > dn-loader { --loader-size: var(--icon-size-sm); color: var(--brand); }
.dn-agents tr.is-off :is(.dn-mark, .dn-item-text) { opacity: 0.5; }
/* 窄屏：改为单行列表，标记在左，状态优先替换说明 */
@media (max-width: 760px) {
  .dn-agents :is(table, tbody) { display: block; }
  .dn-agents :is(thead, .is-meta), .dn-agents td.is-actions .dn-icon-button:first-child { display: none; }
  .dn-agents tbody tr { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; column-gap: var(--space-3); padding: var(--space-2) var(--space-2); border-bottom: var(--stroke-line) solid var(--line); }
  .dn-agents tbody td, .dn-agents td.is-primary :is(.dn-table-cell, .dn-item-text) { display: contents; }
  .dn-agents .dn-mark { grid-column: 1; grid-row: 1 / span 2; }
  .dn-agents .dn-item-title { grid-column: 2; grid-row: 1; }
  .dn-agents :is(.dn-item-detail, td.is-status > *) { grid-column: 2; grid-row: 2; justify-self: start; max-width: 100%; }
  .dn-agents tr:has(> td.is-status > *) .dn-item-detail { display: none; }
  .dn-agents td.is-actions > .dn-table-cell { display: flex; grid-column: 3; grid-row: 1 / span 2; }
}
```

等你确认置顶，空闲不写状态，出错写原因：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>智能体</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建</button></div></header>
  <div class="dn-app-content"><div class="dn-agents">
    <div class="dn-table-bar">
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索智能体" aria-label="搜索智能体"></label>
      <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">我的</button><button type="button" aria-pressed="false">团队共享</button></div>
    </div>
    <div class="dn-table-wrap"><table class="dn-table is-tall">
      <thead><tr><th scope="col">智能体</th><th scope="col">状态</th><th class="is-meta" scope="col">模型</th><th class="is-meta is-number" scope="col">30 天对话</th><th class="is-meta" scope="col" aria-sort="descending"><button class="dn-sort" type="button">最近使用<svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button></th><th class="is-actions" scope="col"><span class="sr-only">操作</span></th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">票</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">发票整理</a><span class="dn-item-detail">读邮箱里的发票，按月汇总成表格</span></span></span></td><td class="is-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>等你确认 1</span></td><td class="is-meta">deepseek-chat</td><td class="is-meta is-number">64</td><td class="is-meta">15 分钟前</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">代码审查</a><span class="dn-item-detail">看每个合并请求，指出可能出错的地方</span></span></span></td><td class="is-status"><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>运行中 2</span></td><td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">312</td><td class="is-meta">刚刚</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">客服回复</a><span class="dn-item-detail">按帮助中心的文档起草回复，发送前给人看</span></span></span></td><td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>出错：帮助中心连不上</span></td><td class="is-meta">qwen-plus</td><td class="is-meta is-number">1,208</td><td class="is-meta">昨天</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
        <tr class="is-off"><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">研</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">竞品调研</a><span class="dn-item-detail">已停用</span></span></span></td><td class="is-status"></td><td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">0</td><td class="is-meta">10月3日</td><td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td></tr>
      </tbody>
    </table></div>
  </div></div>
</div></div>
```

### 窄屏和手机浏览器

- 表格收成单行列表（标记、名字、说明或状态），隐藏模型与次数，「设置」收进「更多」。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 常用智能体固定在侧边栏（带等待角标），「全部智能体」用可排序 `Table`；双击开始用，⌘I 打开设置，右键含复制/停用/删除。

```swift
NavigationSplitView {
    List(selection: $selection) {
        Label("全部智能体", systemImage: "square.grid.2x2").tag(Destination.allAgents)
        Section("智能体") { ForEach(pinnedAgents) { a in Label { Text(a.name) } icon: { AgentMark(a) }.badge(a.waitingCount).tag(Destination.agent(a.id)) } }
    }
} detail: {
    Table(agents, selection: $selectedAgent, sortOrder: $sortOrder) {
        TableColumn("智能体") { AgentNameCell(agent: $0) }; TableColumn("状态") { AgentStatus(agent: $0) }; TableColumn("模型", value: \.modelName)
        TableColumn("30 天对话", value: \.conversationCount) { Text($0.conversationCount, format: .number) }
    }
    .contextMenu(forSelectionType: Agent.ID.self) { AgentActions(ids: $0) } primaryAction: { open($0) }
    .toolbar { Button("新建", systemImage: "plus", action: newAgent) }
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="智能体">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-sidebar-label">全部智能体</span></a>
    <p class="dn-sidebar-heading">智能体</p>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-sidebar-label">发票整理</span><span class="dn-sidebar-count">1</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg><span class="dn-sidebar-label">代码审查</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">全部智能体</span><button class="dn-glass dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-agents"><table class="dn-table is-tall">
      <thead><tr><th scope="col">智能体</th><th scope="col">状态</th><th class="is-number" scope="col">30 天对话</th></tr></thead>
      <tbody>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">票</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">发票整理</a><span class="dn-item-detail">按月汇总发票</span></span></span></td><td><span class="dn-tag is-warning"><span class="dn-dot"></span>等你确认 1</span></td><td class="is-number">64</td></tr>
        <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">代码审查</a><span class="dn-item-detail">看每个合并请求</span></span></span></td><td><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>运行中 2</span></td><td class="is-number">312</td></tr>
        <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">客服回复</a><span class="dn-item-detail">帮助中心连不上</span></span></span></td><td><span class="dn-tag is-danger"><span class="dn-dot"></span>出错</span></td><td class="is-number">1,208</td></tr>
      </tbody>
    </table></div></div>
  </div>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 一行一个（标记、名字、说明或状态），点行使用、左滑「设置」「停用」（删除在设置页底），右上角新建、下拉搜索。

```swift
NavigationStack {
    List(agents) { agent in
        NavigationLink(value: agent) {
            HStack(alignment: .firstTextBaseline, spacing: Deernova.space3) { AgentMark(agent); VStack(alignment: .leading) { Text(agent.name); Text(agent.statusText ?? agent.summary).font(.footnote).foregroundStyle(.secondary) } }
        }.swipeActions { Button("设置", systemImage: "slider.horizontal.3") { edit(agent) } }
    }.navigationTitle("智能体").searchable(text: $query).toolbar { Button("新建", systemImage: "plus", action: newAgent) }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <h3 class="ex-ios-large">智能体</h3>
    <ul class="dn-rows">
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">票</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">发票整理</span><span class="dn-rows-detail">等你确认：把汇总表发给财务</span></a></li>
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">代码审查</span><span class="dn-rows-detail">运行中 2</span></a></li>
      <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">客服回复</span><span class="dn-rows-detail">出错：帮助中心连不上</span></a></li>
    </ul>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 还没有智能体 | [空状态](../../../deernova-style/references/components/empty-state.md)「建一个智能体，交给它一件重复的事」，主按钮「新建」加模板 |
| 搜索无结果 | 「没有叫“周报”的智能体」，加「新建一个叫“周报”的智能体」 |
| 出错 | 状态写原因，点击直接打开出错的配置项 |
| 已停用 | 标记和名字变淡并排最后，说明写「已停用」，不能运行但可打开设置 |
| 团队共享只读 | 「设置」打开只读配置页 |

## 不要

- 配 AI 头像、渐变块或拟人表情与名字。
- 没有数据时硬编说明、单字标记或统计列（把单行撑成两行高）。
- 用卡片网格管理智能体，或满屏「空闲」标签及纯色圆点。
- 点一行进设置页而非去用，或混淆停用与删除且不写后果。

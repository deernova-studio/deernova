# 智能体列表

用户有好几个智能体：周报助手、代码审查、客服回复、发票整理。这一页是它们的总入口，用户在这里找到一个去用，看哪个在忙、哪个出了问题，也在这里新建一个或复制一个。用一个智能体的页面是 [AI 对话页](chat.md) 或 [AI 任务页](task.md)，改它的页面是[智能体配置](agent-settings.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「智能体」、新建；新建打开[智能体配置](agent-settings.md)的空白草稿 | 是 |
| 筛选行 | 搜索、范围（我的、团队共享）、排序（最近使用） | 多于一屏时 |
| 列表 | [表格](../../../deernova-style/references/components/table.md)：第一列是智能体的名字，后面是状态，再按产品有的数据加列（模型、30 天对话、最近使用）；前导标记和名字下面的说明都是可选的，见下面 | 是 |
| 状态 | 空闲时不写；只写要人注意的：「运行中 2」「等你确认 1」「出错」，出错的写原因 | 是 |
| 行尾操作 | 「设置」图标按钮和「更多」（复制、停用、删除），悬停才出现，触屏上一直显示 | 是 |
| 从模板开始 | 智能体少于三个时，列表下面三四个模板，点一个打开预先填好的草稿 | 新用户时 |

- **点名字是去用它，设置在行尾。** 用的次数远多于改的次数。点名字打开它的对话或任务；行尾的「设置」打开配置页。行尾只放图标按钮（`settings` 加 `more`），按[表格](../../../deernova-style/references/components/table.md)的行操作做成悬停才出现；不放文字按钮，否则这一列要留出文字的宽度，表格右边空出一块。
- **用表格，不用卡片。** 智能体之间要比较模型、用了多少、多久没用，这是表格的事。卡片网格适合挑模板，不适合管理自己的十几个智能体。
- **列跟着产品的数据走。** 模型、30 天对话、最近使用这些列，产品有这份数据才放；没有的不为了这张表去加接口。只剩名字和状态时，表格照样成立。
- **前导标记可选。** 产品里每个智能体本来就有图标，或者用户能给它选一个字或图标时才放；名字已经分得开、产品也没有图标数据时不放，名字直接顶到行首。放的话是一个字或一个线性图标，黑白，用[头像与标记](../../../deernova-style/references/components/avatar.md)里的档位；不用 AI 生成的头像、渐变色块、拟人表情。一张表里要么都有，要么都没有。
- **名字下面的说明可选。** 产品有说明字段、而且只看名字猜不出它做什么时才带；这时整张表用两行的行高（`is-tall`，桌面 56）和大一档的标记。没有说明时用单行表：行高 40，标记用 `dn-mark is-sm` 或不放。不要为了显得完整编一句说明，也不要只有一部分行带说明。
- **名字写它做什么。** 「周报助手」「代码审查」，不起人名；说明一句话写它做什么、读什么：「每周五读本周的笔记和日程，起草周报」。
- **运行中用朱砂，问题用状态色。** 「运行中」前面一个朱砂的加载动画，不放进标签；「等你确认」用 `warning` 标签，「出错」用 `danger` 标签。
- **状态只写要人注意的。** 空闲的行不放「空闲」标签，不然满屏标签，真正出错的那个反而看不见。等你确认的智能体排在最前面。

## 网页

HTML 和 CSS 的写法，Web 应用和官网都按这一节做。窄屏和手机浏览器见本节最后。

下面的示例画的是数据最全的情况：每个智能体都有标记和一句说明，所以用两行的表。产品没有说明字段时，去掉 `is-tall` 和 `dn-item-detail`，标记换成 `dn-mark is-sm` 或整个去掉；没有模型、次数这些数据时，去掉对应的列。

```css
.dn-agents { display: grid; align-content: start; gap: var(--space-2); width: 100%; max-width: var(--wide-max); margin-inline: auto; }
.dn-agents .dn-table-bar > .dn-input-group { width: min(100%, 320px); }
.dn-agents .dn-table-cell { gap: var(--space-3); max-width: 440px; }
.dn-agent-running { display: inline-flex; align-items: center; gap: var(--space-1); color: var(--ink-secondary); white-space: nowrap; }
.dn-agent-running > dn-loader { --loader-size: var(--icon-size-sm); color: var(--brand); }
.dn-agents tr.is-off :is(.dn-mark, .dn-item-text) { opacity: 0.5; }
/* 窄屏：一行一个智能体。标记在左，名字一行，下面一行有状态写状态、没有写说明；模型和次数不显示，「设置」收进「更多」 */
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

等你确认的排在最前，空闲的不写状态，出错的写原因；点名字去用，行尾是设置：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>智能体</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建</button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-agents">
        <div class="dn-table-bar">
          <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索智能体" aria-label="搜索智能体"></label>
          <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">我的</button><button type="button" aria-pressed="false">团队共享</button></div>
        </div>
        <div class="dn-table-wrap">
          <table class="dn-table is-tall">
            <thead><tr>
              <th scope="col">智能体</th>
              <th scope="col">状态</th>
              <th class="is-meta" scope="col">模型</th>
              <th class="is-meta is-number" scope="col">30 天对话</th>
              <th class="is-meta" scope="col" aria-sort="descending"><button class="dn-sort" type="button">最近使用<svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-down"/></svg></button></th>
              <th class="is-actions" scope="col"><span class="sr-only">操作</span></th>
            </tr></thead>
            <tbody>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">票</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">发票整理</a><span class="dn-item-detail">读邮箱里的发票，按月汇总成表格</span></span></span></td>
                <td class="is-status"><span class="dn-tag is-warning"><span class="dn-dot"></span>等你确认 1</span></td>
                <td class="is-meta">deepseek-chat</td><td class="is-meta is-number">64</td><td class="is-meta">15 分钟前</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">代码审查</a><span class="dn-item-detail">看每个合并请求，指出可能出错的地方</span></span></span></td>
                <td class="is-status"><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>运行中 2</span></td>
                <td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">312</td><td class="is-meta">刚刚</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">客服回复</a><span class="dn-item-detail">按帮助中心的文档起草回复，发送前给人看</span></span></span></td>
                <td class="is-status"><span class="dn-tag is-danger"><span class="dn-dot"></span>出错：帮助中心连不上</span></td>
                <td class="is-meta">qwen-plus</td><td class="is-meta is-number">1,208</td><td class="is-meta">昨天</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">周</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">周报助手</a><span class="dn-item-detail">每周五读本周的笔记和日程，起草周报</span></span></span></td>
                <td class="is-status"></td>
                <td class="is-meta">deepseek-chat</td><td class="is-meta is-number">26</td><td class="is-meta">11月29日</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">会</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">会议记录</a><span class="dn-item-detail">读会议录音，整理成要点和待办</span></span></span></td>
                <td class="is-status"></td>
                <td class="is-meta">deepseek-chat</td><td class="is-meta is-number">48</td><td class="is-meta">11月27日</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr>
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-calendar"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">日程安排</a><span class="dn-item-detail">看邮件里的会议邀请，排进日历</span></span></span></td>
                <td class="is-status"></td>
                <td class="is-meta">qwen-plus</td><td class="is-meta is-number">9</td><td class="is-meta">11月20日</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
              <tr class="is-off">
                <td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">研</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">竞品调研</a><span class="dn-item-detail">已停用</span></span></span></td>
                <td class="is-status"></td>
                <td class="is-meta">deepseek-reasoner</td><td class="is-meta is-number">0</td><td class="is-meta">10月3日</td>
                <td class="is-actions is-reveal"><span class="dn-table-cell"><button class="dn-icon-button is-sm" type="button" aria-label="设置"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button><button class="dn-icon-button is-sm" type="button" aria-label="更多操作"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 表格换成一行一个智能体的列表：标记、名字和说明；状态写在说明的位置，有状态时替换说明。模型和次数不显示。
- 「设置」收进行尾的「更多」。

## Mac 应用

原生 macOS 应用，用 SwiftUI 和系统控件。和网页是同一个设计：区块、设计变量、组件和文案都相同，下面只写外壳的不同：窗口、材质、导航方式、系统控件和输入方式。尺寸见 style 的 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 智能体同时出现在侧边栏，常用的几个固定在上面，点一下就开始用；有等你确认的，名字后面显示数字。
- 侧边栏最上面的「全部智能体」打开这一页，用 `Table`，列可以排序、可以拖宽。
- 双击一行开始用；⌘I 或「设置」打开配置；右键菜单里有复制、停用、删除。

```swift
NavigationSplitView {
    List(selection: $selection) {
        Label("全部智能体", systemImage: "square.grid.2x2").tag(Destination.allAgents)
        Section("智能体") {
            ForEach(pinnedAgents) { agent in
                Label { Text(agent.name) } icon: { AgentMark(agent) }
                    .badge(agent.waitingCount)
                    .tag(Destination.agent(agent.id))
            }
        }
    }
} detail: {
    Table(agents, selection: $selectedAgent, sortOrder: $sortOrder) {
        TableColumn("智能体") { AgentNameCell(agent: $0) }
        TableColumn("状态") { AgentStatus(agent: $0) }
        TableColumn("模型", value: \.modelName)
        TableColumn("30 天对话", value: \.conversationCount) { Text($0.conversationCount, format: .number) }
        TableColumn("最近使用", value: \.lastUsed) { Text($0.lastUsed, format: .relative(presentation: .named)) }
    }
    .contextMenu(forSelectionType: Agent.ID.self) { ids in AgentActions(ids: ids) } primaryAction: { ids in open(ids) }
    .toolbar { Button("新建", systemImage: "plus", action: newAgent) }
}
```

侧边栏里是常用的智能体，「全部智能体」是一张可以排序的表：

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="智能体">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-sidebar-label">全部智能体</span></a>
    <p class="dn-sidebar-heading">智能体</p>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-sidebar-label">发票整理</span><span class="dn-sidebar-count">1</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg><span class="dn-sidebar-label">代码审查</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">周报助手</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span class="dn-sidebar-label">客服回复</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg><span class="dn-sidebar-label">会议记录</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg><span class="dn-sidebar-label">日程安排</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">全部智能体</span><button class="dn-glass dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body">
      <div class="dn-agents"><table class="dn-table is-tall">
        <thead><tr><th scope="col">智能体</th><th scope="col">状态</th><th class="is-number" scope="col">30 天对话</th></tr></thead>
        <tbody>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">票</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">发票整理</a><span class="dn-item-detail">按月汇总发票</span></span></span></td><td><span class="dn-tag is-warning"><span class="dn-dot"></span>等你确认 1</span></td><td class="is-number">64</td></tr>
          <tr aria-selected="true"><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">代码审查</a><span class="dn-item-detail">看每个合并请求</span></span></span></td><td><span class="dn-agent-running"><dn-loader name="spinner"></dn-loader>运行中 2</span></td><td class="is-number">312</td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">周</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">周报助手</a><span class="dn-item-detail">每周五起草周报</span></span></span></td><td></td><td class="is-number">26</td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">客服回复</a><span class="dn-item-detail">帮助中心连不上</span></span></span></td><td><span class="dn-tag is-danger"><span class="dn-dot"></span>出错</span></td><td class="is-number">1,208</td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true">会</span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">会议记录</a><span class="dn-item-detail">整理成要点和待办</span></span></span></td><td></td><td class="is-number">48</td></tr>
          <tr><td class="is-primary"><span class="dn-table-cell"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-calendar"/></svg></span><span class="dn-item-text"><a class="dn-item-title dn-table-link" href="#">日程安排</a><span class="dn-item-detail">把会议邀请排进日历</span></span></span></td><td></td><td class="is-number">9</td></tr>
        </tbody>
      </table></div>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 应用，用 SwiftUI 和系统控件。和网页是同一个设计：区块、设计变量、组件和文案都相同，下面只写外壳的不同：窗口、材质、导航方式、系统控件和输入方式。iPad 按 Mac 应用的结构、触控的尺寸来做。

- 一行一个智能体：标记、名字，下面一行是说明；有状态时状态替换说明。模型和次数不显示，进了设置再看。
- 点一行开始用；左滑是「设置」和「停用」，删除在设置页的最后。
- 新建在右上角；搜索在下拉时出现。

```swift
NavigationStack {
    List(agents) { agent in
        NavigationLink(value: agent) {
            HStack(alignment: .firstTextBaseline, spacing: Deernova.space3) {
                AgentMark(agent)
                VStack(alignment: .leading) {
                    Text(agent.name)
                    Text(agent.statusText ?? agent.summary).font(.footnote).foregroundStyle(.secondary)
                }
            }
        }
        .swipeActions { Button("设置", systemImage: "slider.horizontal.3") { edit(agent) } }
    }
    .navigationTitle("智能体")
    .searchable(text: $query)
    .toolbar { Button("新建", systemImage: "plus", action: newAgent) }
}
```

有状态的智能体用状态替换说明，等你确认的排在最上面：

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">智能体</h3>
      <ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">票</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">发票整理</span><span class="dn-rows-detail">等你确认：把汇总表发给财务</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-code"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">代码审查</span><span class="dn-rows-detail">运行中 2</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">周</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">周报助手</span><span class="dn-rows-detail">每周五读本周的笔记和日程，起草周报</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">客服回复</span><span class="dn-rows-detail">出错：帮助中心连不上</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true">会</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">会议记录</span><span class="dn-rows-detail">读会议录音，整理成要点和待办</span></a></li>
        <li class="dn-rows-item"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-calendar"/></svg></span><a class="dn-rows-text" href="#"><span class="dn-rows-title">日程安排</span><span class="dn-rows-detail">看邮件里的会议邀请，排进日历</span></a></li>
      </ul>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 还没有智能体 | [空状态](../../../deernova-style/references/components/empty-state.md)「建一个智能体，交给它一件重复的事」，主按钮「新建」，下面三四个模板 |
| 搜索没有结果 | 「没有叫“周报”的智能体」，加「新建一个叫“周报”的智能体」 |
| 出错 | 状态列写原因（「帮助中心连不上」），点一下打开配置页里出问题的那一项 |
| 已停用 | 标记和名字变淡，排在最后；说明的位置写「已停用」，不能开始用，设置照常能打开 |
| 团队共享、只能用 | 行尾的「设置」照常，打开的配置页只读 |

## 不要

- 每个智能体配一张 AI 生成的头像、一块渐变色，或者拟人的表情和名字。
- 照抄示例：产品没有说明字段也编一句说明、硬塞一个单字标记，把单行就够的表撑成 56 高的两行表；产品没有的统计列也加上，再去补接口。
- 管理自己的智能体用卡片网格，每张卡片一段介绍，看不出哪个在忙、哪个出错。
- 每一行都挂「空闲」「正常」的标签；状态只用彩色圆点，不写字。
- 点一行进入设置页，想用它反而要找按钮。
- 删除和停用不区分；删除不说明它的对话和任务会怎样。

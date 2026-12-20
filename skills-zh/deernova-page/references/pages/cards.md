# 卡片页

以画面为主浏览的条目（文档缩略图、设计稿、相册、模板），适合「看一眼挑一个」。同类文字需逐条对比时用[列表页](list.md)或[表格](../../../deernova-style/references/components/table.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 范围名称、新建按钮，可选列表/卡片切换 | 是 |
| 筛选行 | [分段控件](../../../deernova-style/references/components/segmented.md)切范围（全部、我的、共享），右侧排序 | 否 |
| 卡片网格 | 等宽卡片按可用宽度增减列数，间距 `card-gap` | 是 |
| 加载更多 | 末尾「加载更多」或触底自动接续 | 条目多时 |

卡片从上到下放：**预览**（固定比例：文档 4:3、照片 1:1 或 3:2；无图排正文前几行）、**标题**（单行截断）、**一条次要信息**（修改时间或作者）。

- 用[带预览的卡片](../../../deernova-style/references/components/card.md#带预览的卡片)：整卡可点且内无主按钮，更多操作悬停显于预览右上角或右键菜单。
- 同网格只用一种预览比例使同行自然对齐；选中与拖动用 `fill-selected` 和 1px 描边，不加阴影。

## 网页

```css
.dn-gallery-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-bottom: var(--space-4); }
.dn-gallery-bar > :last-child:not(:first-child) { margin-left: auto; }
.dn-gallery-more { display: flex; justify-content: center; margin-top: var(--gap-group); }
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>文档</span></h2>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="列表视图"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button><button class="dn-icon-button" type="button" aria-label="新建文档"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    </header>
    <div class="dn-app-content">
      <div class="dn-gallery-bar">
        <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">我的</button><button type="button" aria-pressed="false">共享</button></div>
        <button class="dn-button is-plain" type="button">最近修改<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      </div>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a>
        <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>三件事：设置页上线、搜索支持文件夹、iPad 版进入测试。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>设计周会记录</strong>按钮之间统一留 8，表格放不下时改成列表，空状态不放插图。</p></div><div class="dn-tile-text"><span class="dn-tile-title">设计周会记录</span><span class="dn-tile-meta">12月3日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview is-pending"></div><div class="dn-tile-text"><span class="dn-tile-title">杭州周末去哪儿</span><span class="dn-tile-meta">11月2日</span></div></a>
      </div>
      <div class="dn-gallery-more"><button class="dn-button" type="button">加载更多</button></div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 按宽度减列（最窄 160，手机两列）并保持预览比例；筛选放不下时收进下拉，悬停操作改长按菜单或右上角常驻「更多」。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- `LazyVGrid` 自适应列；单击选中（1px `ink` 描边）、双击打开、空格预览，右键菜单替代悬停「更多」。

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(.adaptive(minimum: 160), spacing: Deernova.cardGap)]) { ForEach(documents) { DocumentTile(document: $0) } }
}.contextMenu(forSelectionType: Document.ID.self) { DocumentActions(ids: $0) } primaryAction: { open($0) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="文件夹"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部文档</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">我的</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg><span class="dn-sidebar-label">共享</span></a></nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">全部文档</span><button class="dn-glass dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>设置页上线、搜索支持文件夹。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>支付超时复盘</strong>重试间隔改成指数退避。</p></div><div class="dn-tile-text"><span class="dn-tile-title">支付超时复盘</span><span class="dn-tile-meta">11月10日</span></div></a></div></div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 固定两列网格，导航栏下放分段控件，长按 `.contextMenu` 出菜单与预览（或右上角常驻「更多」）。

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(), GridItem()], spacing: Deernova.cardGap) {
        ForEach(documents) { doc in NavigationLink(value: doc) { DocumentTile(document: doc) }.contextMenu { DocumentActions(document: doc) } preview: { DocumentPreview(document: doc) } }
    }
}.navigationTitle("文档")
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">文档</h3>
      <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">我的</button><button type="button" aria-pressed="false">共享</button></div>
      <div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>设置页上线、搜索支持文件夹。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a></div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 空状态 | [空状态](../../../deernova-style/references/components/empty-state.md)：「还没有文档」加「新建文档」（可选「从模板开始」） |
| 预览生成中 | 预览区用 `surface-sunken` 占位，标题照常显示，就绪后淡入不跳动 |
| 生成失败 | 预览区放文件类型图标，不报红；点开后再说明 |
| 加载中 | 与真实卡片等尺寸的[骨架](../../../deernova-style/references/components/skeleton.md)块填满一屏 |
| 标题过长 | 单行截断，悬停显示全文 |

## 不要

- 给卡片加彩色图标底块、渐变封面、阴影或悬停上浮放大。
- 在整卡可点的卡片内放「查看详情」「编辑」「删除」按钮，或靠截断标题凑等高。
- 把订单、任务、联系人等同类文字条目排成卡片，或首屏一次加载几百张而不分页。

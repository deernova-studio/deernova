# 工作区与页面树

文档类应用的外壳：左边是嵌套页面树，右边是打开的页面，默认进入工作区首页（最近编辑、提到你的）。单页编辑见[文档编辑页](editor.md)，块操作见[块编辑](blocks.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 工作区切换 | 侧栏顶部：工作区名字与切换菜单 | 多工作区时 |
| 常用入口 | 搜索（⌘K）、首页、收件箱（提及与指派） | 是 |
| 收藏 | 钉住的页面，平铺不展开子页面 | 有收藏时 |
| 页面树 | 「团队空间」和「私人」两组；有子页面行首带展开箭头，子页面缩进一级 | 是 |
| 行尾操作 | 悬停或选中时出现：更多（重命名、移动、复制链接、删除）、新建子页面 | 是 |
| 侧栏底部 | 模板、回收站、设置 | 是 |
| 工作区首页 | 最近编辑与提到你的评论；不放欢迎语和技巧卡片 | 是 |

- **展开上限四层。** 层级不限，但侧栏只缩进到第四层，更深层级走顶栏路径。
- **默认图标加当前高亮。** 页面用文档图标、数据库用表格图标，不用表情符号或彩色封面；当前页自动展开上级、铺 `fill-selected` 底并滚入视野。
- **拖动与公开确认。** 拖到行上成子页面，拖到行间排序（仅画 1px 墨线或墨框）；「私人」挪到「团队空间」前确认「团队里所有人都能看到它和它的 3 个子页面」。
- **删除先进回收站。** 连同子页面移入回收站，底部轻提示「已删除“发布 2.0”和 2 个子页面」加「撤销」，30 天后清除。

## 网页

```css
.dn-workspace { display: flex; align-items: center; gap: var(--space-2); min-height: var(--row-height); padding: 0 var(--row-padding-x); border: 0; border-radius: var(--row-radius); background: none; color: var(--ink); font: var(--weight-semibold) var(--type-callout-size)/1.2 var(--font-sans); text-align: left; cursor: pointer; }
.dn-workspace > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); margin-inline-start: calc(var(--gap-inline) - var(--space-2)); color: var(--ink-tertiary); } /* 名字后面的箭头只隔 gap-inline */
.dn-tree, .dn-tree ul { margin: 0; padding: 0; list-style: none; }
.dn-tree ul { padding-left: var(--space-4); }
.dn-tree-row { display: flex; align-items: center; gap: 2px; min-height: var(--row-height); padding: 0 var(--space-1); border-radius: var(--row-radius); }
@media (hover: hover) { .dn-tree-row:hover { background: var(--fill-hover); } }
.dn-tree-row[aria-current="page"] { background: var(--fill-selected); }
.dn-tree-toggle { display: grid; place-items: center; flex: none; width: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); height: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); padding: 0; border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); cursor: pointer; }
.dn-tree-toggle > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: rotate var(--duration-base) var(--ease-standard); }
.dn-tree-toggle[aria-expanded="false"] > .dn-icon { rotate: -90deg; }
.dn-tree-row > a { display: flex; align-items: center; align-self: stretch; gap: var(--space-2); flex: 1; min-width: 0; color: var(--ink); font: var(--type-callout); text-decoration: none; }
.dn-tree-row > a > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-tree-row > a > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-tree-actions { display: none; flex: none; }
.dn-tree-actions > .dn-icon-button { width: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); height: max(var(--hit-min), calc(var(--row-height) - var(--space-4))); }
.dn-tree-row:is(:hover, :focus-within, [aria-current="page"]) > .dn-tree-actions { display: flex; }
.dn-ws-home { display: grid; align-content: start; gap: var(--space-8); width: 100%; max-width: var(--content-max); margin-inline: auto; }
.dn-ws-home h2 { margin: 0 0 var(--space-2); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-footnote-size)/var(--type-footnote-line) var(--font-sans); }
.dn-ws-path { color: var(--ink-tertiary); }
.dn-ws-menu { display: none; }
@media (max-width: 760px) { .dn-ws-menu { display: grid; } }
```

```html
<div class="dn-app ex-page is-tall">
  <nav class="dn-sidebar" aria-label="侧边栏">
    <button class="dn-workspace" type="button" aria-haspopup="menu"><span class="dn-mark is-sm" aria-hidden="true">山</span>山间工作室<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span><span class="dn-sidebar-count">⌘K</span></a>
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-home"/></svg><span class="dn-sidebar-label">首页</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-bell"/></svg><span class="dn-sidebar-label">收件箱</span><span class="dn-sidebar-count">2</span></a>
    </div>
    <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading">收藏<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">需求文档</span></a></details>
    <details class="dn-sidebar-group" open>
      <summary class="dn-sidebar-heading">团队空间<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
      <ul class="dn-tree" aria-label="团队空间"><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="收起产品"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>产品</span></a></div><ul><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="收起发布 2.0"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>发布 2.0</span></a></div><ul><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>需求文档</span></a></div></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>发布清单</span></a></div></li></ul></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span>需求池</span></a></div></li></ul></li><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="false" aria-label="展开工程"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>工程</span></a></div></li></ul>
    </details>
    <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading">私人<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><ul class="dn-tree" aria-label="私人"><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>读书笔记</span></a></div></li></ul></details>
    <div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-template"/></svg><span class="dn-sidebar-label">模板</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-sidebar-label">回收站</span></a></div>
  </nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-ws-menu" type="button" aria-label="打开侧边栏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>首页</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="新建页面"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div></header>
    <div class="dn-app-content"><div class="dn-ws-home">
      <section aria-label="最近编辑"><h2>最近编辑</h2><ul class="dn-rows">
        <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">需求文档</span><span class="dn-rows-detail"><span class="dn-ws-path">产品 / 发布 2.0</span>　你在 10 分钟前编辑</span></a></li>
        <li class="dn-rows-item"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">需求池</span><span class="dn-rows-detail"><span class="dn-ws-path">产品</span>　周舟在 1 小时前加了 3 条</span></a></li>
      </ul></section>
      <section aria-label="提到你的"><h2>提到你的</h2><ul class="dn-rows">
        <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">沈</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">沈遥在「发布清单」里提到你</span><span class="dn-rows-detail">灰度比例要不要从 5% 开始？@林一 你定一下。</span></a><span class="dn-rows-meta">10:24</span></li>
        <li class="dn-rows-item"><span class="dn-avatar is-lg" aria-hidden="true">周</span><a class="dn-rows-text" href="#"><span class="dn-rows-title">周舟回复了你的评论</span><span class="dn-rows-detail">附件导入那段我补了截图，再看看。</span></a><span class="dn-rows-meta">昨天</span></li>
      </ul></section>
    </div></div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 侧边栏收成抽屉，打开页面后自动收起；展开箭头点击区扩至 `hit-min`（点标题打开、点箭头展开）；拖动换成「更多 › 移到…」。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 侧边栏用 `List` 加 `OutlineGroup`，⌘ 双击在新窗口或原生 `.tabbingMode` 标签页打开，拖到访达导出为 Markdown。

```swift
NavigationSplitView {
    List(selection: $selection) {
        Section("收藏") { ForEach(favorites) { PageRow(page: $0) } }
        Section("团队空间") { OutlineGroup(teamPages, children: \.childrenIfAny) { PageRow(page: $0) } }
        Section("私人") { OutlineGroup(privatePages, children: \.childrenIfAny) { PageRow(page: $0) } }
    }.contextMenu(forSelectionType: Page.ID.self) { PageActions(ids: $0) }.dropDestination(for: Page.TransferID.self) { ids, _ in move(ids) }
} detail: { PageView(page: selectedPage) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="页面">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">团队空间</p>
    <ul class="dn-tree" aria-label="团队空间"><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="收起产品"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>产品</span></a></div><ul><li><div class="dn-tree-row"><button class="dn-tree-toggle" type="button" aria-expanded="true" aria-label="收起发布 2.0"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>发布 2.0</span></a></div><ul><li><div class="dn-tree-row" aria-current="page"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>需求文档</span></a></div></li></ul></li><li><div class="dn-tree-row"><span class="dn-tree-toggle" aria-hidden="true"></span><a href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span>需求池</span></a></div></li></ul></li></ul>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title"><span class="dn-ws-path">产品 / 发布 2.0 /</span> 需求文档</span><button class="dn-glass dn-glass-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>需求文档</h1><p>2.0 的目标是让旧版用户无痛迁移：笔记、附件和分享链接都要原样保留。</p><h2>范围</h2><ul><li>导入旧版笔记时保留附件</li><li>分享链接设置有效期</li></ul></article></div>
  </div>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 不画树而一层一页推进：首页列顶层页面，页面内先正文后子页面（「3 个子页面」）；右上角新建，长按出现收藏、移到、复制链接、删除。

```swift
NavigationStack(path: $path) {
    List {
        Section("最近") { ForEach(recent) { PageLink(page: $0) } }
        Section("团队空间") { ForEach(teamPages) { PageLink(page: $0) } }
    }.navigationTitle("山间工作室").navigationDestination(for: Page.self) { PageView(page: $0) }.toolbar { Button("新建", systemImage: "square.and.pencil", action: newPage) }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-edit"/></svg></button></div>
  <h3 class="ex-ios-large">山间工作室</h3>
  <section class="dn-list-section"><p class="dn-list-header">最近编辑</p><ul class="dn-list"><li class="dn-list-row">需求文档<span class="dn-list-value">10 分钟前</span></li><li class="dn-list-row">需求池<span class="dn-list-value">1 小时前</span></li></ul></section>
  <section class="dn-list-section"><p class="dn-list-header">团队空间</p><ul class="dn-list"><li class="dn-list-row">产品<span class="dn-list-value">3 个子页面</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row">周会<span class="dn-list-value">数据库</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
</div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 新工作区 | 树里只有「开始」，首页「新建一页，或者从模板开始」加两个按钮 |
| 无权限 | 不出现在树里；链接打开显示[整页错误](error.md)「没有权限」加「申请访问」 |
| 已删除 | 从树消失；链接打开顶部横幅「这一页在回收站里」加「恢复」 |
| 无效拖放 | 不出墨线，松手回原位（不可拖进自身子页面） |
| 离线 | 侧栏顶部灰字「离线，改动会在联网后同步」，树照常可用 |

## 不要

- 每页配表情符号和彩色封面图，把侧栏变成贴纸墙。
- 首页放「下午好」、每日一句或技巧卡片。
- 树展开十几层，缩进挤得只剩两个字。
- 删除一页不提子页面会一起删，或最近、收藏与树里长得不一致。

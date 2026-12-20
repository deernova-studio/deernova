# 块编辑

文档由块组成：段落、标题、待办、提示、折叠、引用、代码、图片、子页面、嵌入和数据库。这里讲块的插入、挪动、转换与样式；外壳和格式条见[文档编辑页](editor.md)。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 块把手 | 悬停块时左边空白出现「+」（下方插入）与拖动把手（挪动与块菜单） | 是 |
| 插入菜单 | 空行输入 `/` 弹出，分「最近用过」「基础」「媒体」「高级」，输入过滤 | 是 |
| 块菜单 | 点把手打开：转换成、复制、移到、复制块链接、评论、删除 | 是 |
| 空行提示 | 仅在光标所在的空行显示灰字「输入 / 插入」 | 是 |
| 选中块 | Esc 或拖选整块铺 `fill-selected` 底，支持批量挪动、删除、转换 | 是 |

- **把手不推正文、键盘全覆盖。** 把手放左侧空白并对齐首行；Markdown 前缀直转（`#`、`[]`、`>`、`"`、三个反引号），⌘⇧↑↓ 挪动，Tab 缩进；间距由块类型决定，连续回车只出空块。
- **颜色只传达语义。** 选中用 `fill-selected`；提示块仅普通（`surface-sunken`）、注意（`warning-soft`）、危险（`danger-soft`）三档，配 `info` / `warning` / `error` 线性图标，不用表情符号。
- **转换不丢内容、嵌入先静后展。** 转换保留文字与子块（无效目标不进菜单）；粘贴链接先给域名卡片，点「展开预览」再加载。

## 网页

```css
.dn-doc > :has(> .dn-block-handle, > .dn-slash) { position: relative; }
.dn-block-handle { position: absolute; top: 0; right: calc(100% + var(--space-1)); display: flex; align-items: center; height: 1lh; opacity: 0; transition: opacity var(--duration-instant) var(--ease-standard); }
.dn-block-handle > button { display: grid; place-items: center; width: var(--hit-min); height: var(--hit-min); padding: 0; border: 0; border-radius: var(--radius-xs); background: none; color: var(--ink-tertiary); cursor: pointer; }
.dn-block-handle > button:last-child { cursor: grab; }
.dn-block-handle > button:hover { background: var(--fill-hover); color: var(--ink-secondary); }
.dn-block-handle .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-doc > :hover > .dn-block-handle, .dn-doc > .is-hover > .dn-block-handle, .dn-block-handle:focus-within { opacity: 1; }
.dn-doc > .is-selected { border-radius: var(--radius-xs); background: var(--fill-selected); box-shadow: 0 0 0 var(--space-1) var(--fill-selected); }
.dn-doc .is-empty::before { content: attr(data-placeholder); color: var(--ink-tertiary); pointer-events: none; }
.dn-slash { position: absolute; top: calc(100% + var(--space-1)); left: 0; z-index: var(--z-dropdown); width: 280px; max-height: 320px; overflow-y: auto; }
.dn-slash-typed { color: var(--ink); }
.dn-todo { display: flex; align-items: flex-start; gap: var(--space-2); margin: 0 0 var(--space-1); }
.dn-todo.is-done > span:last-child { color: var(--ink-tertiary); }
.dn-callout { display: flex; align-items: flex-start; gap: var(--space-3); margin: 0 0 var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--surface-sunken); }
.dn-callout > .dn-icon { flex: none; width: var(--icon-size-md); height: 1lh; color: var(--ink-secondary); }
.dn-callout > div > :last-child { margin-bottom: 0; }
.dn-callout.is-warning { background: var(--warning-soft); }
.dn-callout.is-warning > .dn-icon { color: var(--warning); }
.dn-callout.is-danger { background: var(--danger-soft); }
.dn-callout.is-danger > .dn-icon { color: var(--danger); }
.dn-toggle { margin: 0 0 var(--space-3); }
.dn-toggle > summary { display: flex; align-items: center; gap: var(--space-1); margin-left: calc(-1 * var(--space-6)); list-style: none; cursor: pointer; }
.dn-toggle > summary::-webkit-details-marker { display: none; }
.dn-toggle > summary > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); margin-right: var(--space-1); color: var(--ink-tertiary); transition: rotate var(--duration-base) var(--ease-standard); }
.dn-toggle:not([open]) > summary > .dn-icon { rotate: -90deg; }
.dn-toggle > :not(summary) { margin-top: var(--space-2); }
.dn-doc blockquote { margin: 0 0 var(--space-3); padding-left: var(--space-4); border-left: var(--stroke-control) solid var(--ink); }
.dn-subpage { display: flex; align-items: center; gap: var(--space-2); margin: 0 0 var(--space-1); color: var(--ink); text-decoration: underline; text-decoration-color: var(--line-control); text-underline-offset: 3px; }
.dn-subpage > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-embed { margin: 0 0 var(--space-3); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); color: var(--ink); text-decoration: none; }
.dn-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-6); margin: 0 0 var(--space-3); }
/* Without a pointer there is no hover, so no handle: a long press selects the block instead. */
@media (hover: none), (max-width: 760px) { .dn-block-handle { display: none; } }
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>发布 2.0</button><div class="dn-toolbar-actions"><span class="dn-save-state">已保存</span><button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div></header>
  <div class="dn-editor"><div class="dn-editor-scroll"><article class="dn-doc">
    <h2>范围</h2>
    <p class="is-hover"><span class="dn-block-handle"><button type="button" aria-label="在下面插入"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><button type="button" aria-label="拖动或打开块菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-grip"/></svg></button></span>这一版只做迁移和分享，不改编辑器本身。</p>
    <label class="dn-todo is-done"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span>导出旧版笔记的格式说明</span></label>
    <label class="dn-todo"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span>导入时保留附件</span></label>
    <p><span class="dn-slash-typed">/待</span><span class="dn-menu dn-slash" role="listbox" aria-label="插入">
      <span class="dn-menu-heading">基础</span><span class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-menu-label">待办</span><span class="dn-menu-shortcut">[]</span></span>
      <span class="dn-menu-heading">高级</span><span class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span class="dn-menu-label">待办数据库</span></span>
    </span></p>
  </article></div></div>
</div></div>
```

各类块组合（提示、选中注意提示、折叠、引用、子页面、嵌入与分栏）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>发布 2.0</button><div class="dn-toolbar-actions"><span class="dn-save-state">已保存</span><button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div></header>
  <div class="dn-editor"><div class="dn-editor-scroll"><article class="dn-doc">
    <div class="dn-callout"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg><div><p>旧版的分享链接在 12月31日前继续有效，之后跳到新版的同一页。</p></div></div>
    <div class="dn-callout is-warning is-selected"><svg class="dn-icon" aria-hidden="true"><use href="#dn-warning"/></svg><div><p>导入超过 2 GB 的附件会被跳过，导入完成后列出跳过了哪些。</p></div></div>
    <details class="dn-toggle" open><summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><strong>为什么不改编辑器</strong></summary><p>两件事一起上线，出了问题分不清是谁的。编辑器的改动放到 2.1。</p></details>
    <blockquote><p>迁移这件事，用户只会在出错的时候注意到它。</p></blockquote>
    <a class="dn-subpage" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg>迁移测试记录</a>
    <a class="dn-embed dn-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-web"/></svg><span class="dn-item-text"><span class="dn-item-title">旧版导出格式说明</span><span class="dn-item-detail">help.example.com</span></span><svg class="dn-icon dn-item-end" aria-hidden="true"><use href="#dn-external"/></svg></a>
    <div class="dn-columns"><div><h2>迁移</h2><p>笔记、附件、标签。</p></div><div><h2>分享</h2><p>链接、权限、有效期。</p></div></div>
  </article></div></div>
</div></div>
```

### 窄屏和手机浏览器

- 无悬停把手：长按选中块并弹操作菜单与拖动排序；键盘「+」打开分组搜索面板；分栏叠成一列。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 把手与 `/` 菜单同网页（菜单栏「插入」同步带快捷键）；块菜单用 `.contextMenu` 配「转换成」子菜单；访达拖入图片或文件直接成块。

```swift
BlockList(blocks: $document.blocks) { block in
    BlockView(block: block).overlay(alignment: .topLeading) { BlockHandle(block: block).offset(x: -48) }.draggable(block.transferID)
        .contextMenu {
            Menu("转换成") { ForEach(block.convertibleKinds) { k in Button(k.title) { convert(block, to: k) } } }
            Button("复制块链接") { copyLink(block) }; Button("删除", role: .destructive) { delete(block) }
        }
}.commands { CommandMenu("插入") { Button("待办") { insert(.todo) }.keyboardShortcut("4", modifiers: [.command, .option]) } }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">需求文档</span></div>
  <div class="ex-mac-pad"><article class="dn-doc"><h1>需求文档</h1><p class="is-selected">这一版只做迁移和分享，不改编辑器本身。</p>
    <div class="dn-menu ex-block-menu" role="menu" aria-label="块">
      <button class="dn-menu-item" type="button" role="menuitem" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg><span class="dn-menu-label">转换成</span><svg class="dn-icon dn-menu-more" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
      <button class="dn-menu-item" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-comment"/></svg><span class="dn-menu-label">评论</span><span class="dn-menu-shortcut">⌘⌥M</span></button>
      <div class="dn-menu-separator" role="separator"></div>
      <button class="dn-menu-item" type="button" role="menuitem"><svg class="dn-icon" aria-hidden="true"><use href="#dn-trash"/></svg><span class="dn-menu-label">删除</span><span class="dn-menu-shortcut">⌫</span></button>
    </div>
  </article></div>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 键盘「+」打开两列可搜索插入面板；长按块选中并弹操作菜单、按住拖动；待办勾选框命中区扩至 `hit-min`。

```swift
EditorView(document: $document)
    .toolbar { ToolbarItemGroup(placement: .keyboard) { Button("插入", systemImage: "plus") { showsInsert = true }; FormatButtons() } }
    .sheet(isPresented: $showsInsert) { InsertPanel(onPick: insert).presentationDetents([.medium]) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>发布 2.0</button></div><article class="dn-doc"><h1>需求文档</h1><p>这一版只做迁移和分享。</p><p class="is-empty" data-placeholder="输入 / 插入"></p></article></div>
  <div class="ex-sheet-panel">
    <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索块" aria-label="搜索块"></label>
    <p class="dn-menu-heading">基础</p>
    <div class="dn-insert-grid"><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg>待办</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg>列表</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg>子页面</button><button type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-info"/></svg>提示</button></div>
  </div>
</div></div>
```

```css
.dn-insert-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-2); }
.dn-insert-grid > button { display: flex; align-items: center; gap: var(--space-2); min-height: var(--hit-min); padding: 0 var(--space-3); border: 0; border-radius: var(--radius-md); background: var(--surface-raised); color: var(--ink); font: var(--type-body); text-align: left; }
.dn-insert-grid .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 插入无匹配 | 菜单「没有叫“甘特”的块」，回车留下「/甘特」作普通文字 |
| 拖动中 | 被拖块变淡，落点画 2px 墨线；拖到右边缘出现竖线，松手分栏 |
| 粘贴 Markdown | 按块解析，轻提示「已粘贴 12 块」加「撤销」 |
| 嵌入失败 | 保留域名和标题，下方灰字「预览加载不出来」，链接照常可点 |
| 上传图片 | 占好尺寸并显示本地预览与细进度；失败写原因加「重试」 |
| 批量删除 | 直接删除，轻提示「已删除 8 块」加「撤销」，不弹确认 |

## 不要

- 给文字和块做一整排彩虹色，或用表情符号当提示图标。
- 把手常驻每块左边，或出现时推动正文。
- 插入菜单平铺几十项不分组、不搜索。
- 多次回车凑间距，或粘贴网页时带入字体与颜色。

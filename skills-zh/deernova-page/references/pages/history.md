# 版本历史

文档过去的快照：谁在什么时候改了什么，可整篇恢复或仅找回删掉的话。从文档「更多 › 版本历史」打开并占满正文区，关闭回到当前草稿。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 「正在看 11月18日 14:02 的版本」、「标出改动」、恢复与关闭 | 是 |
| 正文 | 只读快照；开启「标出改动」时标出相对上一版的增删 | 是 |
| 版本列表 | 右栏按天分组，写时间与修改人，命名版本加粗排前 | 是 |
| 改动摘要 | 每版下方灰字：「改了 3 段，新增 1 张图」 | 是 |

- **合并时段与命名版本。** 连续写作按小时合并（多人协同并列名字）；命名版本永久保留、加粗显示，可用「只看命名的版本」过滤。
- **不单靠颜色标改动、恢复不丢数据。** 新增用 `success-soft` 加下划线，删除用 `danger` 加删除线；恢复复制为最新一版并保留原稿（给「已恢复到 11月18日 14:02」加「撤销」，不弹确认）。
- **只读取回片段。** 可选中「复制」或「复制为新页面」，正文不可直接编辑。

## 网页

```css
.dn-history { display: grid; grid-template-columns: minmax(0, 1fr) 260px; flex: 1; min-height: 0; }
.dn-history > .dn-editor-scroll { background: var(--surface-sunken); }
.dn-history .dn-doc { padding: var(--space-8) var(--space-10); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); background: var(--canvas); }
.dn-history-toggle { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--ink-secondary); font: var(--type-callout); white-space: nowrap; }
.dn-history-toggle > .dn-switch { margin: 0; }
.dn-doc ins { background: var(--success-soft); color: var(--ink); text-decoration: underline; text-decoration-color: var(--success); text-underline-offset: 3px; }
.dn-doc del { color: var(--danger); text-decoration: line-through; }
.dn-versions { display: flex; flex-direction: column; gap: var(--row-gap); min-height: 0; overflow-y: auto; margin: 0; padding: var(--space-3) var(--space-2) var(--space-6); border-left: var(--stroke-line) solid var(--line); list-style: none; }
.dn-versions > .dn-version-day { padding: var(--space-4) var(--row-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-versions > .dn-version-day:first-child { padding-top: 0; }
.dn-version { display: grid; gap: 2px; padding: var(--space-2) var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink); text-decoration: none; }
@media (hover: hover) { .dn-version:hover { background: var(--fill-hover); } }
.dn-version[aria-current="true"] { background: var(--fill-selected); }
.dn-version > b { font: var(--weight-semibold) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); }
.dn-version > span { font: var(--type-callout); font-variant-numeric: tabular-nums; }
.dn-version > small { color: var(--ink-tertiary); font: var(--type-footnote); }
/* Narrow: this is the version's own page; the list is the page before it. */
.dn-history-narrow { display: none; }
@media (max-width: 760px) {
  .dn-history { grid-template-columns: minmax(0, 1fr); }
  .dn-history > .dn-editor-scroll { padding-top: var(--space-6); background: var(--canvas); }
  .dn-history .dn-doc { padding: 0; border: 0; background: none; }
  .dn-history .dn-versions, .dn-history-wide { display: none; }
  .dn-history-narrow { display: inline-flex; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-icon-button dn-history-wide" type="button" aria-label="关闭版本历史"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
    <button class="dn-icon-button dn-history-narrow" type="button" aria-label="返回版本列表"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <h2 class="dn-toolbar-title"><span><span class="dn-history-wide">正在看 </span>11月18日 14:02<span class="dn-history-wide"> 的版本</span></span></h2>
    <div class="dn-toolbar-actions"><label class="dn-history-toggle dn-history-wide"><input class="dn-switch" type="checkbox" role="switch" checked>标出改动</label><button class="dn-icon-button dn-history-narrow" type="button" aria-label="更多：标出改动"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button><button class="dn-button is-primary" type="button"><span class="dn-history-wide">恢复这个版本</span><span class="dn-history-narrow">恢复</span></button></div>
  </header>
  <div class="dn-history">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>发布清单</h1>
      <p>灰度从<del>周二</del><ins>周三</ins>开始，先开 5% 的新用户，观察两天的崩溃率<ins>和同步失败率</ins>。</p>
      <p>回滚只需要关掉开关，旧版数据不会被改写。<del>迁移脚本和客户端一起上线。</del></p>
      <h2>上线前</h2><ul><li>测试环境跑完全量迁移</li><li><del>周一发内部通知</del></li></ul>
    </article></div>
    <ul class="dn-versions" aria-label="版本">
      <li class="dn-version-day">今天</li>
      <li><a class="dn-version" href="#"><span>10:30 到现在</span><small>林一、周舟　改了 2 段</small></a></li>
      <li class="dn-version-day">11月18日</li>
      <li><a class="dn-version" href="#" aria-current="true"><span>14:02</span><small>沈遥　改了 5 处，删了 2 句</small></a></li>
      <li><a class="dn-version" href="#"><b>发布前定稿</b><span>11:20</span><small>林一</small></a></li>
    </ul>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 先显示列表整页，点进快照带返回、「恢复」和「更多」里的「标出改动」（默认开）。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 本地走「文件 › 恢复到 › 浏览所有版本」，云端用近窗口大小的 sheet；左右键切版本，Esc 关闭。

```swift
.sheet(isPresented: $showsHistory) {
    HStack(spacing: 0) { VersionPreview(version: selectedVersion, showsChanges: showsChanges); Divider(); List(versions, selection: $selectedVersion) { VersionRow(version: $0) }.frame(width: 260) }
        .frame(minWidth: 820, minHeight: 560)
        .toolbar { ToolbarItem(placement: .cancellationAction) { Button("完成") { showsHistory = false } }; ToolbarItem { Toggle("标出改动", isOn: $showsChanges) }; ToolbarItem(placement: .confirmationAction) { Button("恢复这个版本", action: restore).keyboardShortcut(.defaultAction) } }
}
```

```html
<div class="ex-mac has-inspector">
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">11月18日 14:02</span><button class="dn-button is-primary is-sm" type="button">恢复这个版本</button></div>
    <div class="ex-mac-pad"><article class="dn-doc"><h1>发布清单</h1><p>灰度从<del>周二</del><ins>周三</ins>开始，先开 5% 的新用户，观察两天的崩溃率<ins>和同步失败率</ins>。</p><h2>上线前</h2><ul><li>测试环境跑完全量迁移</li><li><del>周一发内部通知</del></li></ul></article></div>
  </div>
  <ul class="dn-versions ex-mac-inspector" aria-label="版本">
    <li class="dn-version-day">今天</li><li><a class="dn-version" href="#"><span>10:30 到现在</span><small>林一、周舟</small></a></li>
    <li class="dn-version-day">11月18日</li><li><a class="dn-version" href="#" aria-current="true"><span>14:02</span><small>沈遥</small></a></li>
    <li><a class="dn-version" href="#"><b>发布前定稿</b><span>11:20</span><small>林一</small></a></li>
  </ul>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 按天分组列表推入快照，右上角「恢复」，左滑可命名。

```swift
List { ForEach(versionsByDay) { day in Section(day.title) { ForEach(day.versions) { v in NavigationLink(value: v) { VersionRow(version: v) }.swipeActions { Button("命名") { rename(v) } } } } } }
    .navigationTitle("版本历史").navigationDestination(for: Version.self) { VersionPreview(version: $0).toolbar { Button("恢复") { restore($0) } } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="返回"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button></div>
  <h3 class="ex-ios-large">版本历史</h3>
  <section class="dn-list-section"><p class="dn-list-header">今天</p><ul class="dn-list"><li class="dn-list-row">10:30 到现在<span class="dn-list-value">林一、周舟</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
  <section class="dn-list-section"><p class="dn-list-header">11月18日</p><ul class="dn-list"><li class="dn-list-row">14:02<span class="dn-list-value">沈遥</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li><li class="dn-list-row"><b>发布前定稿</b><span class="dn-list-value">11:20</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul></section>
</div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 新文档 | 列表仅一行「新建」，「恢复」禁用 |
| 改动太多 | 仅在改动段落左边画竖线，点开看逐字对比 |
| 超出保留期 | 免费版留 30 天，末尾灰字「更早的版本需要团队版」，不锁列表 |
| 恢复失败 / 已删子页 | 横幅「网络断开了，没有恢复」加「重试」；已删子页标「（已删除）」，留在回收站 |

## 不要

- 每次按键存一版，或只写时间不写修改人与摘要。
- 只用红绿颜色区分增删，不用下划线和删除线。
- 恢复前弹「当前内容将丢失」确认，或在历史快照里直接编辑。

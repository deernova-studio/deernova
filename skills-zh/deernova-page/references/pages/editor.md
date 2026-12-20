# 文档编辑页

写笔记或文档的页面。用户停留最久，页面上除了正在写的字，其余都要安静退开。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 左边上级文件夹（可返回）；右边保存状态、分享、更多，无格式按钮 | 是 |
| 标题 | 文档第一行即标题，直接在正文上方输入，无独立标题框 | 是 |
| 正文 | 居中且宽不超过 `content-max`；用 `type-body`，长文阅读切 `type-prose` | 是 |
| 格式条 | 选中文字时浮在选区上方：加粗、斜体、链接、标题、列表 | 是 |
| 插入 | 空行输入 `/` 弹出[命令面板](../../../deernova-style/references/components/command.md) | 是 |
| 大纲 | 右栏按标题生成，可收起；少于三个标题不显示 | 否 |

- **没有常驻格式栏。** 格式条只在选区出现，常用格式靠快捷键和 Markdown（`#`、`-`、`**`），块间距由块类型决定。
- **自动保存、打字退开。** 顶栏灰字「已保存」（离线「已存在本机」）；打字时顶栏与侧栏淡到 `ink-tertiary`，字数统计收进「更多」。

## 网页

```css
.dn-editor { display: grid; grid-template-columns: minmax(0, 1fr) auto; flex: 1; min-height: 0; }
.dn-editor-scroll { position: relative; min-width: 0; min-height: 0; overflow-y: auto; scrollbar-gutter: stable both-edges; padding: var(--space-12) var(--page-margin); }
.dn-doc { max-width: var(--content-max); margin-inline: auto; color: var(--ink); font: var(--type-body); }
.dn-doc h1 { margin: 0 0 var(--space-6); font: var(--type-display); letter-spacing: var(--type-display-tracking); }
.dn-doc h2 { margin: var(--space-8) 0 var(--space-3); font: var(--type-headline); }
.dn-doc p { margin: 0 0 var(--space-3); }
.dn-doc > :first-child { margin-top: 0; }
.dn-doc :is(ul, ol) { margin: 0 0 var(--space-3); padding-left: 1.4em; }
.dn-doc ::selection { background: var(--fill-selected); }
.dn-doc mark.is-selected { background: var(--fill-selected); color: inherit; }
.dn-save-state { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-format-bar { position: absolute; display: flex; gap: var(--gap-tight); padding: var(--space-1); border: var(--stroke-line) solid var(--line); border-radius: var(--menu-radius); background: var(--surface-raised); box-shadow: var(--shadow-float); }
.dn-outline { display: grid; align-content: start; gap: 0; width: 200px; padding: var(--space-12) var(--space-4); font: var(--type-footnote); }
.dn-outline a { display: flex; align-items: center; min-height: var(--hit-min); color: var(--ink-tertiary); text-decoration: none; }
.dn-outline a.is-sub { padding-left: var(--space-3); }
.dn-outline a[aria-current="true"] { color: var(--ink); }
/* The selection wraps the bar, so the bar sits centred above the selected text. */
.dn-selection { position: relative; }
.dn-selection > .dn-format-bar { bottom: calc(100% + var(--space-2)); left: 50%; translate: -50% 0; z-index: 1; }
@media (max-width: 960px) { .dn-editor { grid-template-columns: minmax(0, 1fr); } .dn-outline { display: none; } }
/* On a phone the bar is one row pinned to the bottom (above the keyboard), scrolling sideways. */
@media (max-width: 760px) {
  .dn-selection > .dn-format-bar { position: fixed; inset: auto 0 0; translate: none; overflow-x: auto; padding: var(--space-1) var(--page-margin) calc(var(--space-1) + env(safe-area-inset-bottom)); border-width: var(--stroke-line) 0 0; border-radius: 0; box-shadow: none; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>工作</button>
    <div class="dn-toolbar-actions"><span class="dn-save-state">已保存</span><button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </header>
  <div class="dn-editor">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>首页改版：第二轮反馈</h1>
      <p>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。下一版把它移到侧边栏底部，<span class="dn-selection"><span class="dn-format-bar" role="toolbar" aria-label="格式"><button class="dn-icon-button" type="button" aria-label="加粗" aria-pressed="true"><b>B</b></button><button class="dn-icon-button" type="button" aria-label="斜体"><i>I</i></button><button class="dn-icon-button" type="button" aria-label="链接"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg></button><button class="dn-icon-button" type="button" aria-label="转成列表"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button></span><mark class="is-selected">和「回收站」放在一起</mark></span>。</p>
      <h2>这一轮看到的</h2><ul><li>五位没找到「归档」，都先去了「更多」菜单。</li><li>三位把「最近」当成了「收藏」。</li></ul>
      <h2>下一步</h2><ul><li>周三前出交互稿</li><li>下周一第三轮</li></ul>
    </article></div>
    <nav class="dn-outline" aria-label="大纲"><a href="#" aria-current="true">首页改版：第二轮反馈</a><a class="is-sub" href="#">这一轮看到的</a><a class="is-sub" href="#">下一步</a></nav>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 大纲收进「更多」；触屏格式条吸在键盘上方横向滑动，编辑时侧栏隐藏。

## Mac 应用

SwiftUI 原生外壳，区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 格式放菜单栏「格式」与快捷键，工具栏仅分享和更多；支持 ⌃⌘F 专注全屏、`.inspector` 大纲与系统版本历史（「文件 › 恢复到」）。

```swift
DocumentGroup(newDocument: NoteDocument()) { file in
    EditorView(document: file.$document).toolbar { ShareLink(item: file.fileURL!) }
}.commands { TextFormattingCommands() }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">首页改版：第二轮反馈</span><button class="dn-glass dn-glass-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
  <div class="ex-mac-pad"><article class="dn-doc"><h1>首页改版：第二轮反馈</h1><p>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。</p><h2>下一步</h2><ul><li>周三前出交互稿</li><li>下周一第三轮</li></ul></article></div>
</div>
```

## iPhone 应用

SwiftUI 原生外壳；iPad 按 Mac 结构加触控尺寸。

- 格式条放在 `.toolbar(placement: .keyboard)` 横向滑动，插入菜单从键盘上方升起，打字可收起导航栏。

```swift
EditorView(document: $document).navigationBarTitleDisplayMode(.inline)
    .toolbar { ToolbarItemGroup(placement: .keyboard) { FormatButtons() } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>工作</button><button class="dn-icon-button" type="button" aria-label="分享"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
  <article class="dn-doc"><h1>首页改版：第二轮反馈</h1><p>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。</p><h2>下一步</h2><ul><li>周三前出交互稿</li></ul></article>
</div><div class="ex-keyboard-bar" role="toolbar" aria-label="格式"><button class="dn-icon-button" type="button" aria-label="加粗"><b>B</b></button><button class="dn-icon-button" type="button" aria-label="斜体"><i>I</i></button><button class="dn-icon-button" type="button" aria-label="列表"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button><button class="dn-icon-button" type="button" aria-label="链接"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg></button><button class="dn-icon-button" type="button" aria-label="插入"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div><div class="ex-keyboard" aria-hidden="true"></div></div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 新建空文档 | 光标在标题（灰字「标题」），正文首行灰字「输入 / 插入内容」，输入即消失 |
| 正在保存 | 「正在保存」不转圈；超两秒未存上换「没有保存，正在重试」 |
| 多人编辑 | 对方光标与名字出现在正文里，顶栏右侧显示在线头像 |
| 版本冲突 | 顶部[横幅](../../../deernova-style/references/components/banner.md)「另一台设备上有新的改动」加「对比」和「用这一版」 |
| 只读 | 隐藏格式条与插入菜单；顶栏写「只读」加「复制一份来编辑」 |

## 不要

- 顶部常驻 Word 式整排格式按钮，或每次自动保存弹提示。
- 标题单独做输入框、正文拉满宽屏或用衬线小字。
- 把字数、阅读时长常驻正文上方，或打字时让侧栏、顶栏持续高亮。

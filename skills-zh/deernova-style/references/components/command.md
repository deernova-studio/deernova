# 命令面板

按 ⌘K（Windows 为 Ctrl-K）在屏幕上方弹出搜索框，查找并执行命令、页面、会话或文件。它作用于整个应用，不同于输入区里针对当前消息的 [`/` 命令](mention.md)。

**需要提供**：可搜内容（命令、页面、会话、文件、设置）、每项名称/图标/快捷键、最近项，以及无结果时的兜底操作（「用 AI 回答」）。

## 尺寸

<!-- tokens:command -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `command-input-height` | 48 | 52 | 52 | 命令面板搜索框的高度。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `command-width` | `560px` | 命令面板的宽度。 |
<!-- /tokens -->

- **面板**：宽 `command-width`（窄屏两边留 `sheet-margin`），距顶部 `15vh`；`surface-raised` 底、`line` 描边、`sheet-radius`、`shadow-float`；背后用一半浓度的 `scrim` 遮罩，页面仍隐约可见。
- **搜索框**：高 `command-input-height`，置顶无外框，底部 1px `line`；左搜索图标，右 `caption` 的「Esc」提示；`type-body` 字。
- **结果列表**：项规格同[菜单](menu.md)（`menu-item-height`、`menu-radius` 减内边距圆角，同款分组标题）；最多显 8 项，超出滚动。
- **行结构**：类型图标（`icon-size-md`、`ink-secondary`）、名称（匹配字 `weight-semibold`）、右侧路径/说明、最右快捷键（`caption`、`ink-tertiary`，键帽不加空格）。

## 行为

- **开合**：⌘K 任意位置触发（含输入框内）；再按 ⌘K 或 Esc 关闭并归还焦点。每次打开自动聚焦且清空上次输入。
- **无输入**：显示「最近」和「常用」两组，每组最多 5 项。
- **搜索**：边打边滤，按匹配度排序分组，支持拼音首字母（「zbcg」→「周报草稿」）；远程搜索时底部显示「正在搜索」。
- **键盘**：↑↓ 循环移动，Enter 执行，⌘-Enter 新标签或侧面板打开；可选 `>` 只搜命令、`#` 只搜会话。
- **执行**：执行即关闭；需参数的命令（「移到…」）进入二级范围，框左出现可删标签，Backspace 退回上一级。
- **无结果**：显示「没有找到“关键词”」及 1–2 个操作（「用 AI 回答“关键词”」「在全部笔记里搜索」）。

## Web

用 `<dialog>` 的 `showModal()` 托管焦点和 Esc；输入框设 `role="combobox"`，列表 `role="listbox"`，用 `aria-activedescendant` 指向高亮项，焦点不离输入框。动效同[弹窗](sheet.md)但更快：进入 `duration-base`、退出 `duration-instant`。

```css
.dn-command {
  box-sizing: border-box;
  width: min(100% - 2 * var(--sheet-margin), var(--command-width));
  max-width: none;
  padding: 0;
  overflow: hidden;
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--sheet-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
}
dialog.dn-command { margin: 15vh auto auto; }
.dn-command::backdrop { background: color-mix(in srgb, var(--scrim) 50%, transparent); }
.dn-command-search { display: flex; align-items: center; gap: var(--space-2); height: var(--command-input-height); padding: 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); }
.dn-command-search > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-command-search > input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--ink); font: var(--type-body); }
.dn-command-search > input::placeholder { color: var(--ink-tertiary); }
.dn-command-scope { display: inline-flex; align-items: center; height: var(--mention-height); padding: 0 var(--mention-padding-x); border-radius: var(--mention-radius); background: var(--fill-selected); color: var(--ink); font: var(--type-callout); white-space: nowrap; }
.dn-kbd { flex: none; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); letter-spacing: 0.04em; }
.dn-command-list { max-height: calc(var(--menu-item-height) * 8 + var(--menu-padding) * 2 + var(--space-6) * 2); overflow-y: auto; overscroll-behavior: contain; padding: var(--menu-padding); }
.dn-command-list .dn-suggest-item .dn-kbd { margin-inline-start: var(--space-3); }
.dn-command-empty { padding: var(--space-4) var(--menu-item-padding-x) var(--space-2); color: var(--ink-secondary); font: var(--type-callout); }
```

```html
<div class="dn-command" role="dialog" aria-label="命令面板">
  <div class="dn-command-search">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
    <input role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant="cmd-1" aria-label="搜索命令、会话和文件" value="周报" placeholder="搜索命令、会话和文件">
    <span class="dn-kbd">Esc</span>
  </div>
  <div class="dn-command-list" role="listbox" id="cmd-list">
    <div class="dn-suggest-heading">会话</div>
    <div class="dn-suggest-item" role="option" id="cmd-1" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chat"/></svg><span class="dn-suggest-name"><mark>周报</mark>整理成三条要点</span><span class="dn-suggest-detail">昨天</span></div>
    <div class="dn-suggest-heading">文件</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>周报</mark>草稿.md</span><span class="dn-suggest-detail">docs/weekly</span></div>
    <div class="dn-suggest-heading">命令</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span class="dn-suggest-name">新建<mark>周报</mark></span><span class="dn-suggest-detail">从模板创建</span><span class="dn-kbd">⌘N</span></div>
  </div>
</div>
```

示例内联展示；真实页面用 `<dialog class="dn-command">` 配 `showModal()`。

## SwiftUI

Mac 用 `.sheet` 或无标题栏 `Window` 承载 `TextField` + `List(selection:)`，用 `.keyboardShortcut("k")` 打开、`.onKeyPress(.escape)` 关闭；同时将常用命令放进 `CommandMenu`，让系统「帮助 › 搜索」也能搜到。iOS 用 `.searchable` 加搜索建议，不做浮动面板。

## 不要

- 只放命令，找不到会话和文件。
- 打开不自动聚焦搜索框，或关闭后焦点丢失。
- 保留上次输入，或无结果时留白。
- 遮罩太暗，或面板居中挡住正在看的内容。

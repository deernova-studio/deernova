# 提及与命令

在 [Composer](composer.md) 输入触发符从光标处弹出建议浮层，选中后变为不可拆分的标签。`@` 提文件、网页、人或子 agent，`/` 执行命令，`#` 引用笔记或会话，共用同一套浮层和标签。

**需要提供**：触发符数据源（名称、类型图标、说明、路径/快捷键）、选中标签数据及无结果文案。

## 尺寸

<!-- tokens:mention -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `mention-height` | 20 | 24 | 22 | 文字里提及标签的高度，放进正文的一行里不撑高行距。 |
| `mention-padding-x` | 4 | 6 | 6 | 提及标签左右内边距。 |
| `mention-radius` | 4 | 6 | 6 | 提及标签圆角。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `suggest-width` | `360px` | @、/、# 建议浮层的宽度；窄屏时和 Composer 同宽。 |
<!-- /tokens -->

- **浮层**：外观同[菜单](menu.md)（`surface-raised` 底、`line` 描边、`menu-radius`、`shadow-float`、`menu-padding`，项高 `menu-item-height`）；宽 `suggest-width`，窄屏同 Composer。
- **标签**：高 `mention-height`、左右 `mention-padding-x`、圆角 `mention-radius`；`link-soft` 底、`link` 字（`/` 命令用 `fill-selected` 底、`ink` 字），前配 `icon-size-sm` 图标，与正文基线对齐。

## 触发

| 触发符 | 用途 | 浮层每项 |
| --- | --- | --- |
| `@` | 文件、文件夹、网页、人、子 agent | 图标、名称、右侧灰色路径/说明 |
| `/` | 命令：总结、翻译、审查、清空上下文 | 等宽命令名、说明、右侧快捷键 |
| `#` | 笔记、文档、历史会话 | 图标、标题、右侧更新时间 |

- 仅行首或空格后触发（邮箱 `@`、网址 `/` 不触发）；`/` 仅整段开头有效。
- 输入法选词时不触发。
- 单触发符产品可配「添加上下文」按钮，打开同一浮层。

## 浮层

- **位置**：从光标行向上弹出（间距 `menu-offset`，左对齐触发符），上方放不下才向下。
- **焦点留框内**：打字实时筛选；↑↓ 循环高亮（`fill-hover`），Enter/Tab 选中，Esc 只关浮层保留已输入文字且不停止生成（顺序见 [Composer](composer.md#键盘和输入法)）；删过触发符也关闭。
- **筛选与状态**：匹配字 `weight-semibold`；用菜单分组标题分组；最多显 8 项，超出滚动。远程搜索第一项显示「正在搜索」+ `spinner`；无结果保留浮层并显「没有匹配的文件」（`ink-tertiary`）。

## 标签

- 选中后替换触发符及输入并补一空格，光标停在空格后。
- 光标不可进入标签；紧贴其后按一次退格选中整块，再按删除。
- 悬停用 [tooltip](tooltip.md) 看完整信息；目标不存在时变删除线 + `ink-tertiary`，发送前提示。
- `/` 命令锁在段首、等宽字，每段最多一个。
- 发送后消息内保持同外观（点文件标签开预览），引用目标计入上下文用量。

## Web

用 `contenteditable` 或富文本编辑器实现原子标签，提交时序列化为结构化数据。焦点保留在 `role="combobox"` 输入框，用 `aria-activedescendant` 指向 `role="listbox"` 里高亮的 `role="option"`。

```css
.dn-suggest {
  box-sizing: border-box;
  width: min(var(--suggest-width), 100%);
  max-height: calc(var(--menu-item-height) * 8 + var(--menu-padding) * 2);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--menu-padding);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--menu-radius);
  background: var(--surface-raised);
  color: var(--ink);
  box-shadow: var(--shadow-float);
}
.dn-suggest-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--menu-item-height);
  padding: 0 var(--menu-item-padding-x);
  border-radius: calc(var(--menu-radius) - var(--menu-padding));
  font: var(--weight-regular) var(--menu-font-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
}
.dn-suggest-item[aria-selected="true"] { background: var(--fill-hover); }
.dn-suggest-item > .dn-icon { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); color: var(--ink-secondary); }
.dn-suggest-name { flex: none; max-width: 60%; overflow: hidden; text-overflow: ellipsis; }
.dn-suggest-name mark { background: none; color: inherit; font-weight: var(--weight-semibold); }
.dn-suggest-name.is-command { font-family: var(--font-mono); font-size: calc(var(--menu-font-size) - 1px); }
.dn-suggest-detail { flex: 1; min-width: 0; overflow: hidden; color: var(--ink-tertiary); text-overflow: ellipsis; }
.dn-suggest-meta { flex: none; margin-inline-start: auto; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; }
.dn-suggest-heading { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: var(--space-2) var(--menu-item-padding-x) var(--space-1); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-suggest-empty { padding: 0 var(--menu-item-padding-x); color: var(--ink-tertiary); font: var(--weight-regular) var(--menu-font-size)/var(--menu-item-height) var(--font-sans); }
.dn-mention {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: var(--mention-height);
  padding: 0 var(--mention-padding-x);
  border-radius: var(--mention-radius);
  background: var(--link-soft);
  color: var(--link);
  font: inherit;
  line-height: 1;
  white-space: nowrap;
  vertical-align: baseline;
  user-select: all;
  max-width: 100%;
  overflow: hidden; /* 名字很长的文件，标签不超出输入框 */
}
.dn-mention > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dn-mention > .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); color: inherit; }
.dn-mention.is-command { background: var(--fill-selected); color: var(--ink); font-family: var(--font-mono); font-size: 0.92em; }
.dn-mention.is-missing { color: var(--ink-tertiary); text-decoration: line-through; }
.dn-compose-text { flex: 1; min-width: 0; overflow-wrap: anywhere; padding: calc((var(--button-height-md) - var(--type-body-line)) / 2) var(--space-1); color: var(--ink); font: var(--type-body); outline: none; }
```

```html
<div class="dn-composer-stack">
  <div class="dn-suggest" role="listbox" id="suggest" aria-label="文件">
    <div class="dn-suggest-heading">最近用过</div>
    <div class="dn-suggest-item" role="option" aria-selected="true" id="s1"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>周</mark>报草稿.md</span><span class="dn-suggest-meta">docs/weekly</span></div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-suggest-name"><mark>周</mark>会记录.md</span><span class="dn-suggest-meta">notes</span></div>
    <div class="dn-suggest-heading">当前项目</div>
    <div class="dn-suggest-item" role="option" aria-selected="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-suggest-name"><mark>周</mark>报模板</span><span class="dn-suggest-meta">templates</span></div>
  </div>
  <div class="dn-composer">
    <button class="dn-icon-button" type="button" aria-label="添加" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
    <div class="dn-compose-text" role="combobox" aria-expanded="true" aria-controls="suggest" aria-activedescendant="s1" aria-label="消息"><span class="dn-mention is-command">/总结</span> 把 <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span>需求文档.md</span></span> 和 @周</div>
    <button class="dn-send" type="button" aria-label="发送"><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
  </div>
</div>
```

示例静态画在 Composer 上方；真实页面跟随光标定位。

## SwiftUI

`TextField` 不支持行内标签，可用 `TextEditor` + `AttributedString` 给标签加底色，或把选中引用放到 Composer 附件行、正文只留名称。浮层用 `.popover` 或悬于 Composer 上方，列表用 `List(selection:)`。

## 不要

- 邮箱、网址或输入法选词时弹浮层。
- 插入纯文本「@文件名」逐字删，或允许光标进标签内。
- 浮层盖住输入框，或抢走输入焦点。
- 无结果时静默关闭浮层。
- 用彩色区分标签类型（类型靠图标）。

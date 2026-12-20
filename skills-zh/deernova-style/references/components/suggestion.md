# 建议与新对话

AI 给出的下一步：新对话首页的**起始建议**，以及回答之后的**追问建议**。

**需要提供**：问候语、3–4 条起始建议（图标 + 一句话）、每条回答后最多 3 条追问建议、点击行为（填入或直接发送）。

## 尺寸

<!-- tokens:suggestion -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |

| Token | 值 | 用途 |
| --- | --- | --- |
| `suggestion-max-width` | `260px` | 起始建议按钮的最大宽度。 |
<!-- /tokens -->

## 新对话首页

- 在可用区域视觉居中（上下留白约 2 : 3，见[布局与对齐](../foundations/layout.md)），宽度不超过 `content-max`。
- 自上而下：问候语（`type-display`，一句话，不放宣传语和插画）、[Composer](composer.md)（双行布局，最少 2 行）、起始建议。
- 问候语与 Composer 间 `space-6`，Composer 与建议间 `space-4`。
- 最近会话放侧边栏，首页只保留「开始」。
- 开始输入后淡出起始建议，清空后再出现。

## 起始建议

- 居中排成一行，放不下换行；最多 4 条，可配「换一批」文字按钮。
- 按钮：高 `button-height-md`，`stroke-line` `line` 描边、`button-radius`、透明底；`icon-size-sm` 图标加 `callout`、`ink-secondary` 字，最宽 `suggestion-max-width`（超出截断）；悬停 `fill-hover`、`ink`。
- 动词开头、≤16 字（「总结一份文件」「起草一封邮件」「解释这段代码」），按近期操作调整。
- **点击后**：提示词填入输入框且光标停在末尾；仅完全确定的动作（「总结当前页面」）直接发送。

## 追问建议

- 放在回答操作行下方，竖排，最多 3 条；每条 `icon-size-sm` 右箭头加 `callout`、`ink-secondary`，高 `button-height-md`，悬停 `fill-hover`、`ink`。
- 仅跟在最后一条回答后，开始输入或发新消息后消失。
- 内容紧扣本次回答（「再精简到 100 字」「把第二点展开」「做成表格」），不用「告诉我更多」。
- 点击直接发送。

## Web

起始建议用带 `aria-label="建议"` 的 `<button>` 组；追问建议用列表。

```css
.dn-home { display: grid; grid-template-rows: 2fr auto 3fr; min-height: 100%; }
.dn-home-main { display: grid; grid-row: 2; justify-items: center; gap: var(--space-4); width: min(100%, var(--content-max)); margin-inline: auto; }
.dn-home-title { margin: 0 0 calc(var(--space-6) - var(--space-4)); color: var(--ink); font: var(--type-display); text-align: center; overflow-wrap: anywhere; }
.dn-home-main > .dn-composer { width: 100%; }
.dn-suggestions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-2); }
.dn-suggestion {
  display: inline-flex;
  align-items: center;
  gap: var(--gap-inline);
  max-width: var(--suggestion-max-width);
  height: var(--button-height-md);
  padding: 0 var(--space-3);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.dn-suggestion > span { overflow: hidden; text-overflow: ellipsis; }
.dn-suggestion .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); }
@media (hover: hover) { .dn-suggestion:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-suggestion:active { background: var(--fill-selected); color: var(--ink); }
.dn-followups { display: grid; justify-items: start; gap: 2px; margin: var(--space-3) 0 0 calc(var(--space-2) * -1); padding: 0; list-style: none; }
.dn-followup { display: inline-flex; align-items: flex-start; gap: var(--gap-inline); min-height: var(--button-height-md); padding: calc((var(--button-height-md) - var(--type-callout-line)) / 2) var(--space-2); text-align: start; overflow-wrap: anywhere; border: 0; border-radius: var(--button-radius); background: transparent; color: var(--ink-secondary); font: var(--type-callout); cursor: pointer; }
.dn-followup .dn-icon { flex: none; width: var(--icon-size-sm); height: var(--icon-size-sm); margin-top: calc((var(--type-callout-line) - var(--icon-size-sm)) / 2); color: var(--ink-tertiary); }
@media (hover: hover) { .dn-followup:hover { background: var(--fill-hover); color: var(--ink); } }
.dn-followup:active { background: var(--fill-selected); color: var(--ink); }
```

```html
<div class="dn-home-main">
  <h2 class="dn-home-title">下午好，林一</h2>
  <div class="dn-composer is-stacked">
    <textarea rows="2" aria-label="消息" placeholder="描述你要做的事，可以拖入文件"></textarea>
    <div class="dn-composer-toolbar">
      <button class="dn-icon-button" type="button" aria-label="添加" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      <div class="dn-composer-end"><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
    </div>
  </div>
  <div class="dn-suggestions" role="group" aria-label="建议">
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>总结一份文件</span></button>
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span>起草一封邮件</span></button>
    <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-code"/></svg><span>解释这段代码</span></button>
  </div>
</div>
```

回答后的追问建议：

```html
<div class="dn-message-assistant">
  <p>年付转化率从 3.1% 升到 4.4%，主要来自首月优惠的调整。</p>
  <ul class="dn-followups" aria-label="追问建议">
    <li><button class="dn-followup" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-right"/></svg>和上个季度对比一下</button></li>
    <li><button class="dn-followup" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-arrow-right"/></svg>做成一张表格</button></li>
  </ul>
</div>
```

## SwiftUI

首页：`VStack` 放问候语（`.deernovaDisplay`）、Composer、`FlowLayout` 或 `ViewThatFits` 排列建议按钮（触屏用 `.buttonStyle(.bordered)`、`.buttonBorderShape(.capsule)`）。追问建议用 `Button` 配 `Label(title, systemImage: "arrow.right")`，`.buttonStyle(.plain)`、`.foregroundStyle(.inkSecondary)`。

## 不要

- 首页堆满功能介绍、大插画、会话列表或营销口号。
- 起始建议超过 4 条、每次一成不变，或点击后直接发送不给修改机会。
- 追问建议写「告诉我更多」这类空话，或留在历史回答下方。
- 给建议按钮加彩色底或渐变。

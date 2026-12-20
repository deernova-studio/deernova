# 任务清单

AI 或批量任务的计划与进度卡片：无底色描边卡片，在对话里原地更新，不重复发送。

**需要提供**：动词开头的任务列表，每项状态（待办 / 进行中 / 完成 / 失败）。

## 尺寸

<!-- tokens:task-list -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `task-row-height` | 28 | 44 | 32 | 任务清单每一行的高度。 |
| `task-glyph-size` | 16 | 20 | 18 | 左侧状态圈的直径。 |
<!-- /tokens -->

- 卡片：无底色，1px `line` 描边、`card-radius`，内边距上下 `space-3`、左右 `card-padding-x`。
- 行高 `task-row-height`，文字 `type-body`、`ink`，间距 `space-2`；折行时状态圈对齐第一行。
- 状态圈占 `task-glyph-size` 方格，圆径 17.5/24、线宽 1.75/24（与图标库一致）：
  - 待办：`ink-tertiary` 虚线圆圈。
  - 进行中：朱砂 `brand` 色 `spinner` 动效，同时仅一项进行中（曲线动效只放对话末尾状态行）。
  - 完成：`success` 对勾圆圈，文字变 `ink-secondary`，不加删除线。
  - 失败：`danger` 叉号圆圈，后跟一句原因。
- 超过 8 项时，只展开进行中前后几项，其余折叠为「还有 5 项」。

## Web

用 `role="list"`，进行中项加 `aria-current="step"`。

```css
.dn-task-list {
  display: grid;
  margin: 0;
  padding: var(--space-3) var(--card-padding-x);
  border: var(--stroke-line) solid var(--line);
  border-radius: var(--card-radius);
  list-style: none;
}
/* 一项长到两行时，状态圈和第一行对齐；一行时行高仍是 task-row-height */
.dn-task { display: flex; align-items: flex-start; gap: var(--space-2); padding-block: calc((var(--task-row-height) - var(--type-body-line)) / 2); color: var(--ink); font: var(--type-body); overflow-wrap: anywhere; }
.dn-task-glyph, .dn-task > dn-loader { flex: none; width: var(--task-glyph-size); height: var(--task-glyph-size); margin-top: calc((var(--type-body-line) - var(--task-glyph-size)) / 2); }
span.dn-task-glyph { display: grid; place-items: center; }
span.dn-task-glyph::before { content: ""; box-sizing: border-box; width: calc(var(--task-glyph-size) * 17.5 / 24); height: calc(var(--task-glyph-size) * 17.5 / 24); border: calc(var(--task-glyph-size) * 1.75 / 24) var(--line-style-dropzone) var(--ink-tertiary); border-radius: var(--radius-full); }
.dn-task > dn-loader { --loader-size: var(--task-glyph-size); color: var(--brand); }
.dn-task.is-done { color: var(--ink-secondary); }
.dn-task.is-done .dn-task-glyph { color: var(--success); }
.dn-task.is-done .dn-task-glyph, .dn-task.is-failed .dn-task-glyph { fill: none; stroke: currentColor; stroke-width: var(--icon-stroke); stroke-linecap: var(--line-cap); stroke-linejoin: var(--line-join); }
.dn-task.is-failed .dn-task-glyph { color: var(--danger); }
.dn-task-note { margin-inline-start: auto; padding-inline-start: var(--space-2); color: var(--ink-tertiary); font: var(--type-callout); }
```

```html
<ul class="dn-task-list" aria-label="任务">
  <li class="dn-task is-done"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-success"/></svg>读取现有规范和设计变量</li>
  <li class="dn-task" aria-current="step"><dn-loader name="spinner"></dn-loader>按场景改写设计变量</li>
  <li class="dn-task"><span class="dn-task-glyph" aria-hidden="true"></span>更新组件说明和参考写法</li>
  <li class="dn-task is-failed"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-error"/></svg>编译 Tailwind 主题<span class="dn-task-note">无法访问 npm</span></li>
</ul>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: 0) {
    ForEach(tasks) { task in
        HStack(spacing: Deernova.space2) {
            TaskGlyph(task.status)            // 虚线圈 / ProgressView / checkmark.circle / xmark.circle
                .frame(width: Deernova.taskGlyphSize, height: Deernova.taskGlyphSize)
            Text(task.title)
                .foregroundStyle(task.status == .done ? .inkSecondary : .ink)
        }
        .font(.deernovaBody)
        .frame(minHeight: Deernova.taskRowHeight, alignment: .leading)
    }
}
.padding(.vertical, Deernova.space3)
.padding(.horizontal, Deernova.cardPaddingX)
.frame(maxWidth: .infinity, alignment: .leading)
.overlay(RoundedRectangle(cornerRadius: Deernova.cardRadius).strokeBorder(.line, lineWidth: Deernova.strokeLine))
```

## 不要

- 每次进度变化都发新清单，不原地更新。
- 用彩色区分待办与完成，或给已完成任务加删除线。
- 同时显示多个“进行中”。

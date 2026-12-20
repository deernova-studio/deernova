# 思考、工具调用与执行步骤

AI 在对话里的思考与工具过程，平时各折叠成一行灰字，让黑色正文保持主角（见[AI 交互](../foundations/ai.md)）。工具调用分两层：默认一行灰色**摘要**（「已运行 2 个命令，已读取 1 个文件」），展开见逐条**执行步骤**与**工具详情**；正在做显示**运行中**状态。也用于导入导出、批量任务。

**需要提供**：摘要（动词 + 数量）、每步状态（进行中 / 成功 / 失败）、2–4 字动作名、对象摘要、耗时、可选详情与缩略图、运行中动作与耗时。

## 尺寸

步骤行高 `button-height-md`；摘要与运行行高同 `type-body`（透明命中区补到 `hit-min`），图标 `icon-size-md`。

<!-- tokens:step-row -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `tool-key-width` | 88 | 96 | 96 | 工具详情预览里参数名一栏的宽度，超长时截断。 |

| Token | 值 | 用途 |
| --- | --- | --- |
| `tool-detail-max-height` | `320px` | 工具详情（预览或 JSON）的最大高度，超出时在块内滚动。 |
<!-- /tokens -->

- **摘要行**：`type-body` `ink-secondary`，前有 `icon-size-md` 图标（`thinking` 或 `tool`），尾随向下旋转的小箭头，悬停变 `ink`，无底无框，保持轮内 `space-4` 间距。
- **执行步骤**：缩进并带左侧 1px `line`，高 `button-height-md`、`radius-sm`、悬停 `fill-hover`。状态：`spinner`（`ink`）、`success`、`danger`（摘要写清原因）。动作名 `callout` 半粗 `ink`，对象 `caption` 等宽截断，耗时 `caption` `ink-tertiary` 等宽数字。
- **步骤详情**：与文字对齐缩进，`surface-sunken` 底、`radius-sm`，默认可读**预览**，可切 **JSON**，见[工具详情](#工具详情)。
- **运行与其他状态**：末尾行放朱砂 `brand` 加载动效（`thinking` / `working`，见[加载状态](skeleton.md)）+ 动作 + 耗时（`type-body` `ink-secondary`）。等确认时换 `waiting` 图标与「等待你确认」（见[确认与审批](approval.md)）。被拒绝、跳过、停止的步骤保留在原处。

## 步骤行怎么写

写给人看，不露出原始工具名和参数 JSON：

- **动作名**：译成 2–4 字动词（读取、修改、搜索、运行、委派、查询）；未知 MCP 工具用 `title` 或拆词（`delegate_task` →「delegate task」）。
- **对象摘要**：只放最核心的单个参数（路径、搜索词、命令、接收方与首句）；原名（`herd/delegate_task`）移入详情左上角。

## 工具详情

右上角放「预览 / JSON」切换与复制按钮。

### 预览（默认）

- **两列布局**：上参数、中 1px `line`、下结果。左列 `tool-key-width`（`caption` `ink-tertiary` 截断），右列 `callout` `ink`。
- **显示规则**：
  - 普通文字超过两行折叠，配「显示全部（312 字）」。
  - ID、路径、命令用等宽 `caption` `ink-secondary`；长 ID 截成 `afa13cc4…442a`。
  - 嵌套对象和数组写「3 项」；布尔值写成人话；空值省略。
  - 去掉 MCP 外层包装（`content: [{ type: "text", text: … }]`），并解析内嵌的 JSON 字符串。
- **常见工具**：委派（接收方、任务 → 回复、状态）、命令（命令 → **末尾** 20 行与非 0 退出码）、读文件（路径行号 → 前 8 行[代码块](code-block.md)）、改文件（路径 → 最多 20 行 `.dn-diff`）、搜索（词 → 最多 5 条 +「还有 12 条」）。
- **失败与高度**：结果首项写 `danger`「错误」及首句报错；整体最高 `tool-detail-max-height` 内部滚动。

### JSON

- 分「输入」「输出」两段，2 空格缩进（解析内嵌 JSON、展开 MCP 包装），等宽 `caption` 行高 1.6。
- 只用灰度：键 `ink-secondary`，值 `ink`，符号 `ink-tertiary`；长串超 200 字截断并支持展开，任意位置折行。
- 复制原始未截断数据并提示「已复制」1.5 秒；视图选择按用户记住。

## 思考

进行中显示 `thinking` 动效 +「正在思考」+ 耗时；结束后静止并折叠为「已思考 12 秒」（不足 1 秒不显示）。展开为带左侧 1px `line` 的 `callout` `ink-secondary` 段落/列表（无大标题和表格）。思考与工具按时间顺序各自成行。

## Web

用 `<details>` 与 `<summary>` 配 `duration-base` `::details-content` 高度过渡，见[动效](../foundations/motion.md)。

```css
.dn-activity { min-width: 0; interpolate-size: allow-keywords; }
.dn-activity::details-content { block-size: 0; overflow: clip; transition: block-size var(--duration-base) var(--ease-standard), content-visibility var(--duration-base) allow-discrete; }
.dn-activity[open]::details-content { block-size: auto; }
@media (prefers-reduced-motion: reduce) { .dn-activity::details-content { transition: none; } }
.dn-activity > summary {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  position: relative;
  color: var(--ink-secondary);
  font: var(--type-body);
  list-style: none;
  cursor: pointer;
}
/* The row is one line of body text tall; a transparent hit area keeps it easy to tap. */
.dn-activity > summary::before { content: ""; position: absolute; inset: 50% 0 auto; height: max(100%, var(--hit-min)); transform: translateY(-50%); }
.dn-activity > summary { overflow-wrap: anywhere; }
.dn-activity > summary > .dn-icon { flex: none; }
.dn-activity > summary::-webkit-details-marker { display: none; }
@media (hover: hover) { .dn-activity > summary:hover { color: var(--ink); } }
.dn-activity > summary > .dn-icon:last-child { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-activity[open] > summary > .dn-icon:last-child { transform: rotate(90deg); }
.dn-activity > summary > .dn-icon:first-child:not(:last-child) { width: var(--icon-size-md); height: var(--icon-size-md); margin-right: var(--space-1); }
.dn-activity > .dn-steps { margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); }

.dn-steps { display: flex; flex-direction: column; min-width: 0; }
.dn-step {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
  height: var(--button-height-md);
  padding: 0 6px;
  border-radius: var(--radius-sm);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  list-style: none;
}
.dn-step::-webkit-details-marker { display: none; }
details > .dn-step { cursor: pointer; }
@media (hover: hover) { .dn-step:hover { background: var(--fill-hover); } }
.dn-step:active { background: var(--fill-selected); }
.dn-step .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-step-name { color: var(--ink); font-weight: var(--weight-semibold); white-space: nowrap; }
.dn-step-summary { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); }
.dn-step-meta { margin-left: auto; padding-left: var(--space-2); color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dn-step.is-success .dn-step-glyph { color: var(--success); }
.dn-step.is-failed .dn-step-glyph { color: var(--danger); }
.dn-step.is-waiting .dn-step-glyph { color: var(--warning); }
.dn-step.is-skipped, .dn-step.is-skipped .dn-step-name { color: var(--ink-tertiary); }
.dn-step-detail-label { display: block; margin: 0 0 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-step-detail-label + * + .dn-step-detail-label { margin-top: var(--space-2); }
.dn-activity > .dn-thinking { margin: var(--space-1) 0 0 6px; padding-left: var(--space-3); border-left: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-thinking p { margin: 0 0 var(--space-2); }
.dn-thinking p:last-child { margin-bottom: 0; }
.dn-step-detail {
  margin: 2px 0 6px calc(6px + var(--icon-size-md) + var(--space-2));
  padding: 6px var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-caption-size)/1.45 var(--font-mono);
  white-space: pre-wrap;
}
.dn-tool {
  min-width: 0;
  max-height: var(--tool-detail-max-height);
  margin: 2px 0 6px calc(6px + var(--icon-size-md) + var(--space-2));
  overflow: auto;
  padding: var(--space-1) var(--space-3) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--surface-sunken);
}
.dn-tool-head { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); }
.dn-tool-name { min-width: 0; margin-right: auto; overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono); text-overflow: ellipsis; white-space: nowrap; }
.dn-tool-view { display: inline-flex; flex: none; gap: 2px; }
.dn-tool-view > button { height: calc(var(--button-height-md) - 8px); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-xs); background: transparent; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/1 var(--font-sans); cursor: pointer; }
@media (hover: hover) { .dn-tool-view > button:hover { color: var(--ink); } }
.dn-tool-view > button[aria-pressed="true"] { background: var(--surface-raised); box-shadow: var(--shadow-control); color: var(--ink); }
.dn-tool-fields { display: grid; grid-template-columns: var(--tool-key-width) minmax(0, 1fr); gap: var(--space-1) var(--space-3); margin: 0; color: var(--ink); font: var(--type-callout); }
.dn-tool-fields + .dn-tool-fields { margin-top: var(--space-2); padding-top: var(--space-2); border-top: var(--stroke-line) solid var(--line); }
.dn-tool-fields > dt { overflow: hidden; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-callout-line) var(--font-sans); text-overflow: ellipsis; white-space: nowrap; }
.dn-tool-fields > dd { min-width: 0; margin: 0; overflow-wrap: anywhere; }
.dn-tool-fields > dd.is-code { color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-callout-line) var(--font-mono); white-space: pre-wrap; }
.dn-tool-fields > dd.is-muted { color: var(--ink-secondary); }
.dn-tool-fields > dt.is-error { color: var(--danger); }
.dn-tool-clamp { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.dn-tool-more { position: relative; display: block; margin-top: 2px; padding: 0; border: 0; background: none; color: var(--ink-secondary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); cursor: pointer; }
/* 一行小字高，点击区域补到 hit-min */
.dn-tool-more::before { content: ""; position: absolute; inset: 50% 0 auto; height: max(100%, var(--hit-min)); transform: translateY(-50%); }
@media (hover: hover) { .dn-tool-more:hover { color: var(--ink); } }
.dn-tool-label { display: block; overflow-wrap: anywhere; margin: var(--space-2) 0 2px; color: var(--ink-tertiary); font: var(--weight-regular) var(--type-caption-size)/var(--type-caption-line) var(--font-sans); }
.dn-tool-head + .dn-tool-label { margin-top: 0; }
.dn-json { margin: 0; color: var(--ink); font: var(--weight-regular) var(--type-caption-size)/1.6 var(--font-mono); white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 2; }
.dn-json-key { color: var(--ink-secondary); }
.dn-json-punct { color: var(--ink-tertiary); }
.dn-json .dn-tool-more { display: inline; margin: 0 0 0 var(--space-1); }
.dn-tool-head .dn-icon-button { flex: none; width: calc(var(--button-height-md) - 8px); height: calc(var(--button-height-md) - 8px); color: var(--ink-tertiary); }
.dn-tool-head .dn-icon-button .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }

.dn-running { display: flex; align-items: center; gap: var(--space-2); color: var(--ink-secondary); font: var(--type-body); }
.dn-running > dn-loader { color: var(--brand); }
.dn-running-time { color: var(--ink-tertiary); font-variant-numeric: tabular-nums; }
```

```html
<div class="dn-stack">
  <details class="dn-activity">
    <summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-thinking"/></svg>已思考 12 秒<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <div class="dn-thinking"><p>用户要三条要点。先读周报草稿，确认有哪些进展，再对照上周的周报去掉重复的内容。</p><p>测试结果也要一起看，避免把还没通过的修复写成已完成。</p></div>
  </details>
  <details class="dn-activity" open>
    <summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>已运行 2 个命令，已读取 1 个文件<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
    <div class="dn-steps">
      <div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">读取</span><span class="dn-step-summary">周报草稿.md</span><span class="dn-step-meta">0.4 秒</span></div>
      <details open>
        <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">运行</span><span class="dn-step-summary">npm test</span><span class="dn-step-meta">12.3 秒</span></summary>
        <div class="dn-step-detail"><span class="dn-step-detail-label">输入</span><div>npm test</div><span class="dn-step-detail-label">输出</span><div>tests 63, pass 63, fail 0</div></div>
      </details>
      <div class="dn-step is-failed"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-step-name">运行</span><span class="dn-step-summary">npm run lint：找不到 eslint 配置</span><span class="dn-step-meta">已跳过</span></div>
    </div>
  </details>
  <div class="dn-steps">
    <div class="dn-step is-waiting"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-waiting"/></svg><span class="dn-step-name">写入</span><span class="dn-step-summary">docs/weekly.md</span><span class="dn-step-meta">等待你确认</span></div>
    <div class="dn-step is-skipped"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-skipped"/></svg><span class="dn-step-name">推送</span><span class="dn-step-summary">git push origin main</span><span class="dn-step-meta">已拒绝</span></div>
  </div>
  <div class="dn-running" role="status"><dn-loader name="working"></dn-loader>正在运行 命令<span class="dn-running-time">42 秒</span></div>
</div>
```

### 工具详情示例

预览视图：MCP 委派（`herd/delegate_task`）与失败命令：

```html
<div class="dn-steps">
  <details open>
    <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">委派</span><span class="dn-step-summary">DSH：第 20 轮成语接龙，接「化」开头的成语</span><span class="dn-step-meta">6 秒</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">herd/delegate_task</span><div class="dn-tool-view" role="group" aria-label="显示方式"><button type="button" aria-pressed="true">预览</button><button type="button" aria-pressed="false">JSON</button></div><button class="dn-icon-button" type="button" aria-label="复制原始数据"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <dl class="dn-tool-fields">
        <dt>接收方</dt><dd>DSH <span class="dn-step-summary">afa13cc4…442a</span></dd>
        <dt>任务</dt><dd><div class="dn-tool-clamp">完成追加 10 轮成语接龙（第 11–20 轮）的最后一轮。每轮 Codex 和 DSH 各一个，严格尾字接首字，同字不谐音，全局不重复。已用成语依次为：一心一意、意气风发、发扬光大、大器晚成……</div><button class="dn-tool-more" type="button">展开全部（312 字）</button></dd>
      </dl>
      <dl class="dn-tool-fields">
        <dt>回复</dt><dd>第 20 轮 DSH：化险为夷</dd>
        <dt>状态</dt><dd class="is-muted">已接受</dd>
      </dl>
    </div>
  </details>
  <details open>
    <summary class="dn-step is-failed"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-error"/></svg><span class="dn-step-name">运行</span><span class="dn-step-summary">npm run build</span><span class="dn-step-meta">3.1 秒</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">bash</span><div class="dn-tool-view" role="group" aria-label="显示方式"><button type="button" aria-pressed="true">预览</button><button type="button" aria-pressed="false">JSON</button></div><button class="dn-icon-button" type="button" aria-label="复制原始数据"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <dl class="dn-tool-fields">
        <dt>命令</dt><dd class="is-code">npm run build</dd>
      </dl>
      <dl class="dn-tool-fields">
        <dt class="is-error">错误</dt><dd>找不到模块 ./tokens.css（退出码 1）</dd>
        <dt>输出</dt><dd class="is-code">vite v6.0.7 building for production…
✗ Build failed in 412ms
error: Could not resolve "./tokens.css" from "src/main.ts"</dd>
      </dl>
    </div>
  </details>
</div>
```

JSON 视图（格式化、灰度、解析内嵌 JSON、截断长字符串）：

```html
<div class="dn-steps">
  <details open>
    <summary class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">委派</span><span class="dn-step-summary">DSH：第 20 轮成语接龙，接「化」开头的成语</span><span class="dn-step-meta">6 秒</span></summary>
    <div class="dn-tool">
      <div class="dn-tool-head"><span class="dn-tool-name">herd/delegate_task</span><div class="dn-tool-view" role="group" aria-label="显示方式"><button type="button" aria-pressed="false">预览</button><button type="button" aria-pressed="true">JSON</button></div><button class="dn-icon-button" type="button" aria-label="复制原始数据"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg></button></div>
      <span class="dn-tool-label">输入</span>
<pre class="dn-json"><span class="dn-json-punct">{</span>
  <span class="dn-json-key">"agentId"</span><span class="dn-json-punct">:</span> "afa13cc4-e519-4cec-9ef3-72c0081a442a"<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"task"</span><span class="dn-json-punct">:</span> "现在完成用户要求的追加10轮成语接龙（第11–20轮）的最后一轮。每轮 Codex 和 DSH 各一个…"<button class="dn-tool-more" type="button">展开 312 字</button>
<span class="dn-json-punct">}</span></pre>
      <span class="dn-tool-label">输出</span>
<pre class="dn-json"><span class="dn-json-punct">{</span>
  <span class="dn-json-key">"accepted"</span><span class="dn-json-punct">:</span> true<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"itemId"</span><span class="dn-json-punct">:</span> "b0e7b33a-a193-4d41-a0ac-5c2e8f1d9b07"<span class="dn-json-punct">,</span>
  <span class="dn-json-key">"reply"</span><span class="dn-json-punct">:</span> "第20轮 DSH：化险为夷"
<span class="dn-json-punct">}</span></pre>
    </div>
  </details>
</div>
```

真实页面由脚本切换 `aria-pressed` 与内容，并保存偏好。

## SwiftUI

预览用两列 `Grid`（`toolKeyWidth` 宽、`.lineLimit(2)` 加展开），JSON 用 `ScrollView` 内等宽 `Text`（最高 `toolDetailMaxHeight`），切换用小号 `.segmented` `Picker` 存 `@AppStorage`。

```swift
// 摘要行：点开后是逐条的执行步骤
DisclosureGroup(isExpanded: $expanded) {
    ForEach(steps) { step in StepRow(step: step) }
        .padding(.leading, Deernova.space3)
} label: {
    Text("已运行 \(commands) 个命令，已读取 \(files) 个文件")
        .font(.deernovaBody).foregroundStyle(.inkSecondary)
}

struct StepRow: View {
    var step: Step
    var body: some View {
        HStack(spacing: Deernova.space2) {
            StatusGlyph(step.status)          // ProgressView / checkmark.circle / xmark.circle
            Text(step.action).fontWeight(.semibold).foregroundStyle(.ink)
            Text(step.summary).font(.caption.monospaced()).lineLimit(1)
            Spacer()
            Text(step.duration).font(.caption).monospacedDigit().foregroundStyle(.inkTertiary)
        }
        .font(.deernovaCallout)
        .foregroundStyle(.inkSecondary)
        .frame(minHeight: Deernova.buttonHeightMd)
    }
}
```

## 不要

- 每步做成卡片、默认展开所有步骤，或把原始日志直接铺在对话里。
- 成功步骤用醒目彩色，或给 JSON 用彩色语法高亮。
- 步骤行露出工具全名和参数 JSON，或详情默认展示原始 JSON。
- 原样露出转义字符串，或复制截断内容而非原始数据。
- 默认展开思考过程、用正文黑色排思考，或删除被拒绝和被停止的步骤。

# 布局与对齐

页面分栏、内容宽度、对齐与滚动规则。间距刻度见[间距](spacing.md)，数值见[设计变量](../tokens.md)的「布局」。

## 页面结构

| 页面 | 结构 | 内容宽度 |
| --- | --- | --- |
| 对话、编辑器 | 侧边栏、顶栏、居中内容栏、底部 Composer，可选右侧面板 | 不超过 `content-max` |
| 列表加详情（笔记、邮件、任务） | 侧边栏、列表栏（`pane-width`）、详情 | 正文不超过 `content-max` |
| 设置页、表单页 | 单栏居中，分组列表或表单 | 不超过 `form-max` |
| 表格、看板、数据页 | 顶部筛选与操作栏 + 表格或卡片网格 | 不超过 `wide-max`，宽表内部横向滚动 |
| 文档、长文 | 左侧目录（`sidebar-width`）+ 居中正文栏 | 正文不超过 `content-max` |
| 官网 | 12 栏网格，栏间距 `grid-gutter` | 不超过 `wide-max` |

- 对话栏：消息左右留 44，Composer 左右留 32，宽不超过 `content-max`。
- 一屏只有一个主内容区；侧边栏、列表栏、侧面板均为固定或可拖动的辅助栏。
- 侧边栏可在 `sidebar-width-min` 与 `sidebar-width-max` 间拖动，双击分隔线恢复 `sidebar-width`。
- 内容窄于可用宽度时在主内容区水平居中，左右至少留 `page-margin`，不拉满宽屏。例外：紧挨另一栏的工作区（如过程栏右侧的工作区）从邻栏边缘起排，留白留在右侧（`margin-inline: 0 auto`）。左侧带分类栏或步骤栏的页面，内容列仍在剩余区域内居中。
- 各平台骨架见[Web 应用](../scenes/web.md)、[官网与文档](../scenes/web-marketing.md)、[macOS](../scenes/macos.md)、[iPadOS](../scenes/ipados.md)。

## 网格

- 官网与文档用 12 栏网格（`grid-gutter`、`page-margin`）；窄于 `breakpoint-md` 变 6 栏，窄于 `breakpoint-sm` 变单栏。
- 应用界面用 flex/grid 加间距 token，不用栏网格；卡片网格按宽度自适应列数，见[卡片](../components/card.md)。

## 水平对齐

- 文字与标题一律左对齐（含官网首屏）；仅空状态、加载状态与整页提示居中（系统 Alert 交由系统）。
- 同一栏内标题、正文、表单、列表共用容器内边距左边线；分组标题与下属行左对齐。
- 行尾元素（计数、快捷键、开关、箭头、按钮）用 `margin-left: auto` 推到最右。
- 表格数字、金额、时间右对齐并启用 `tabular-nums`；文字左对齐，表头跟随列对齐。
- 弹窗与表单底部按钮靠右，主按钮最右；页面级操作放顶栏或内容区顶部右侧。

## 垂直对齐

按内容选一种，不混用：

1. **单行控件与行：** 固定 `height`（或 `min-height`）+ `display: flex; align-items: center`，行高设为 1，不用上下内边距或 `top: 1px` 微调。
2. **图标与文字：** `align-items: center` 中线对齐，不用基线或 `vertical-align: middle`。12–13 号字配 `icon-size-sm`，14–15 号配 `icon-size-md`，更大配 `icon-size-lg`。
3. **不同字号并排：** `align-items: baseline` 基线对齐，避免小字上飘。
4. **两行条目（标题 + 说明）：** 无底小图标（`icon-size-md`）对齐第一行中线（写法同第 5 条）；头像与带框标记用 `button-height-md`（不用 `button-height-sm` 及以下）在整行居中；尾部控件整行居中。同列表前导样式保持一致。
   **名字加说明只用一种写法：** 列表、设置与表格统一用 `dn-item-text`（列表标题 `body`，表格 `callout`；说明用 `footnote` + `ink-secondary`；时间计数用 `ink-tertiary`；状态色仅用 `is-success`、`is-warning`、`is-danger`）。
5. **长内容（三行以上或不定高）：** `align-items: flex-start`，前导图标/头像/复选框用 `margin-top: (行高 − 图标高) / 2` 对齐第一行中线。尾部仅一短按钮时可整块居中（横幅），内容长时对齐第一行或放下方。
6. **标签与控件并排：** 中线对齐；多行文本框则对齐第一行。
7. **表格：** 单行垂直居中，有折行时整行顶部对齐。
8. **卡片网格：** 同行顶部对齐，高度随内容。
9. **空状态、加载、整页提示：** 水平居中，垂直按上下留白 2 : 3 光学居中。
10. **光学修正：** 播放、发送等不对称图标在圆形按钮里可偏移 1px，此为唯一允许的手动微调。

同行控件用同档高度（混用时中线对齐）；大标题旁可用 `text-box: trim-both cap alphabetic` 裁去字体上下留白。

## 滚动与固定

- 应用内页面本身不滚，各栏独立纵向滚动；文档与官网整页滚动、页眉吸顶。
- 顶栏、面板标签头与表头固定；Composer 固定于内容区底部并留出对应底边距。
- 同向不嵌套滚动容器；宽表仅内部横向滚动，页面不横向滚动。
- 浮层与面板加 `overscroll-behavior: contain`；锚点跳转用 `scroll-padding-top` 让出吸顶高度。

## 滚动条

- **Web 统一细滚动条：** 占 `scrollbar-size`（10px），中间 6px（`scrollbar-thumb-size`）胶囊滑块用 `line-control`（悬停拖动变 `ink-tertiary`），透明轨道，无两端箭头。
- **全局写一次：** Chrome/Edge/Safari 用 `::-webkit-scrollbar`，Firefox 用 `@supports not` 下的 `scrollbar-width: thin` + `scrollbar-color`。组件内不要单独设 `scrollbar-width`/`scrollbar-color`（会使 Chrome 的 `::-webkit-scrollbar` 失效）或用脚本模拟。
- **SwiftUI：** 保持系统默认滚动指示条。
- **预留位置防跳动：** 整页滚动的文档/官网在 `html` 设 `scrollbar-gutter: stable`；居中对话栏用 `scrollbar-gutter: stable both-edges` 与外侧输入框对齐；应用里不在 `html` 上预留。
- **内容不被遮挡：** 内边距写在滚动容器内，右侧至少留 `space-2`。
- **仅横向条可隐藏：** 横向标签/卡片条可用 `scrollbar-width: none`，但须有末端渐隐（滚到底去掉）、露半张卡片或翻页按钮提示；纵向一律不隐藏。
- **键盘可滚：** 无可聚焦子项时给容器加 `tabindex="0"`、`role="region"` 与 `aria-label`。
- **计入占位宽度：** 细滚动条在 Chromium 系常驻占位，检查栏宽与留白不被挤窄。
- **不改滚动物理：** 不接管滚轮；`scroll-behavior: smooth` 仅用于页内锚点（减弱动态效果时关闭）；`scroll-snap` 仅用于横向卡片条。
- **用线提示还有内容：** 平时无线条的弹窗/面板在可滚时才加 1px 分隔线（见[弹窗](../components/sheet.md)），不用边缘阴影或渐变（横向渐隐除外）。

## 响应式

- 低于 `breakpoint-sm`（760）侧边栏变抽屉、多栏变单栏；低于 `breakpoint-md`（960）侧面板变抽屉、目录收起；高于 `breakpoint-lg`（1280）内容不再变宽。断点只写进媒体查询。
- 窗口宽度用媒体查询，组件适配自身容器用 `@container`。
- 任意宽度及 200% 缩放下不出现页面横向滚动。
- 手机网页固定底栏需配合 `viewport-fit=cover` 让出 `env(safe-area-inset-bottom)`。

## Web

```css
.dn-column { box-sizing: border-box; width: min(100%, var(--content-max) + 2 * var(--page-margin)); margin-inline: auto; padding-inline: var(--page-margin); }
.dn-column.is-form { width: min(100%, var(--form-max) + 2 * var(--page-margin)); }
.dn-column.is-wide { width: min(100%, var(--wide-max) + 2 * var(--page-margin)); }
.dn-scroll { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.dn-scroll.is-stable { scrollbar-gutter: stable; }
.dn-scroll-x { display: flex; gap: var(--gap-inline); overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; scroll-snap-type: x proximity; }
.dn-scroll-x::-webkit-scrollbar { display: none; }
.dn-scroll-x > * { flex: none; scroll-snap-align: start; }
.dn-scroll-x:not(.is-end) { mask-image: linear-gradient(to left, transparent, var(--ink) var(--space-8)); }
.dn-baseline { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2); }
.dn-baseline-title { margin: 0; font: var(--type-title); }
.dn-baseline-meta { color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-item { display: flex; align-items: center; gap: var(--space-3); min-width: 0; font: var(--type-body); }
.dn-item > .dn-icon { align-self: flex-start; margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-secondary); }
.dn-item-text { display: grid; gap: 2px; flex: 1; min-width: 0; }
.dn-item-title { margin: 0; color: var(--ink); font: inherit; text-decoration: none; overflow-wrap: anywhere; }
a.dn-item-title:hover { text-decoration: underline; text-underline-offset: 3px; }
.dn-item-detail { margin: 0; color: var(--ink-secondary); font: var(--type-footnote); }
.dn-item-detail.is-success { color: var(--success); }
.dn-item-detail.is-warning { color: var(--warning); }
.dn-item-detail.is-danger { color: var(--danger); }
.dn-item-end { flex: none; margin-left: auto; }
.dn-item.is-top { align-items: flex-start; }
.dn-item.is-top > .dn-item-end { margin-top: calc((var(--type-body-line) - var(--button-height-sm)) / 2); }
.dn-centered { display: grid; grid-template-rows: 2fr auto 3fr; justify-items: center; min-height: 100%; text-align: center; }
.dn-centered > * { grid-row: 2; }
@supports selector(::-webkit-scrollbar) {
  ::-webkit-scrollbar { width: var(--scrollbar-size); height: var(--scrollbar-size); }
  ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-thumb { border: calc((var(--scrollbar-size) - var(--scrollbar-thumb-size)) / 2) solid transparent; border-radius: var(--radius-full); background: var(--line-control) padding-box; }
  ::-webkit-scrollbar-thumb:hover, ::-webkit-scrollbar-thumb:active { background-color: var(--ink-tertiary); }
  ::-webkit-scrollbar-button { display: none; }
}
@supports not selector(::-webkit-scrollbar) {
  * { scrollbar-width: thin; scrollbar-color: var(--line-control) transparent; }
}
```

不同字号并排，按基线对齐：

```html
<div class="dn-baseline">
  <h3 class="dn-baseline-title">笔记</h3>
  <span class="dn-baseline-meta">128 条</span>
</div>
```

两行条目：小图标对齐标题，尾部按钮整行居中；`button-height-md` 头像整行居中：

```html
<div class="dn-item">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-cloud"/></svg>
  <div class="dn-item-text">
    <p class="dn-item-title">iCloud 同步</p>
    <p class="dn-item-detail">在登录同一账户的设备之间保持一致。</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">管理</button>
</div>
<div class="dn-item">
  <span class="dn-avatar is-lg" aria-hidden="true">林</span>
  <div class="dn-item-text">
    <p class="dn-item-title">林一</p>
    <p class="dn-item-detail">lin@example.com，所有者</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">移除</button>
</div>
```

长内容，图标和按钮对齐第一行：

```html
<div class="dn-item is-top">
  <svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg>
  <div class="dn-item-text">
    <p class="dn-item-title">会议纪要已整理</p>
    <p class="dn-item-detail">按议题分成了三段，待办事项单独列在最后，负责人和截止日期都已经补上。原始录音的转写保留在附件里，需要核对时可以打开对照。</p>
  </div>
  <button class="dn-button is-sm dn-item-end" type="button">打开</button>
</div>
```

空状态在可用区域里视觉居中（上下留白约 2 : 3）：

```html
<div class="dn-centered">
  <div class="dn-empty">
    <svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg>
    <p class="dn-empty-title">还没有笔记</p>
    <p class="dn-empty-body">点右上角的加号新建一条。</p>
  </div>
</div>
```

纵向用细滚动条；横向滑动条隐藏滚动条并加末端渐隐：

```html
<div class="dn-scroll" tabindex="0" role="region" aria-label="最近的会话">
  <p class="dn-item-title">整理周会记录</p>
  <p class="dn-item-title">修复登录页的焦点顺序</p>
  <p class="dn-item-title">起草发布说明</p>
  <p class="dn-item-title">对比三种排版方案</p>
  <p class="dn-item-title">检查深色主题的对比度</p>
  <p class="dn-item-title">补全弹窗的键盘操作</p>
  <p class="dn-item-title">写 tooltip 的测试</p>
  <p class="dn-item-title">更新安装说明</p>
  <p class="dn-item-title">导出图标</p>
</div>
<div class="dn-scroll-x" tabindex="0" role="region" aria-label="筛选">
  <span class="dn-tag">全部</span><span class="dn-tag">今天</span><span class="dn-tag">本周</span><span class="dn-tag">已完成</span><span class="dn-tag">进行中</span><span class="dn-tag">有附件</span><span class="dn-tag">我创建的</span><span class="dn-tag">共享给我</span><span class="dn-tag">已归档</span><span class="dn-tag">草稿</span>
</div>
```

## SwiftUI

`Form`、`List`、`NavigationSplitView` 与系统滚动指示条保持默认；仅横向卡片条可用 `.scrollIndicators(.hidden)` 并露出下一张的一部分：

```swift
// 图标和文字：用 Label，图标会对齐到第一行文字
Label("同步", systemImage: "arrow.triangle.2.circlepath")

// 不同字号并排：按基线
HStack(alignment: .firstTextBaseline, spacing: Deernova.space2) {
    Text("笔记").font(.deernovaTitle)
    Text("128 条").font(.footnote).monospacedDigit().foregroundStyle(.inkTertiary)
}

// 两行条目：Label 把小图标对齐到第一行，开关在整行里居中
HStack(spacing: Deernova.space3) {
    Label {
        VStack(alignment: .leading, spacing: 2) {
            Text("iCloud 同步")
            Text("在登录同一账户的设备之间保持一致。").font(.footnote).foregroundStyle(.inkSecondary)
        }
    } icon: {
        Image(systemName: "icloud")
    }
    Spacer()
    Toggle("iCloud 同步", isOn: $sync).labelsHidden()
}

// 内容栏限宽并居中
ScrollView {
    content
        .frame(maxWidth: Deernova.contentMax, alignment: .leading)
        .padding(.horizontal, Deernova.pageMargin)
        .frame(maxWidth: .infinity)
}

// 横向卡片条：隐藏滚动条，按卡片吸附，露出下一张的一部分
ScrollView(.horizontal) {
    LazyHStack(spacing: Deernova.cardGap) {
        ForEach(notes) { NoteCard(note: $0).frame(width: 240) }
    }
    .scrollTargetLayout()
}
.scrollIndicators(.hidden)
.scrollTargetBehavior(.viewAligned)
.contentMargins(.horizontal, Deernova.pageMargin)

// 空状态：系统组件已经处理了视觉居中
ContentUnavailableView("还没有笔记", systemImage: "doc", description: Text("点右上角的加号新建一条。"))
```

## 不要

- 用 `padding-top`、`margin-top`、`top: 1px` 凑垂直居中（第一行公式和 1px 图标光学修正除外）。
- 用等高 `line-height` 居中单行文字，或用 `vertical-align: middle` 对齐图标与文字。
- 不同字号并排时用中线对齐，或多行内容让前导图标/头像居中。
- 把空状态贴顶或放几何正中；把正文拉满宽屏或居中正文与常规标题。
- 页面与内部栏同向嵌套滚动、页面横向滚动、隐藏纵向滚动条、接管滚轮，或在应用的 `html` 上设 `scrollbar-gutter`。
- 按设备型号写死布局，改用可用宽度和尺寸类别。

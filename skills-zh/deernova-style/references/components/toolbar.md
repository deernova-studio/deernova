# 顶栏与侧面板

Web 应用骨架：左[侧边栏](sidebar.md)、中内容区（顶栏 + 对话栏 + 底部 [Composer](composer.md)）、右可选侧面板（终端、预览、改动、文件）。macOS 与 iPadOS 直接用系统 `NavigationSplitView`、`.toolbar` 和 `.inspector` 带系统玻璃。

**需要提供**：页面标题（可点开切换或重命名）、顶栏右侧按钮（图标、无障碍标签、是否打开）；侧面板标签列表与当前标签。

## 尺寸

<!-- tokens:toolbar -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |
| `toolbar-title-size` | 15 | 17 | 15 | 顶栏标题字号（常规字重）。 |
| `panel-tab-height` | 28 | 36 | 32 | 侧面板标签头里每个标签的高度。 |
<!-- /tokens -->

- **顶栏**：高 `toolbar-height`、`canvas` 不透明底、底部 1px `line`、吸顶（`z-sticky`）。左标题（`toolbar-title-size`、常规、`ink`，后接小箭头菜单，展开呈 `fill-selected`）；右排[图标按钮](button.md)间隔 `gap-tight`，打开项用 `fill-selected`。
- **图标按钮旁的间距**：有底色的按钮（主/次按钮、`fill-selected` 芯片）、文字按钮或头像，与相邻按钮至少隔 `gap-stack`（小于此值 `check-ui` 报错）。
- 窄于 `breakpoint-sm` 且侧边栏收起时，标题左侧放打开侧边栏按钮。
- **内容区**：对话栏不超过 `content-max`，左右留 `page-margin` + `space-3`；Composer 左右留 `page-margin`。
- **侧面板**：左 1px `line`、`canvas` 底、默认占 40%（可拖动）。标签头与顶栏同高共线，标签高 `panel-tab-height`（当前 `fill-selected`、`ink`，其余 `ink-secondary`）；关闭、放大按钮放在 `dn-panel-tablist`（`role="tablist"`）外，切到标签时 `scrollIntoView({ inline: "nearest", block: "nearest" })`，并用 `role="tabpanel"`、`aria-labelledby`、`aria-controls` 关联。
- **内容区视图标签**加 `is-plain`：不占顶栏高、底部一条线、可横向滑动，不另做下划线标签。
- 窄于 `breakpoint-md`（960）侧面板改为覆盖[抽屉](sheet.md)；窄于 `breakpoint-sm`（760）侧边栏也收成抽屉。

## Web

```css
.dn-app { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; height: 100dvh; background: var(--canvas); color: var(--ink); }
.dn-app > .dn-app-main:only-child { grid-column: 1 / -1; }
.dn-app > .dn-app-main { grid-column: 2; } /* always the wide column, with or without a sidebar, so a side panel lands in the third */
.dn-app-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-app-content { flex: 1; min-height: 0; overflow: auto; scrollbar-gutter: stable both-edges; padding: var(--space-6) calc(var(--page-margin) + var(--space-3)); }

.dn-toolbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--toolbar-height);
  padding: 0 var(--space-2) 0 var(--space-3);
  border-bottom: var(--stroke-line) solid var(--line);
  background: var(--canvas);
}
.dn-toolbar-title {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
  height: var(--button-height-md);
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink);
  font: var(--weight-regular) var(--toolbar-title-size)/1 var(--font-sans);
  cursor: pointer;
}
.dn-toolbar-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-toolbar-title .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); color: var(--ink-secondary); }
@media (hover: hover) { button.dn-toolbar-title:hover { background: var(--fill-hover); } }
button.dn-toolbar-title:is(:active, [aria-expanded="true"]) { background: var(--fill-selected); }
.dn-toolbar-actions { display: flex; align-items: center; gap: var(--gap-tight); margin-left: auto; }
/* 图标按钮之间 gap-tight；文字按钮（尤其是有底色的主按钮、次按钮）、头像这些和旁边的按钮之间放宽到 gap-stack */
.dn-toolbar-actions > :not(.dn-icon-button) + *, .dn-toolbar-actions > * + :not(.dn-icon-button) { margin-inline-start: calc(var(--gap-stack) - var(--gap-tight)); }
.dn-toolbar .dn-icon-button[aria-pressed="true"], .dn-panel-tabs .dn-icon-button[aria-pressed="true"] { color: var(--ink); }
.dn-toolbar .dn-icon-button[aria-pressed="true"]::after, .dn-panel-tabs .dn-icon-button[aria-pressed="true"]::after { background-color: var(--fill-selected); }

.dn-panel { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-panel-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  height: var(--toolbar-height);
  padding: 0 var(--space-2);
  border-bottom: var(--stroke-line) solid var(--line);
}
/* 标签单独放进 role="tablist"，放不下时只有它横向滑动，右边的按钮不动 */
.dn-panel-tablist { display: flex; flex: 1; align-items: center; gap: 2px; min-width: 0; height: 100%; overflow-x: auto; scrollbar-width: none; }
.dn-panel-tabs [role="tab"] {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--gap-inline);
  height: var(--panel-tab-height);
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--button-radius);
  background: transparent;
  color: var(--ink-secondary);
  font: var(--weight-regular) var(--type-callout-size)/1 var(--font-sans);
  white-space: nowrap;
  cursor: pointer;
}
@media (hover: hover) { .dn-panel-tabs [role="tab"]:hover { color: var(--ink); } }
.dn-panel-tabs [role="tab"][aria-selected="true"] { background: var(--fill-selected); color: var(--ink); }
.dn-panel-tabs [role="tab"] > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-panel-tabs.is-plain { height: auto; padding: 0 0 var(--space-2); overflow-x: auto; scrollbar-width: none; }
.dn-panel-tabs .dn-panel-actions { display: flex; flex: none; align-items: center; gap: 2px; margin-left: auto; padding-left: var(--space-1); }
/* 和顶栏一样：文字按钮（尤其是有底色的主按钮）和旁边的图标按钮隔 gap-stack */
.dn-panel-tabs .dn-panel-actions > :not(.dn-icon-button) + *, .dn-panel-tabs .dn-panel-actions > * + :not(.dn-icon-button) { margin-inline-start: calc(var(--gap-stack) - 2px); }
.dn-panel-body { flex: 1; min-height: 0; overflow: auto; padding: var(--space-3) var(--space-4); font: var(--type-code); color: var(--ink-secondary); }
```

```html
<div class="dn-app dn-app-demo">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-toolbar-title" type="button"><span>Acme UI 风格指南优化</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="任务" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="终端" aria-pressed="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="改动" aria-pressed="false"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content"><div class="dn-message-assistant">内容区：对话、卡片和任务清单在这里滚动，顶栏保持不动。</div></div>
  </div>
  <aside class="dn-panel" aria-label="侧面板">
    <div class="dn-panel-tabs">
      <div class="dn-panel-tablist" role="tablist" aria-label="面板">
        <button type="button" role="tab" aria-selected="true" id="ex-panel-term-tab" aria-controls="ex-panel-term-tab-panel">终端</button>
        <button type="button" role="tab" aria-selected="false">预览</button>
      </div>
      <div class="dn-panel-actions">
        <button class="dn-icon-button" type="button" aria-label="新建标签"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="关闭面板"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      </div>
    </div>
    <div role="tabpanel" id="ex-panel-term-tab-panel" aria-labelledby="ex-panel-term-tab" class="dn-panel-body">$ npm run dev<br>ready in 412 ms</div>
  </aside>
</div>
```

## SwiftUI

macOS 和 iPadOS 用系统结构提供系统玻璃：

```swift
NavigationSplitView {
    SidebarView()
} detail: {
    ThreadView()
        .navigationTitle(chat.title)
        .toolbarTitleMenu { RenameButton(); Button("复制链接") { … } }
        .toolbar {
            ToolbarItemGroup {
                Toggle("终端", systemImage: "terminal", isOn: $showsTerminal)
                Button("更多", systemImage: "ellipsis") { … }
            }
        }
        .inspector(isPresented: $showsTerminal) { TerminalPanel() }   // 侧面板
}
```

## 不要

- 在 Web 顶栏和侧面板上加玻璃或阴影（用不透明底配 1px 线）。
- 在 SwiftUI 端自绘工具栏或加实色底。
- 顶栏标题用粗体或衬线；工具按钮超过 7 个（收进「更多」）。

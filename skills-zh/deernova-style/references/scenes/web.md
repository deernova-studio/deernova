# Web 应用

浏览器里的后台、工具、编辑器与 AI 对话。指针设备用**桌面**密度（`desktop`），触屏自动切到**触控**密度（`touch`）。官网与文档见 [官网与文档](web-marketing.md)。

骨架与密度参照 Claude 桌面端（Code）：不透明平面、1px 分隔线、正文 15/24；Web 应用**不用玻璃或模糊**。无需安装 npm 包。

## 接入变量

`assets/tokens.css` 内置双主题与三种密度：

- **主题**：默认浅色，随系统切深色；在 `<html>` 或任意容器设 `data-theme="light" | "dark"` 可指定。
- **密度**：默认 `desktop`，`@media (pointer: coarse)` 自动切为 `touch`；可用 `data-density="desktop" | "touch" | "comfortable"` 强制指定。

按项目技术栈接入：

- **纯 CSS**：复制 `tokens.css` 全局引入一次，**勿放进 `@layer`**。
- **Tailwind v4**：再复制 `assets/tailwind.css`，依次引入 `tailwindcss`、`tokens.css`、`tailwind.css`，即可使用 `bg-surface`、`text-ink`、`border-line`、`text-body`、`h-control-md`、`px-button-x-md`、`rounded-button`、`shadow-float`。
- **Tailwind v3**：在 `tailwind.config.js` 映射 CSS 变量：

  ```js
  export default {
    theme: {
      extend: {
        colors: { canvas: 'var(--canvas)', surface: 'var(--surface)', ink: 'var(--ink)', line: 'var(--line)', accent: 'var(--accent)', 'on-accent': 'var(--on-accent)' /* …其余语义颜色同理 */ },
        spacing: { 'control-sm': 'var(--button-height-sm)', 'control-md': 'var(--button-height-md)', 'control-lg': 'var(--button-height-lg)', field: 'var(--field-height)', row: 'var(--row-height)' },
        borderRadius: { button: 'var(--button-radius)', field: 'var(--field-radius)', card: 'var(--card-radius)' },
        fontFamily: { serif: 'var(--font-serif)', sans: 'var(--font-sans)', mono: 'var(--font-mono)' }
      }
    }
  };
  ```

- **CSS-in-JS / 组件库主题**：映射语义名到 `var(--name)`，勿写死十六进制或像素数。

## 控件高度：最常见的问题

Web 按钮偏高几乎都是内边距或继承行高所致。规则：

1. **高度用 token**：`height: var(--button-height-md)`（输入框 `--field-height`，列表行 `min-height: var(--row-height)`）。
2. **上下内边距为 0**：`padding: 0 var(--button-padding-x-md)`。
3. **行高为 1**：`font: calc(var(--button-font-weight) + var(--weight-shift)) var(--button-font-size-md)/1 var(--font-sans)`（`--weight-shift` 为深色字重补偿）。
4. **点击区单独补**：用 `::before` 撑到 `max(100%, var(--hit-min))`，**勿用 padding 补**（padding 会撑大背景）。
5. **不用官网按钮**：44px 胶囊属 `comfortable` 密度，不进应用。

完整写法见 [按钮](../components/button.md)。桌面实测高度：默认按钮 32、列表/侧边栏行 36、输入框 32、顶栏 44。

## 参考写法

组件 CSS 中的 `.dn-*` 是参考实现，接入项目时保留数值与状态并换成项目类名（`dn-row`、`dn-stack` 仅作排版辅助）。

## 页面骨架

结构见 [顶栏与侧面板](../components/toolbar.md)：

- **侧边栏**：宽 `sidebar-width`（288），`surface` 底（比内容区亮一档），右侧 1px 线（见 [侧边栏](../components/sidebar.md)）。
- **顶栏**：高 `toolbar-height`（44），不透明 `canvas`，底部 1px 线；左标题，右 32px 图标按钮。
- **内容区**：`canvas` 底；对话栏限宽 `content-max` 居中，块间 `space-4`；AI 回答用 `type-body` 无衬线。
- **底部**：[Composer](../components/composer.md) 悬浮于内容上方，内容区底部留空避让。
- **侧面板**：右侧并排打开预览或终端，标签头与顶栏等高。
- 小于 `breakpoint-md`（960）侧面板收为[抽屉](../components/sheet.md)；小于 `breakpoint-sm`（760）侧边栏也收成抽屉，顶栏左侧出菜单按钮；禁止横向滚动。
- 侧边栏、内容区、侧面板各自独立滚动。其他页面栏宽与对齐见 [布局与对齐](../foundations/layout.md)。

## 字体

直接使用系统字体变量 `--font-serif`、`--font-sans`、`--font-mono` 与角色简写 `var(--type-body)`（见 [字体](../foundations/typography.md)）。

## 控件

- 使用原生 `<button>`、`<a>`、`<img>`、`<input>`、`<dialog>`、`<details>`（下拉框自绘，不用原生 `<select>`）。纯图标按钮加 `aria-label` 与 [tooltip](../components/tooltip.md)，不用 `title` 属性。
- **焦点**：聚焦不改外观，全局写 `:focus, :focus-visible { outline: none; }`；菜单/建议列表键盘选中项铺 `fill-hover`（见 [交互状态](../foundations/states.md)）。
- **细线**：`border: var(--stroke-line) solid var(--line);`。
- **状态语义**：用 `aria-pressed`、`role="switch"`、`role="tab"` 标注状态。
- **弹层**：模态弹窗用 `<dialog>.showModal()`，非模态浮层用 `popover`（见 [弹窗、抽屉与 popover](../components/sheet.md)）。
- **菜单与下拉**：`role="combobox"` 触发器下紧贴展开 `role="listbox"`（见 [菜单与下拉](../components/menu.md)）。
- **悬停**：写在 `@media (hover: hover)` 内，防止触屏粘滞。

## 验证

- 375px 与桌面宽度、浅深主题、DevTools 触屏模拟（确认切到 `touch`）。
- 实测默认按钮、输入框、列表行高度等于对应 token。
- 纯键盘走查：Tab 顺序合理、输入光标与菜单高亮可见、Esc 关弹层、无残留外圈。
- 200% 缩放、长中英文、空数据、「减弱动态效果」与「降低透明度」均无异常。

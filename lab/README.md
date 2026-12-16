# 样板页用例

`npm run dev` 后打开 `/lab.html`：每个组件一页，组件文档里的每个 HTML 示例和这里的用例并排显示浅色、深色两套主题，顶部可以切换密度。

每个模块打磨时，在这里加一个 `<组件文件名>.html`（和 `skills/deernova-style/references/components/` 里的文件同名），写这个模块出现过的组合和极端内容。每个用例前面放一行注释作标题：

```html
<!-- case: 设置行 · 最长的名字 -->
<div class="dn-list">…</div>
```

标题末尾加 ` [wide]` 的用例，浅色和深色上下排、占满宽度，适合放状态表这种宽的内容。悬停、按下、键盘聚焦这三种状态没法一直保持，给元素加 `data-force="hover"`、`"active"` 或 `"focus"` 就能固定显示。

用例只用 style 的参考 CSS（`dn-` 开头的 class）和设计变量，不另写样式；需要新写法时，先改组件文档。验收标准见 `skills/deernova-style/references/foundations/craft.md`，自动检查：

```bash
npm run check:ui -- http://localhost:4173/lab.html#list
```

这个目录不进 npm 包，`lab.html` 也不发布到官网。

## 页面

页面按整个窗口来看：`/lab-page.html#<页面文件名>` 把 `skills/deernova-page/references/pages/` 里那一页「网页」一节的第一个示例铺满窗口，`#<页面文件名>/2` 是第二个，`?theme=dark` 强制深色。页面自己的极端情况写在 `lab/pages/<页面文件名>.html`，格式和上面一样，编号接在文档示例后面。页面打磨时按 390×844、1280×800 和 2000×1200 三个尺寸看（check-ui 的默认尺寸），宽屏那张看多出来的宽度去了哪里：

```bash
npm run check:ui -- "http://localhost:4173/lab-page.html#settings"
```

## Mac 和 iPhone 样板

每一页「Mac 应用」「iPhone 应用」两节里的样板单独看：`/lab-native.html#<页面文件名>/mac` 和 `#<页面文件名>/ios`，一节里有第二个样板就是 `/ios-2`。样板放在和指南里一样的 `.specimen` 里，宽度跟着窗口；`?w=682` 把这一栏收到指南最窄时（1024 宽的窗口）的宽度，又不会触发页面的窄屏规则，`?theme=dark` 强制深色。Mac 样板按最窄和最宽各看一次，iPhone 样板按 420×780 看：

```bash
npm run check:ui -- "http://localhost:4173/lab-native.html?w=682#chat/mac" --sizes 1020x760
npm run check:ui -- "http://localhost:4173/lab-native.html#chat/mac" --sizes 1020x760
npm run check:ui -- "http://localhost:4173/lab-native.html#chat/ios" --sizes 420x780
```

Mac 样板窗口比这一栏宽时（`.ex-mac` 有最小宽度）横向滚动，和指南里一样，这不算问题；被挤成竖排的字（`squeezed`）和被容器左右切掉的字（`clipped`）会报出来。

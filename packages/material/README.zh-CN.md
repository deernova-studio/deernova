# @deernova/material

[English](README.md) · **简体中文**

Deernova 的素材，一个包里有四样东西：

| 内容 | 引用 |
| --- | --- |
| 线性图标：AI 应用和内容类应用常用的 90 个，24×24 网格、1.75 描边、圆头圆角、无填充，颜色跟随文字 | `@deernova/material/icons` |
| 加载动效：一笔单色的线沿着数学曲线走，表示 AI 正在思考、搜索、读写、运行工具 | `@deernova/material/loaders` |
| Logo：AI 模型与 AI 产品一套，常用应用与公司一套，文件类型（PPT、PDF、图片……）一套，各有浅色、深色、单色三个 SVG | `@deernova/material/logos/<套>/<id>.svg` |
| 给 agent 读的 skill：有哪些、叫什么、什么时候用哪个、Web 和 SwiftUI 怎么写 | `npx @deernova/material install` |

尺寸和颜色由 [@deernova/style](../style/README.md) 决定（`.dn-icon`、`icon-size-*`），两个一起用。

## 装 skill

```sh
npx @deernova/material@latest install --agent claude   # 写入 .claude/skills/deernova-material/
npx @deernova/material@latest update
npx @deernova/material@latest doctor
```

命令和 `@deernova/style` 一样。`bin/cli.mjs` 和 `skill/` 由 `npm run build:skill` 生成：CLI 从 `packages/style/bin/cli.mjs` 复制，skill 从 `skills/deernova-material/` 复制。

## 用素材

```sh
npm install @deernova/material
```

### 图标

```js
import { svg } from '@deernova/material/icons';
button.innerHTML = svg('send', { label: '发送' }); // 只有图标的按钮给 label；旁边有文字时不给
```

也可以内联一次 `@deernova/material/icons/sprite.svg`，再写 `<svg class="dn-icon"><use href="#dn-send"/></svg>`；单个文件在 `@deernova/material/icons/svg/send.svg`。名字和用途见 `@deernova/material/icons.json`。

### 加载动效

| 名字 | 用在 | 曲线 | 一圈 | 停下后 |
| --- | --- | --- | --- | --- |
| `thinking` | AI 正在思考 | 三瓣玫瑰线 r = cos 3θ，花瓣加宽（\|cos 3θ\|^0.6） | 5.2 秒 | 落成 `thinking` 图标 |
| `deep-thinking` | AI 在深度思考 | 五瓣玫瑰线 r = cos 5θ | 7.6 秒 | 完整曲线 |
| `searching` | AI 正在搜索、查找 | 阿基米德螺线，向外两圈再收回 | 3.6 秒 | 完整曲线 |
| `reading` | AI 正在读取文件、网页 | 三行来回 | 3.2 秒 | 完整曲线 |
| `writing` | AI 正在写入、修改文件 | 三个相连的草写圈（摆线），写完倒回 | 3.6 秒 | 完整曲线 |
| `working` | AI 正在运行其他工具 | 1:2 利萨如曲线（∞） | 3 秒 | 完整的 ∞ |
| `spinner` | 普通加载（页面、按钮里） | 圆 | 0.9 秒 | 消失 |

曲线只给 AI 的状态用，普通加载用 `spinner`。等待用户确认时不用动效，显示 `waiting` 图标。

```js
import { createLoader, defineLoaderElement } from '@deernova/material/loaders';

const loader = createLoader(slot, 'thinking'); // 尺寸跟随 .dn-icon，默认 icon-size-md
loader.stop();                                 // 思考结束：240ms 内补满整条曲线，停在 thinking 图标上
loader.stop({ settle: false });                // 不要过渡，直接停
loader.destroy();                              // 移除

defineLoaderElement();                         // 之后可以写 <dn-loader name="thinking">，加 done 属性时停下
```

- 动效对读屏隐藏，状态文字（「正在思考」）写在旁边，放在 `role="status"` 的容器里。
- 开启「减弱动态效果」时，曲线类动效直接显示静止的完整曲线；`spinner` 放慢到 2.4 秒一圈。
- `curvePath(name)` 返回完整曲线的 SVG 路径，`strokeAt(name, head)` 返回某一时刻的线段，可以用来做服务端渲染或在别的平台照着实现。

不依赖任何库，用 SVG 和 `requestAnimationFrame` 实现。「让线沿数学曲线走」的思路受 [Paidax01/math-curve-loaders](https://github.com/Paidax01/math-curve-loaders) 启发；曲线参数、单笔变细的画法和代码都是独立实现的，没有使用它的代码。

### Logo

| 文件 | 用在 |
| --- | --- |
| `logos/<套>/<id>.svg` | 单色，`fill="currentColor"`，颜色跟随文字。模型选择器、设置页、列表里优先用它 |
| `logos/<套>/<id>-light.svg` | 浅色背景。有彩色版、并且在浅色纸面上看得清时用彩色，否则用墨色（#171717）单色 |
| `logos/<套>/<id>-dark.svg` | 深色背景。规则同上，单色用 #ededed |

套是 `ai`（模型、AI 产品和平台）、`app`（公司和常用应用）或 `file`（文件类型，按扩展名选）。名字、分组和对应的产品见 `@deernova/material/logos.json`。每个 SVG 都带 `<title>`，内联使用时就是读屏读出的名字；只做装饰时加 `aria-hidden="true"`。

```html
<picture>
  <source srcset="node_modules/@deernova/material/logos/app/google-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="node_modules/@deernova/material/logos/app/google-light.svg" alt="Google" width="24" height="24">
</picture>
```

单色版要跟随文字颜色时不能放进 `<img>`，内联 SVG 或用 CSS 遮罩，写法见 skill 里的 Logo。

## 加图标

1. 在仓库的 `packages/material/icons/src/` 放一个 SVG，用和其他文件一样的 `<svg>` 开头，里面只用 `path`、`circle`、`rect`、`line`、`polyline`、`ellipse`，不写颜色和描边。
2. 方框的右上角裁掉一角，和其他图标一致。
3. 在 `icons/icons.json` 对应分组里加一行：名字（kebab-case）、中文用途、来源（自己画的写 `deernova`）、对应的 SF Symbol、关键词。
4. `npm run tokens`，skill 里的图标名单会跟着更新；再 `npm test`。

## 加 logo

1. 在 `logos/logos.json` 对应的套和分组里加一行：`id`（kebab-case）、`name`（显示名），它代表的产品写在 `for` 里。
   - 默认从这一套的来源取，名字就是 `id`；名字不同时写 `lobe`、`simple` 或 `logos`。
   - App logo 想要多色版时，加上 SVG Logos 里的名字（`logos`），单色版仍从 Simple Icons 取。
   - 只有多色版、而且压成一种颜色后形状还清楚时，写 `"mono": "flatten"`。
2. 都没有时，把 PNG 放到仓库的 `art/logos/<套>/<id>.png`，这一行加 `"png": true` 和出处 `from`。透明或白色背景会被去掉；四角有颜色时当作铺满方块的应用图标，裁成圆角方块。单色版里比 `threshold`（默认 0.85）浅的颜色变成镂空，图形被吞掉时调低它：`"png": { "threshold": 0.5 }`。
3. `npm run logos`。脚本按对比度决定每种主题用彩色还是单色；看着不对时，用 `"theme": { "light": "mono", "dark": "color" }` 指定。
4. `npm run tokens`，再 `npm test`。

文件类型由 `scripts/logos.mjs` 画，不用找图：在 `file` 套里加一行，写 `label`（扩展名字母，最多五个，已有的字母见脚本里的 `LETTERS`）和 `color`（格式颜色，白字在上面要看得清），`for` 里写它对应的扩展名。图片、音视频这类用 `glyph` 代替字母。然后同样 `npm run logos`、`npm run tokens`、`npm test`。

## 来源和许可

Deernova 自己的部分是 MIT（见 `LICENSE`），包括文件类型 logo。

- 图标：几个方向图标（`chevron-*`、`expand`、`collapse`）参考 Lucide 重画，Lucide 的 ISC 许可见 `LICENSE-LUCIDE`。
- Logo：大部分图形来自社区开源的图标集，每个文件开头的注释写明了出处。
  - [LobeHub Icons](https://github.com/lobehub/lobe-icons)（`@lobehub/icons-static-svg`，MIT，见 `LICENSE-LOBEHUB`）：AI logo 的默认来源，也用于 App logo 里的 Google、Apple、Microsoft、Meta、腾讯、百度、字节跳动、哔哩哔哩、剪映。
  - [Simple Icons](https://github.com/simple-icons/simple-icons)（`simple-icons`，CC0）：App logo 的默认来源，提供单色图形和品牌色。
  - [SVG Logos](https://github.com/gilbarbara/logos)（`@iconify-json/logos`，CC0）：多色的 App logo，比如 Chrome、YouTube、Slack。
  - 这三个图标集都没有的 19 个（京东、拼多多、钉钉、飞书、Amazon、LinkedIn、VS Code 等）从 PNG 描成矢量：图片取自 Wikimedia Commons、各家官网的网站图标或 App Store 的应用图标，`logos.json` 里的 `from` 写明出处。描出来的图形比原版矢量粗糙一些，拿到官方 SVG 后应该换掉。
- logo 是各公司的商标，按各家的品牌规范使用，只用来指代对应的产品，不要改形状、不要拿来表示别的东西。

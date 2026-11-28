---
name: deernova-material
description: Deernova 的素材，都在 npm 包 @deernova/material 里：线性图标（@deernova/material/icons，每个都对应一个 SF Symbol）、AI 加载动效（@deernova/material/loaders：思考、深度思考、搜索、读取、写入、运行工具和普通加载）和 logo（@deernova/material/logos：AI 模型与 AI 产品一套、常用应用与公司一套、PPT、PDF、图片这类文件类型一套，各有浅色、深色、单色三个 SVG）。在 Deernova 的应用或网站里放图标、做加载动效、显示模型或第三方应用的 logo、给附件和文件标出格式，或者往包里加图标和 logo 时使用：有哪些、叫什么、怎么安装、怎么引用，Web 和 SwiftUI 分别怎么写。尺寸、颜色和放在哪个组件里以 deernova-style 为准。
---

# Deernova 素材

界面上现成画好的部分：图标、加载动效和 logo。这份 skill 管有哪些、叫什么、怎么引用；它们在界面上多大、什么颜色、放在哪里，以 deernova-style 为准。

## 和 deernova-style 的分工

- style 管界面：图标多大（`icon-size-*`）、什么颜色、什么时候显示加载状态、每个组件里放哪个图标。material 管素材本身：名单、npm 包、引用写法、怎么加新的。
- 两个一起装。尺寸和描边的变量（`icon-size-*`、`icon-stroke`）和 `.dn-icon` 类在 style 的 `tokens.css` 和[图标](../deernova-style/references/foundations/iconography.md)里，这里不定义新的数值。
- 两边说法不一致时，以 style 为准，并告诉用户哪里不一致。

## 素材

| 素材 | 引用 | 读 |
| --- | --- | --- |
| 图标 | `@deernova/material/icons` | [图标](references/icons.md)：全部名字和用途、对应的 SF Symbol、Web 和 SwiftUI 写法 |
| 加载动效 | `@deernova/material/loaders` | [加载动效](references/loaders.md)：七种动效各表示什么、怎么停下、Web 和 SwiftUI 写法 |
| Logo | `@deernova/material/logos/<套>/<id>.svg` | [Logo](references/logos.md)：品牌 logo 和文件类型，什么时候用、用哪个文件、多大、全部 logo 的 id |

素材和这份 skill 在同一个 npm 包 `@deernova/material` 里：`npx @deernova/material install` 装 skill，`npm install @deernova/material` 装素材。安装到项目里的 skill 文件夹只有说明，不带素材文件；只能交一个独立 HTML 文件时，把要用的 SVG 内联进页面。SwiftUI 用 SF Symbols，加载动效照着包里的公式画，logo 的 SVG 放进 Asset Catalog。

## 总则

1. **只用包里的。** 图标不混用其他图标库，也不手画路径；加载状态不自己写转圈；logo 不从网上另找图片。缺了就按包里 README 的步骤加进包里，再用。
2. **一个意思一个素材。** 删除永远是 `trash`，关闭永远是 `close`；同一个图标也不表示两件事。AI 正在做什么，用对应的那一种加载动效。
3. **跟随文字的颜色。** 图标、动效和单色 logo 都用 `currentColor`，颜色由所在位置的文字决定。彩色 logo 只给需要一眼认出品牌的地方。
4. **不当装饰。** 不给图标和 logo 加彩色底块、光晕或圆框；不拿图标、logo 填空白；不用 emoji、星星或魔法棒表示 AI。

## 工作流程

1. **先看项目。** Web 项目装 `@deernova/material`；SwiftUI 项目不装包，图标用 SF Symbols。
2. **按用途找名字。** 在对应的参考文件里按用途查，名字照抄，不要猜。名单里没有的，先找意思最近的；确实没有，按包里 README 的步骤加。
3. **尺寸和颜色按 style。** 图标和 logo 的尺寸用 `icon-size-*`，颜色继承文字，具体到每个组件见 style 的组件说明。
4. **检查。** 用到的名字都在名单里；只有图标的按钮有无障碍标签；logo 旁边没有名字时有替代文字；浅色和深色主题各看一次；开启「减弱动态效果」时动效是静止的。

## 不要

- 混用其他图标库，或者手画 SVG 路径；用 emoji 当图标。
- 把一个图标用在两种意思上，或者同一个意思在不同地方用不同图标。
- 在按钮、列表或普通页面加载里用 `spinner` 以外的曲线动效；思考结束时直接删掉动效，不调用 `stop()`。
- 用 `<img>` 引用单色 logo 还指望它跟随文字颜色（`<img>` 里的 `currentColor` 是黑色）。
- 改 logo 的形状、比例或颜色；拿 logo 表示它指代的产品以外的东西。

## 版本与更新

通过 `npx @deernova/material` 安装时，同一目录下的 `manifest.json` 记录版本和内容哈希；更新运行 `npx @deernova/material@latest update`。不要直接修改安装后的文件，源文件在 deernova 仓库的 `skills/deernova-material/`。

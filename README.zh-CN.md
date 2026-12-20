# Deernova

[English](README.md) · **简体中文**

Deernova 的设计仓库——一套写给 AI agent 读的界面设计体系，不是组件库。

[中文官网](https://deernova.me/zh/) · [English Site](https://deernova.me) · [Style 规范](https://deernova.me/zh/guide.html) · [Page 布局](https://deernova.me/zh/page.html) · [Material 素材](https://deernova.me/zh/material.html)

<p align="center">
  <img src="docs/preview-compare.png" alt="同一段需求用和不用 Deernova 生成的 AI 工作区对比" width="100%" />
</p>

## 这是什么

目前包含三个 npm 包：`@deernova/style`（设计语言）、`@deernova/page`（页面布局）和 `@deernova/material`（素材：图标、加载动效、AI logo、App logo 和文件类型 logo，以及告诉 agent 怎么用它们的 skill）。

`@deernova/style` 和 `@deernova/page` 是写给 AI agent 读的 skill。agent 在你的项目里写界面时参考它们，用项目现有的技术栈实现 Deernova 的风格，**不会往项目里加任何运行时依赖、样式文件或业务代码**。

一句话：黑、白、灰为底，朱砂只表示 AI 正在做事，靛青只给链接和引用；内容放在不透明的纸面上，原生端的操作层用系统 Liquid Glass，Web 应用用不透明平面加 1px 线；界面和 AI 回答用系统无衬线，衬线只给大标题和长文；桌面端的骨架和密度参照 Claude 桌面端，iOS、iPadOS 和触屏给手指留足位置，官网和文档更舒展。

## 三个包

| 包名 | 用途 |
| --- | --- |
| [`@deernova/style`](packages/style/README.md) | 设计语言 skill、设计变量（`tokens.json` 生成的 CSS / Tailwind / SwiftUI 变量）、组件规格、场景规则与 `check-ui` 验收脚本 |
| [`@deernova/page`](packages/page/README.md) | 页面布局 skill：一种页面有哪些区块、按什么顺序排、哪些不放、窄屏怎么变（需配合 `@deernova/style` 0.5.0+） |
| [`@deernova/material`](packages/material/README.zh-CN.md) | 90 个 24×24 线性图标（对应 SF Symbol）、7 种数学曲线 AI 加载动效、浅色/深色/单色三套 Logo，以及配套使用 skill |

## 在项目里使用

需要 Node.js 22+。

**装进项目**：在项目根目录运行。skill 跟着仓库走，团队共用，每个项目可以停在自己的版本上。

```sh
# 写入 .agents/skills/（默认）
npx @deernova/style@latest install
npx @deernova/page@latest install
npx @deernova/material@latest install

# Claude Code：写入 .claude/skills/
npx @deernova/style@latest install --agent claude
npx @deernova/page@latest install --agent claude
npx @deernova/material@latest install --agent claude

# 安装简体中文版 skill（默认安装英文版）
npx @deernova/style@latest install --lang zh
npx @deernova/page@latest install --lang zh
npx @deernova/material@latest install --lang zh
```

**装到全局**：装到用户目录，所有项目都能用。

```sh
# Claude Code：写入 ~/.claude/skills/
npx @deernova/style@latest install --global --agent claude
npx @deernova/page@latest install --global --agent claude
npx @deernova/material@latest install --global --agent claude

# Codex：写入 $CODEX_HOME/skills/（默认 ~/.codex）
npx @deernova/style@latest install --global
npx @deernova/page@latest install --global
npx @deernova/material@latest install --global
```

**更新与检查**：

```sh
npx @deernova/style@latest update   # 更新到最新版本（安装时加了 --agent / --global 的，这里也加上）
npx @deernova/style@latest doctor   # 检查是否安装、是否被改过、是否最新
```

然后直接告诉 agent：「参考 `deernova-style`、`deernova-page` 和 `deernova-material`，给这个应用做一个设置页。」

- `--lang en|zh` 选择 skill 语言（默认 `en`，加 `--lang zh` 安装中文版；`update` 自动沿用已安装语言，`doctor` 会显示当前语言）。
- `--agent agents|codex|claude` 选择写入 `.agents/skills`、`.codex/skills` 或 `.claude/skills`；`--repo <path>` 指定其他仓库；`--dir <skills-parent>` 写到自定义目录；`--global` 装到用户目录（默认 `$CODEX_HOME/skills`）。`--repo`、`--dir`、`--global` 只能选一个。
- 更新是手动执行的。安装后的文件被改过时，CLI 拒绝覆盖；加 `--force` 会先备份再替换。
- Web 项目如需直接引用图标、动效和 Logo 资源，可额外安装：`npm install @deernova/material`。
- 不想用 npm 时，也可以直接把 `skills/` 下对应的文件夹复制到项目的 skill 目录里。

## 仓库里有什么

| 路径 | 内容 |
| --- | --- |
| `skills/deernova-style/` | **skill 本体，也是规范的唯一来源。** `SKILL.md` 是入口；`references/` 分成 `foundations/`、`components/`、`scenes/` 以及变量表和审查清单；`assets/` 是 `tokens.json` 和由它生成的 `tokens.css`、`tailwind.css`、`DeernovaTokens.swift` 及效果截图 |
| `skills/deernova-page/` | 页面布局 skill：每种页面的区块顺序、取舍与窄屏适配，数值和组件都引用 style |
| `skills/deernova-material/` | 素材 skill（英文版）：图标名单与对应 SF Symbol、加载动效与 Logo 的用法和全部 id |
| `skills-zh/` | 三个 skill 的简体中文 Markdown 镜像（与 `skills/` 共用 tokens、资源和脚本） |
| `packages/style/` | npm 包 `@deernova/style` 及共用 skill 安装 CLI |
| `packages/page/` | npm 包 `@deernova/page` |
| `packages/material/` | npm 包 `@deernova/material`（SVG 图标、数学曲线加载动效、三套 Logo 与 skill） |
| `apps/website/` | 官网与规范页（`index.html`、`guide.html`、`page.html`、`material.html`），色卡、字阶、活组件样例和尺寸表都从 skill 生成 |
| `evals/` | 效果验证：同一段需求用和不用 Deernova 各做一遍，截图和规则检查放在 `runs/` 下 |
| `art/` | 首页麋鹿原始插画与离线烘焙脚本，以及截图源页面 |
| `scripts/` 与 `tests/` | token 生成、网站与 npm 包构建、视觉验收脚本和自动化测试 |
| `reviews/` | 当前验收结果、截图，以及单独保留的历史记录 |
| `archive/Paperlight/` | 最初的设计稿资料，只做留档，不参与构建；现行规范和它的异同见 [ARCHITECTURE.md](ARCHITECTURE.md) |

## 修改规范与本地开发

需要 Node.js 22.12.0 以上。

```sh
npm install
npm run dev          # Vite 开发服务，默认 http://localhost:4173（含 /lab.html 样板页）
npm run preview      # 构建网站并预览静态产物，不监听修改
npm run tokens       # 从 tokens.json 重新生成 CSS、Tailwind、Swift、变量表和文档尺寸表
npm run screens      # 用本机 Chrome 把 art/screens/ 渲染成 skill 里的浅/深色截图
npm run check:ui -- <文件或网址>  # 无头 Chrome 验收控件对齐、间距、点击区和横向滚动
npm run build        # 构建网站（dist/）和 npm 包里的 skill
npm test             # 构建并运行全部测试
npm run pack         # 在 releases/ 生成 npm 包，不发布
```

- **改规则**：编辑 `skills/`（英文）和 `skills-zh/`（中文）里的 Markdown。`SKILL.md` 只放每次都要用到的核心规则，细节放进 `references/`。
- **改变量**：编辑 `skills/deernova-style/assets/tokens.json`，再运行 `npm run tokens` 同步双语生成文件（测试会校验一致性）。尺寸 token 按三种密度（`desktop`、`touch`、`comfortable`）取值，名字里不写平台。
- **开发服务**：CSS 保存后热更新；规范 Markdown 和 `tokens.json` 修改会实时刷新规范页。默认端口 4173 被占用时可加 `-- --port 4174`。首页动画支持 `?t=24.5` 固定时刻、`?halftone=0` 查看灰度原图。
- 架构和改动边界见 [ARCHITECTURE.md](ARCHITECTURE.md)，当前验证结果见 [验收记录](reviews/verification.md)。

## 致谢与参考

感谢以下开源项目与设计参考给 Deernova 带来的启发与素材支持：

- **[math-curve-loaders](https://github.com/Paidax01/math-curve-loaders)**：`@deernova/material/loaders`「让一笔单色线条沿数学曲线运动」的思路受此项目启发（曲线参数、单笔变细绘制与代码均为独立实现）。
- **[Lucide](https://github.com/lucide-icons/lucide)**（ISC，见 [`LICENSE-LUCIDE`](packages/material/LICENSE-LUCIDE)）：几个方向图标（`chevron-*`、`expand`、`collapse`）的几何参考。
- **[LobeHub Icons](https://github.com/lobehub/lobe-icons)**（MIT，见 [`LICENSE-LOBEHUB`](packages/material/LICENSE-LOBEHUB)）：`@deernova/material` 中 AI 模型与产品 Logo 及部分应用 Logo 的默认来源。
- **[Simple Icons](https://github.com/simple-icons/simple-icons)**（CC0）：应用单色 Logo 与品牌色来源。
- **[SVG Logos](https://github.com/gilbarbara/logos)**（`@iconify-json/logos`，CC0）：多色应用 Logo 来源。
- **[思源宋体 Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC)**（SIL OFL）：官网大标题中文字体子集。
- **设计参考**：桌面端骨架与密度实测对标 **Claude 桌面端（Code）**；Apple 端原生交互层与图标命名遵循 **Apple Human Interface Guidelines**（Liquid Glass 与 SF Symbols）。

## 许可

Deernova 原创的规范、skill、加载动效、文件类型图标及网站代码采用 [MIT License](packages/material/LICENSE)。第三方图标、Logo 与字体分别保留其原有开源许可与商标归属（详见 [`packages/material/README.zh-CN.md`](packages/material/README.zh-CN.md#来源和许可)）。

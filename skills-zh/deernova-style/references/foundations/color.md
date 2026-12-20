# 颜色

黑白中性灰为底靠明暗对比，加两种专色——朱砂 `brand`（AI 正在做事）与靛青 `link`（可点过去）——和状态色。深浅双主题语义 token 均已验算对比度（[设计变量](../tokens.md)）。

## 三层

1. **原始色板**（`gray-96`、`teal-27`……，数字为 HSL 亮度）：仅 `tokens.json` 内部用，代码不用。
2. **语义颜色**（`canvas`、`ink`、`line`……）：代码唯一使用层，随主题切换。
3. **组件**：语义组合（如主按钮 = `accent` + `on-accent`）。

灰阶全为中性灰。

## 纸面

由下至上：`canvas`（窗口、Web 应用内容）→ `surface`（侧边栏、卡片）→ `surface-raised`（Composer、用户气泡、弹出层）。普通输入框、代码块、展开详情用 `surface-sunken`，聚焦或展开不变（[文本框](../components/text-field.md)）。

- 侧边栏（`surface`）比 `canvas` 亮一层，中间一条 `stroke-line`。
- 用户气泡用 `surface-raised`；AI 回答直接排在 `canvas` 上。
- 相邻纸面靠亮度差与 1px 线区分，不靠阴影。
- 纸面纯色，不铺网格、点阵、噪点、纸纹、渐变；主视觉只进登录页与官网首屏（[接入自家品牌](brand.md)）。

## 文字

- 正文标题 `ink`，次要 `ink-secondary`，占位符/时间戳/计数 `ink-tertiary`，四纸面均 >= 4.5:1。
- 正文链接 `link` 配 1px 下划线（40% `link`，下偏 3px），悬停变实。导航、侧边栏、菜单、面包屑用墨色无下划线。
- 禁用 `opacity` 调淡文字，直接选文字 token。

## 线条

`line` 用于装饰分隔与卡片描边；`line-control` 用于控件边界、拖拽条、链接下划线（>= 3:1）。输入框用浅灰底配 `line` 浅线，不用深色 `line-control`。

## 强调

- `accent` = `ink`（主按钮、选中指示）；文字 `on-accent`（深色主题为黑，勿写死白）。
- 浅灰强调底 `accent-soft` 配 `ink`。
- 聚焦不换色、无焦点环。

## 专色

**朱砂 `brand`：AI 正在做事。** 非产品品牌色（[接入自家品牌](brand.md)）。

- 用于活跃加载动效、状态行（「生成中」「思考中」「正在运行 npm test」）、生成光标及 Deernova 标志。
- AI 停下后即退为状态色或墨色。
- 不做按钮、不铺大底色、不用在用户内容上；`brand-soft` 仅少量标出 AI 改写段。

**靛青 `link`：可点过去。**

- 用于正文链接及内嵌引用（产物、文件、`@` 提及：`link` 字配 `link-soft` 底）。
- 不用于按钮、侧边栏当前项、选中行、分段控件（用 `fill-selected` 与墨色）。

## 状态色

`success`（青绿）、`warning`（赭黄）、`danger`（莓红）、`info`（蓝）配 `-soft` 底，仅表结果：

- 用于状态标签、横幅与状态图标（`success` 勾、`danger` 叉/三角、`warning` 警）；不作装饰或给普通图标上色。
- 必配图标或文字；`success` 偏青以便色弱用户与 `danger` 区分。
- 网页开关墨色轨配 `on-accent` 圆钮；原生开关圆钮固定为白，轨用 `success`。

## 交互底色

`fill-hover`（悬停）与 `fill-selected`（选中）为半透明黑/白，适用于任意纸面上的列表行、侧边栏项、次按钮、文字按钮（`fill-selected` 明显强于悬停，[交互状态](states.md)）。

## 仅网页

`glass-fill`、`glass-stroke`、`shadow-glass` 仅用于官网与文档页眉。Web 应用不用玻璃；原生用系统玻璃。

## 不要

- 应用纸面、侧边栏、卡片铺底纹或渐变。
- 在两专色与状态色外加色、渐变、彩色图标底块或给普通图标上色。
- 朱砂进按钮、背景或 AI 停止后界面（除 `deernova.` 句点）。
- 靛青进主按钮、选中项、侧边栏当前项或导航。
- 写死十六进制、用 `opacity` 调淡文字、仅靠颜色表状态。

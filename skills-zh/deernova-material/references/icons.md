# 图标

`@deernova/material/icons`：24×24 网格、1.75 描边、圆头圆角、无填充、`currentColor`。尺寸与颜色见[图标](../../deernova-style/references/foundations/iconography.md)。

## 用哪套

- **Web：** 只用 `@deernova/material/icons`。
- **原生：** SF Symbols；「自定义 Symbol」从包内 SVG 导出进 Asset Catalog（导出前用文字）。
- `thinking` 即 `thinking` 动效停下形态（[加载动效](loaders.md)）。

## 名字怎么选

- 一意一图：`trash`、`close`、`chevron-down`。
- 状态：`success`、`warning`、`error`、`info`（原生实心、Web 线性）。
- 等待确认用 `waiting`（无动效），跳过用 `skipped`。
- 停止：`stop` 打断回答，`stop-circle` 终止会话/任务/智能体，`pause` 可恢复。
- 不用星星、魔法棒表示 AI；用「AI」组。

## 图标名单

<!-- tokens:icons -->
**导航**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `sidebar` | 侧边栏开关 | `sidebar.left` |
| `new-chat` | 新对话 | `square.and.pencil` |
| `search` | 搜索 | `magnifyingglass` |
| `home` | 首页 | `house` |
| `folder` | 文件夹 | `folder` |
| `history` | 历史 | `clock.arrow.circlepath` |
| `settings` | 设置 | `gearshape` |
| `more` | 更多 | `ellipsis` |
| `back` | 返回 | `chevron.backward` |
| `close` | 关闭 | `xmark` |

**方向与展开**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `chevron-down` | 向下 | `chevron.down` |
| `chevron-right` | 向右 | `chevron.right` |
| `chevron-up` | 向上 | `chevron.up` |
| `expand` | 展开 | `arrow.up.left.and.arrow.down.right` |
| `collapse` | 收起 | `arrow.down.right.and.arrow.up.left` |
| `external` | 在新窗口打开 | `arrow.up.right.square` |
| `chevron-left` | 向左 | `chevron.left` |
| `arrow-down` | 向下箭头 | `arrow.down` |
| `arrow-right` | 向右箭头 | `arrow.right` |

**通用操作**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `plus` | 添加 | `plus` |
| `copy` | 复制 | `doc.on.doc` |
| `check` | 完成 | `checkmark` |
| `edit` | 编辑 | `pencil` |
| `trash` | 删除 | `trash` |
| `undo` | 撤销 | `arrow.uturn.backward` |
| `download` | 下载 | `arrow.down.to.line` |
| `upload` | 上传 | `arrow.up.to.line` |
| `share` | 分享 | `square.and.arrow.up` |
| `link` | 链接 | `link` |
| `pin` | 固定 | `pin` |
| `filter` | 筛选 | `line.3.horizontal.decrease` |
| `eye` | 显示 | `eye` |
| `eye-off` | 隐藏 | `eye.slash` |
| `minus` | 减去 | `minus` |
| `options` | 选项 | `slider.horizontal.3` |
| `star` | 收藏 | `star` |

**内容与文件**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `file` | 文件 | `doc` |
| `document` | 文档 | `doc.text` |
| `image` | 图片 | `photo` |
| `code` | 代码 | `chevron.left.forwardslash.chevron.right` |
| `table` | 表格 | `tablecells` |
| `attach` | 附件 | `paperclip` |
| `web` | 网页 | `globe` |
| `terminal` | 终端 | `apple.terminal` |
| `list` | 列表 | `list.bullet` |
| `chat` | 对话 | `bubble.left` |
| `mail` | 邮件 | `envelope` |
| `changes` | 改动 | `plus.forwardslash.minus` |

**AI**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `thinking` | 思考 | 自定义 Symbol（待导出） |
| `tool` | 工具调用 | `wrench.adjustable` |
| `delegate` | 委派 | 自定义 Symbol（待导出） |
| `model` | 模型 | `cube` |
| `context` | 上下文 | 自定义 Symbol（待导出） |
| `permission` | 权限 | `checkmark.shield` |
| `artifact` | 产物 | `macwindow` |
| `mention` | @ 提及 | `at` |
| `command` | / 命令 | 自定义 Symbol（待导出） |
| `voice` | 语音 | `mic` |
| `send` | 发送 | `arrow.up` |
| `stop` | 停止生成 | `stop` |
| `stop-circle` | 终止会话 | `stop.circle` |
| `regenerate` | 重新生成 | `arrow.clockwise` |
| `branch` | 分支 | `arrow.triangle.branch` |
| `question` | 提问 | `questionmark.circle` |

**反馈与状态**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `success` | 成功 | `checkmark.circle.fill` |
| `warning` | 警告 | `exclamationmark.triangle.fill` |
| `error` | 错误 | `xmark.circle.fill` |
| `info` | 提示 | `info.circle.fill` |
| `waiting` | 等待确认 | `pause.circle` |
| `skipped` | 已跳过 | `nosign` |
| `bell` | 通知 | `bell` |
| `thumbs-up` | 赞 | `hand.thumbsup` |
| `thumbs-down` | 踩 | `hand.thumbsdown` |
| `user` | 用户 | `person` |
| `pause` | 暂停 | `pause` |
| `cloud` | 同步 | `icloud` |

**社交与媒体**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `heart` | 喜欢 | `heart` |
| `repost` | 转发 | `arrow.2.squarepath` |
| `bookmark` | 收藏 | `bookmark` |
| `play` | 播放 | `play` |
| `volume` | 有声 | `speaker.wave.2` |
| `mute` | 静音 | `speaker.slash` |

**工作**

| 名字 | 用途 | SF Symbols |
| --- | --- | --- |
| `calendar` | 日历 | `calendar` |
| `board` | 看板 | `square.split.3x1` |
| `team` | 成员 | `person.2` |
| `card` | 付款方式 | `creditcard` |
| `receipt` | 发票 | `doc.text` |
| `grip` | 拖动 | `line.3.horizontal` |
| `comment` | 评论 | `text.bubble` |
| `template` | 模板 | `rectangle.3.group` |
<!-- /tokens -->

## Web

```sh
npm install @deernova/material
```

内联 `@deernova/material/icons/sprite.svg` 后用 `#dn-<名字>`：

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

或用 `svg()`（纯图标按钮传 `label`）：

```js
import { svg } from '@deernova/material/icons';
button.innerHTML = svg('send', { label: '发送' });
```

单文件：`@deernova/material/icons/svg/<名字>.svg`；独立 HTML 内联所需 `<symbol>`。`.dn-icon` 控尺寸描边，不写死 `width`、`stroke`。

## SwiftUI

```swift
Image(systemName: "magnifyingglass")                       // 带文字
Button("搜索", systemImage: "magnifyingglass") { }          // 纯图标
    .labelStyle(.iconOnly)
```

照抄 SF Symbol 名；自定义 Symbol 导出后用 `Image("thinking")`。

## 加图标

按 `@deernova/material` README：24×24、基本形状、无颜色描边，登记于 `icons.json`。

## 不要

- 混用图标库、手画路径或用 emoji。
- 在 SVG 写死颜色、尺寸或描边。
- 加彩色底块或圆框。

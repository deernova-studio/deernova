# 图标

`@deernova/material/icons`：AI 应用和内容类应用常用的线性图标，24×24 网格、1.75 描边、圆头圆角、无填充，颜色跟随文字。多大、什么颜色见 style 的[图标](../../deernova-style/references/foundations/iconography.md)。

## 用哪套

- **Web：`@deernova/material/icons`。** 不混用其他图标库，也不手画路径。
- **原生：SF Symbols。** 和系统保持一致。每个 Web 图标在下面的名单里都有对应的 SF Symbol；标「自定义 Symbol」的几个系统里没有，用包里的 SVG 导出成自定义 Symbol，导出前暂时用文字代替。
- **图标和加载动效是一套**：`thinking` 图标就是 `thinking` 加载动效停下的样子，见[加载动效](loaders.md)。

## 名字怎么选

- 一个意思只用一个图标：删除永远是 `trash`，关闭永远是 `close`，展开下拉永远是 `chevron-down`；同一个图标也不表示两件事。
- 状态图标固定：成功 `success`、警告 `warning`、错误 `error`、提示 `info`。原生端用对应的实心 SF Symbol，Web 用同样形状的线性图标。
- 等待用户确认时用 `waiting`，不放加载动效；被跳过的步骤用 `skipped`。
- 停止分两种：打断这一次回答用 `stop`（Composer 里发送按钮的位置）；终止整个会话、任务或后台运行的智能体用 `stop-circle`。暂停之后还能继续的用 `pause`。
- 不用星星、魔法棒、闪光这类符号表示 AI；AI 的动作用下面「AI」一组里的图标。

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

页面里图标多时，内联一次 `@deernova/material/icons/sprite.svg`，之后按名字引用，名字前加 `dn-`：

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

也可以用包里的函数直接生成一个内联图标；只有图标的按钮给 `label`，旁边已经有文字时不给：

```js
import { svg } from '@deernova/material/icons';
button.innerHTML = svg('send', { label: '发送' });
```

单个文件在 `@deernova/material/icons/svg/<名字>.svg`。只能交一个独立 HTML 文件时，把 `sprite.svg` 里用到的 `symbol` 内联进页面，写法同上。尺寸和描边由 style 的 `.dn-icon` 类控制，不在 SVG 上写 `width`、`stroke`。

## SwiftUI

```swift
Image(systemName: "magnifyingglass")                       // 旁边有文字
Button("搜索", systemImage: "magnifyingglass") { }          // 只有图标的按钮
    .labelStyle(.iconOnly)
```

名单里的 SF Symbol 名字照抄。自定义 Symbol 导出后放进 Asset Catalog，用 `Image("thinking")`，和系统 Symbol 一样跟随字号和颜色。

## 加图标

缺图标时加进包里再用，步骤见 `@deernova/material` 的 README：画在 24×24 网格上、只用基本形状、不写颜色和描边，在 `icons.json` 里登记名字、用途、来源和对应的 SF Symbol。

## 不要

- 混用其他图标库；手画 SVG 路径；用 emoji 当图标。
- 在 SVG 上写死颜色、尺寸或描边。
- 给图标加彩色底块或圆框。

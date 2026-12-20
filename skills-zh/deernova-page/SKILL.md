---
name: deernova-page
description: Deernova 页面布局规范：各页面的区块构成、排列顺序、必选/可选与窄屏/空状态处理，涵盖 AI 系统、中台、信息展示、文档知识库、社区内容、官网文档与通用页。只排产品已有功能，样式、令牌与组件以 deernova-style 为准。
---

# Deernova Page

一页里放什么、按什么顺序排、哪些不放。

## 先读这三条

1. **只排版，不改产品。** 本 skill 只管已有功能在页面里的摆放；默认页、导航顺序、路由、接口、业务规则及增删入口不归这里管，遇到先按现状做并在汇报里列成「需要确认」，见 [deernova-style](../deernova-style/SKILL.md#管什么不管什么)。
2. **「必须」指产品有该功能时才放。** 区块表的「必须」不代表要补接口或造数据；没有的功能不放，产品原有但模板未列的功能照常保留。
3. **规则和示例分开看。** 区块表、加粗条目和「不要」是规则；各端示例只是其中一种做法，随真实数据调整。占位词（「Acme」「山间工作室」、`example.com`）与 Deernova 品牌元素按[接入自家品牌](../deernova-style/references/foundations/brand.md)替换。

## 和 deernova-style 的分工

- style 管外观（颜色、字体、尺寸、组件）；page 管区块构成与顺序。
- 先按 style 定场景和密度。page 不定义新变量和组件；示例 CSS 只写布局骨架（分栏、栏宽、区块间距）并全用 style 变量。
- 官网页面（[主页](references/pages/home.md)、[文档页](references/pages/docs.md)、[博客页](references/pages/blog.md)）共用主页的页眉页脚与 `--font-display` 标题。
- 图标、加载动效与 logo 引用见 [deernova-material](../deernova-material/SKILL.md)；冲突时以 style 为准。

## 几页共用的写法

下列 class 在一页定义、多页复用，复制示例时连同所在页面的 CSS 一起带走：

| class | 所在页面 | 用途 |
| --- | --- | --- |
| `dn-rows*` | [列表页](references/pages/list.md) | 单栏列表行（标题、最多两行备注、行尾值） |
| `dn-props` | [详情页](references/pages/detail.md) | 属性表：左名称、右值 |
| `dn-editor*`、`dn-doc`、`dn-save-state` | [文档编辑页](references/pages/editor.md) | 文档正文栏、标题正文样式、「已保存」 |
| `dn-entry*`、`dn-feed-compose` | [图文信息流](references/pages/feed.md) | 帖子条目与写帖框 |
| `dn-site*`、`dn-hero*` | [主页](references/pages/home.md) | 官网页眉、字标与首屏 |
| `dn-tile*` | [卡片页](references/pages/cards.md) | 缩略图卡片 |
| `dn-kpi*` | [数据概览页](references/pages/dashboard.md) | 关键数字 |
| `dn-article*` | [博客页](references/pages/blog.md) | 长文标题与正文 |
| `dn-settings-nav` | [设置页](references/pages/settings.md) | 左侧分类栏 |
| `dn-agent-state` | [AI 任务页](references/pages/task.md) | 智能体运行状态 |
| `dn-ws-path` | [工作区与页面树](references/pages/workspace.md) | 顶栏页面路径 |

## 页面

每份文档分共用区块、网页、Mac 应用、iPhone 应用（纯浏览器页仅网页）。应用外框见 [Web 应用场景](../deernova-style/references/scenes/web.md)；iPad 用 Mac 结构与触控尺寸。

### AI 系统
| 页面 | 什么时候用 |
| --- | --- |
| [AI 对话页](references/pages/chat.md) | 来回对话：新对话首页、进行中对话、产物预览 |
| [AI 任务页](references/pages/task.md) | 独立多分钟任务：任务列表、过程、确认和改动 |
| [智能体列表](references/pages/agents.md) | 多个智能体总入口：状态、新建和复制 |
| [智能体配置](references/pages/agent-settings.md) | 分类配置指令、模型、资料、工具、权限、定时与试用 |
| [用量](references/pages/usage.md) | token、对话、任务、费用、额度进度、热力图、按智能体拆分 |
| [资料库](references/pages/knowledge.md) | 可读文件、文件夹与数据源：同步状态、使用方、检索试试 |
| [工具与连接](references/pages/connections.md) | 外部服务、账户、操作权限上限、重新授权 |

### 中台
| 页面 | 什么时候用 |
| --- | --- |
| [列表页](references/pages/list.md) | 浏览并逐条处理笔记、邮件、任务或订单 |
| [详情页](references/pages/detail.md) | 整页查看和编辑单条记录 |
| [表单与多步向导](references/pages/wizard.md) | 多步新建或填报，自动存草稿并确认 |
| [看板](references/pages/board.md) | 按进度分列拖拽卡片 |
| [日历](references/pages/calendar.md) | 一周安排与空位排期 |
| [数据概览页](references/pages/dashboard.md) | 经营、使用或进度的关键数字 |
| [设置页](references/pages/settings.md) | 账户、通知与外观偏好 |
| [成员与权限](references/pages/members.md) | 成员、邀请、改角色与移除 |
| [账单与订阅](references/pages/billing.md) | 下次扣费、付款方式、发票与换方案 |

### 信息展示
| 页面 | 什么时候用 |
| --- | --- |
| [卡片页](references/pages/cards.md) | 缩略图为主的浏览：文档、设计稿、模板 |
| [图片库与查看器](references/pages/gallery.md) | 图片网格与全屏查看 |
| [分享只读页](references/pages/share.md) | 公开分享链接打开的只读页 |

### 文档与知识库
| 页面 | 什么时候用 |
| --- | --- |
| [工作区与页面树](references/pages/workspace.md) | 文档外壳：页面树、收藏、工作区首页 |
| [文档编辑页](references/pages/editor.md) | 撰写笔记或文档 |
| [块编辑](references/pages/blocks.md) | 块插入、移动、转换与各类块样式 |
| [数据库](references/pages/database.md) | 文档内数据表（表格、看板、日历视图） |
| [协作与评论](references/pages/collab.md) | 在线头像、光标、划词评论与评论栏 |
| [版本历史](references/pages/history.md) | 改动记录、差异标注与版本恢复 |
| [分享与权限](references/pages/sharing.md) | 分享面板：权限、邀请、公开链接 |
| [模板库](references/pages/templates.md) | 预览并选用团队或内置模板 |

### 社区与内容
| 页面 | 什么时候用 |
| --- | --- |
| [图文信息流](references/pages/feed.md) | 连续浏览短内容与互动操作 |
| [短视频流](references/pages/video-feed.md) | 全屏竖屏视频上下滑切换与评论 |
| [个人主页](references/pages/profile.md) | 作者信息、作品列表、关注或编辑资料 |
| [通知](references/pages/notifications.md) | 回复、提及、转发、喜欢与关注 |
| [帖子详情](references/pages/post.md) | 上文、主帖与回复串 |
| [私信](references/pages/messages.md) | 会话列表、气泡、已读与消息请求 |

### 官网与文档
| 页面 | 什么时候用 |
| --- | --- |
| [主页](references/pages/home.md) | 官网首页 |
| [文档页](references/pages/docs.md) | 产品文档、帮助中心、开发指南 |
| [博客页](references/pages/blog.md) | 文章列表与单篇文章 |
| [更新记录](references/pages/changelog.md) | 按版本记录更新 |
| [定价](references/pages/pricing.md) | 方案、价格与对比 |

### 通用
| 页面 | 什么时候用 |
| --- | --- |
| [登录与首次打开](references/pages/sign-in.md) | 登录、注册、找回与首次工作区 |
| [搜索结果页](references/pages/search.md) | 全局搜索结果 |
| [整页错误](references/pages/error.md) | 404、无权限、出错、离线、维护、版本过旧 |

## 容易混的页面怎么选

按主要任务选，不要拼凑两页：

| 拿不准的两种 | 问 | 选 |
| --- | --- | --- |
| [AI 任务页](references/pages/task.md) 还是[智能体列表](references/pages/agents.md) | 看单次执行（过程、结果、确认）还是看助手本身（对话、配置）？ | 看执行 → 任务页（定时用[长期运行的智能体](references/pages/task.md#长期运行的智能体)）；看助手 → 智能体列表 |
| [AI 对话页](references/pages/chat.md) 还是 AI 任务页 | 来回问答，还是交出去等结果？ | 来回问答 → 对话页；交出去等结果 → 任务页 |
| [智能体配置](references/pages/agent-settings.md) 还是[设置页](references/pages/settings.md) | 改单个智能体还是个人账户偏好？ | 智能体 → 智能体配置；账户 → 设置页 |
| [列表页](references/pages/list.md)、[卡片页](references/pages/cards.md)还是[看板](references/pages/board.md) | 靠标题、缩略图还是进度阶段识别？ | 标题 → 列表；缩略图 → 卡片；阶段 → 看板 |
| 列表页还是[详情页](references/pages/detail.md) | 连续处理多条还是专注编辑一条？ | 连续处理 → 列表；专注单条 → 详情页 |
| [数据概览页](references/pages/dashboard.md) 还是[用量](references/pages/usage.md) | 看业务指标还是 AI 额度与费用？ | 业务 → 数据概览；额度/费用 → 用量 |

## 工作流程

**区块表是参考，不是清单。** 改版时盘点并保留全部既有功能（创建弹窗、筛选、批量操作）。

1. 按 style 确定场景与密度。
2. 读最接近的页面文档（先共用区块再目标端），按顺序搭出区块。
3. 对照页面「不要」与 style 审查清单核查。
4. 汇报所选页面、刻意偏离与需确认行为；单处破例只改该处，见 [style 总则](../deernova-style/SKILL.md#管什么不管什么)。

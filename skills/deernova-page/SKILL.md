---
name: deernova-page
description: Deernova 的页面布局：一种页面由哪些区块组成、按什么顺序排、哪些必须有、哪些不要放、窄屏和空状态时怎么变。在 Deernova 的应用或网站里新建整页、调整页面结构或区块顺序时使用（只排产品已有的功能，不改导航、路由、接口和业务规则）；优化、重做、改版现有页面（包括用户只说「优化样式」「页面不好看」「显得廉价」）时也先用它对照页面结构，再用 deernova-style 改令牌和组件。包括应用里的 AI 对话页、AI 任务页（任务列表、过程、确认、改动）、智能体列表、智能体配置（分类导航、文档式指令、整体权限加例外、工具连接、触发、试用、发布）、用量（额度、热力图、按智能体）、资料库（同步状态、检索试试）、工具与连接（授权、权限上限）、列表页（列表加详情）、详情页、工作区与页面树、块编辑、数据库（多视图）、协作与评论、版本历史、分享与权限、模板库、表单与多步向导、看板、日历、成员与权限、账单与订阅、文档编辑页、卡片页（缩略图网格）、图片库与查看器、数据概览页、搜索结果页、设置页、登录与首次打开、分享出去的只读页、整页错误（404、无权限、离线），图文信息流、短视频流、帖子详情、个人主页、社区通知和私信，以及官网的主页、文档页、博客页、更新记录和定价页。页面按 AI 系统、中台、信息展示、文档与知识库、社区与内容、官网与文档、通用分组，每种页面分网页、Mac 应用和 iPhone 应用来写。颜色、字体、尺寸和组件写法以 deernova-style 为准。
---

# Deernova Page

一页里放什么、按什么顺序放、哪些不放。

## 先读这三条

1. **只排版，不改产品。** 这里管的是产品已有的功能在一页里怎么摆。默认打开哪一页、导航和菜单的项目和顺序、路由、接口和数据、业务规则、新增或去掉的操作入口，都不归这里管：碰到了先按现状做，在汇报里列成「需要确认」，等人确认。细则见 style 的[管什么，不管什么](../deernova-style/SKILL.md#管什么不管什么)。
2. **「必须」是指产品有这项功能时必须放、放在这里。** 区块表的「必须」一列不是要你去造：产品没有的功能、没有的数据（模型、30 天对话、最近使用这类统计），不为了凑区块去加接口、加入口；那一块不放，或者用产品已有的数据。反过来，产品有、模板里没有的功能照样保留。
3. **规则和示例分开看。** 页面文件里，区块表、以粗体开头的条目和「不要」是规则；「网页」「Mac 应用」「iPhone 应用」三节里的示例只是其中一种做法：列的选择、要不要前导标记、名字下面带不带说明、示例文字都跟着产品的真实数据走。条目里写了「可选」或「什么时候用」的，按条件判断，不要照抄示例。示例里的产品名「Acme」、工作区「山间工作室」、`example.com` 的邮箱是占位；麋鹿、网点插画和 `deernova.` 字标是 Deernova 自己的品牌。做别的产品时都换成它自己的，见 style 的[接入自家品牌](../deernova-style/references/foundations/brand.md)。

## 和 deernova-style 的分工

- style 管一个东西长什么样：颜色、字体、尺寸、组件。page 管一页里有哪些东西、怎么排。
- 先按 style 的总则和场景定好密度，再读这里。page 不定义新的数值和组件；页面里自己的 class 只管这一页的骨架，几页共用的见下面的「几页共用的写法」。每份页面文件的示例 CSS 只写页面骨架（分栏、栏宽、区块间距），全部引用 style 的变量；项目里换成自己的类名。
- 官网类页面（主页、文档页、博客页）共用[主页](references/pages/home.md)示例里的页眉和页脚：主页的页眉是浮在插画上的玻璃条，文档页和博客页用不带玻璃的那一种。三种页面的标题都用 `--font-display`（中文思源宋体）。
- 示例里的图标、加载动效和 logo 按名字引用，名字和引用写法见 [deernova-material](../deernova-material/SKILL.md)。
- 两边说法不一致时，以 style 为准，并告诉用户哪里不一致。

## 几页共用的写法

有些写法在一页里定义、在别的页面的示例里直接用。复制某一页的示例时，下表里的 class 要连同它所在页面的 CSS 一起拿：

| class | 写法在哪一页 | 是什么 |
| --- | --- | --- |
| `dn-rows*` | [列表页](references/pages/list.md) | 单栏列表的一行：标题、最多两行备注、行尾的值 |
| `dn-props` | [详情页](references/pages/detail.md) | 属性表：左边名字、右边值 |
| `dn-editor*`、`dn-doc`、`dn-save-state` | [文档编辑页](references/pages/editor.md) | 文档的正文栏、标题和正文样式、「已保存」 |
| `dn-entry*`、`dn-feed-compose` | [图文信息流](references/pages/feed.md) | 一条帖子：头像、作者、正文、操作，以及写帖框 |
| `dn-site*`、`dn-hero*` | [主页](references/pages/home.md) | 官网的页眉、字标和首屏 |
| `dn-tile*` | [卡片页](references/pages/cards.md) | 缩略图卡片 |
| `dn-kpi*` | [数据概览页](references/pages/dashboard.md) | 关键数字 |
| `dn-article*` | [博客页](references/pages/blog.md) | 长文的标题和正文 |
| `dn-settings-nav` | [设置页](references/pages/settings.md) | 左边的分类栏 |
| `dn-agent-state` | [AI 任务页](references/pages/task.md) | 智能体的运行状态 |
| `dn-ws-path` | [工作区与页面树](references/pages/workspace.md) | 顶栏里的页面路径 |

## 页面

按页面是做什么的分成七组。每份页面文件先写各端共用的区块，再分「网页」（HTML 和 CSS，包括窄屏和手机浏览器）、「Mac 应用」和「iPhone 应用」（SwiftUI）三节；只在浏览器里打开的页面只有网页一节。三端是同一个设计：区块、设计变量、组件和文案都相同，Mac 和 iPhone 两节只写外壳的不同。网页的示例大多只画内容区；放进应用里时，外面的侧边栏和顶栏按 style 的 [Web 应用场景](../deernova-style/references/scenes/web.md) 来，内容区按这里排。iPad 按 Mac 应用的结构、触控的尺寸来做。

### AI 系统

| 页面 | 什么时候用 |
| --- | --- |
| [AI 对话页](references/pages/chat.md) | 和 AI 来回对话：新对话首页、进行中的对话、产物预览 |
| [AI 任务页](references/pages/task.md) | AI 自己做一件要花几分钟的事：任务列表，以及一个任务的过程、确认和改动 |
| [智能体列表](references/pages/agents.md) | 有好几个智能体时的总入口：哪个在忙、哪个出错，新建和复制 |
| [智能体配置](references/pages/agent-settings.md) | 一个智能体的指令、模型、资料、工具、权限和触发，分类来看，边改边试，发布才生效 |
| [用量](references/pages/usage.md) | token、对话、任务和费用，额度还剩多少，每天的使用热力图，按智能体拆开 |
| [资料库](references/pages/knowledge.md) | 智能体能读的文件、文件夹和数据源：同步状态、谁在用、检索试试 |
| [工具与连接](references/pages/connections.md) | 接了哪些外部服务、用谁的账户、每个操作的权限上限、授权过期 |

### 中台

| 页面 | 什么时候用 |
| --- | --- |
| [列表页](references/pages/list.md) | 浏览一组同类条目、挑一条处理：笔记、邮件、任务、订单 |
| [详情页](references/pages/detail.md) | 打开一条记录整页地看和改 |
| [表单与多步向导](references/pages/wizard.md) | 新建一个东西或填一份申请；字段多时分几步，自动存草稿，最后确认 |
| [看板](references/pages/board.md) | 一组事情按进度排成几列，拖一张卡片到下一列：需求、工单、招聘 |
| [日历](references/pages/calendar.md) | 一周排了什么、哪里还空着，在空处放一件事 |
| [数据概览页](references/pages/dashboard.md) | 一眼看清几个关键数字的变化：经营、使用、进度 |
| [设置页](references/pages/settings.md) | 账户、通知、外观这类设置 |
| [成员与权限](references/pages/members.md) | 团队里有谁、各自能做什么：邀请、改角色、移除、待接受的邀请 |
| [账单与订阅](references/pages/billing.md) | 买了之后：下次扣多少、付款方式、发票、换方案和取消 |

### 信息展示

| 页面 | 什么时候用 |
| --- | --- |
| [卡片页](references/pages/cards.md) | 以画面为主、用来浏览的条目：文档缩略图、设计稿、模板 |
| [图片库与查看器](references/pages/gallery.md) | 一批图片的网格，和点开一张后的全屏查看 |
| [分享只读页](references/pages/share.md) | 别人点开分享链接看到的那一页 |

### 文档与知识库

| 页面 | 什么时候用 |
| --- | --- |
| [工作区与页面树](references/pages/workspace.md) | 文档类应用的外壳：层层嵌套的页面树、收藏、工作区首页 |
| [文档编辑页](references/pages/editor.md) | 写一篇笔记或文档 |
| [块编辑](references/pages/blocks.md) | 块的插入、挪动和转换；待办、提示、折叠、子页面、嵌入、分栏长什么样 |
| [数据库](references/pages/database.md) | 文档里的一张表：一行也是一页，同一份数据有表格、看板、日历几种视图 |
| [协作与评论](references/pages/collab.md) | 几个人同时写：在线头像、别人的光标、划词评论和评论栏 |
| [版本历史](references/pages/history.md) | 谁在什么时候改了什么，标出改动，恢复到某个版本 |
| [分享与权限](references/pages/sharing.md) | 分享面板：现在谁能看到、邀请、继承的权限、公开链接和发布到网页 |
| [模板库](references/pages/templates.md) | 从团队或内置的模板开始一页，先预览再用 |

### 社区与内容

| 页面 | 什么时候用 |
| --- | --- |
| [图文信息流](references/pages/feed.md) | 一条接一条往下刷的短内容：文字、图片、链接，回复、转发、喜欢 |
| [短视频流](references/pages/video-feed.md) | 竖屏视频一条占满一屏，上下滑切换，评论不打断播放 |
| [个人主页](references/pages/profile.md) | 一个人是谁、发过什么、要不要关注；自己看时是编辑资料 |
| [通知](references/pages/notifications.md) | 回复、提及、转发、喜欢、关注；需要回应的单列，只是数量的合并 |
| [帖子详情](references/pages/post.md) | 点开一条帖子：它回复的上文、主帖、回复串 |
| [私信](references/pages/messages.md) | 人和人之间的私下对话：会话列表、气泡、已读、消息请求 |

### 官网与文档

| 页面 | 什么时候用 |
| --- | --- |
| [主页](references/pages/home.md) | 产品官网的第一页 |
| [文档页](references/pages/docs.md) | 产品文档、帮助中心、开发者指南 |
| [博客页](references/pages/blog.md) | 博客：文章列表和单篇文章 |
| [更新记录](references/pages/changelog.md) | 每个版本改了什么 |
| [定价](references/pages/pricing.md) | 方案、价格和对比 |

### 通用

| 页面 | 什么时候用 |
| --- | --- |
| [登录与首次打开](references/pages/sign-in.md) | 登录、注册、找回，以及登录后第一次看到的工作区 |
| [搜索结果页](references/pages/search.md) | 在整个应用或网站里搜一个词之后的那一页 |
| [整页错误](references/pages/error.md) | 找不到、没有权限、出错、离线、维护中、版本太旧 |

表里没有的页面，按 style 的总则和整页示例搭。

## 容易混的页面怎么选

两种页面都像时，问下面这个问题，按答案选；还是拿不准，选用户最常做的那件事对应的页面，并在汇报里写明选了哪个、为什么。两页的写法不一样，不要各取一半。

| 拿不准的两种 | 问 | 选 |
| --- | --- | --- |
| [AI 任务页](references/pages/task.md) 还是[智能体列表](references/pages/agents.md) | 点开一行，用户要看的是这件事跑得怎么样（过程、结果、等你确认），还是这个助手本身（去和它对话、改它的配置）？ | 看过程和结果 → 任务页；一次性的任务用一次性的写法，有长期目标、按计划反复运行的用任务页里的[长期运行的智能体](references/pages/task.md#长期运行的智能体)。看助手本身 → 智能体列表。产品两样都有时各做一页，互相链过去，不合成一页 |
| [AI 对话页](references/pages/chat.md) 还是 AI 任务页 | 用户是来回说话，还是交出去一件事、过一会儿来看结果？ | 来回说话 → 对话页；交出去等结果 → 任务页 |
| [智能体配置](references/pages/agent-settings.md) 还是[设置页](references/pages/settings.md) | 改的是一个智能体，还是用户自己的账户和偏好？ | 一个智能体 → 智能体配置；账户、通知、外观 → 设置页 |
| [列表页](references/pages/list.md)、[卡片页](references/pages/cards.md) 还是[看板](references/pages/board.md) | 用户靠什么认出一条：标题、画面，还是它在哪个阶段？ | 标题 → 列表页；缩略图 → 卡片页；要在阶段之间拖动 → 看板 |
| 列表页还是[详情页](references/pages/detail.md) | 用户是一条接一条地处理，还是打开一条长时间地看和改？ | 一条接一条 → 列表页（列表加详情）；长时间看一条 → 详情页 |
| [数据概览页](references/pages/dashboard.md) 还是[用量](references/pages/usage.md) | 看的是业务的数字，还是 AI 用掉的额度和费用？ | 业务 → 数据概览；额度、token、费用 → 用量 |

## 工作流程

**区块表是参考，不是清单。** 页面文件里列出的区块，是这种页面常见的样子；只放产品里真实存在的功能，缺的不去造（见上面的「先读这三条」）。改版已有页面时，先列出它现在有的功能（创建弹窗、筛选、批量操作、设置入口），套模板之后这些功能一个都不能少，也不能被换成模板里的另一种做法（比如把需要配置的创建弹窗换成一个输入框）。模板和产品对不上时，按产品来，并在汇报里说清楚哪里没有照模板。

1. 读 style 的总则，确定场景和密度。
2. 在上面的表里找最接近的页面，读它的文件：先读共用的区块，再读你要做的那一端（网页、Mac 应用或 iPhone 应用）。
3. 按文件里的区块顺序搭出整页，每个区块用 style 的组件实现。
4. 对照页面文件的示例和「不要」，再用 style 的审查清单过一遍。
5. 汇报：说明选了哪种页面、哪里没有照模板做，以及需要人确认的产品行为（导航、默认页、接口、新入口）。

用户只要一页、一个区块不按模板来时，只改那一处，不动别的页面和共用的写法；汇报里列成「和规范不同的地方」，改完看一遍用到同一种写法的其他页面。细则见 style 的[只在一处破例](../deernova-style/SKILL.md#管什么不管什么)。

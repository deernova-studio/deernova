---
name: deernova-style
description: Deernova 界面设计语言：黑白灰为底，朱砂只表示 AI 运行中、靛青只给链接和引用；内容放不透明纸面，原生操作层用系统 Liquid Glass，Web 应用用不透明平面加 1px 线；界面与 AI 回答用无衬线，衬线只给大标题与长文；按场景（Web、macOS、iOS、iPadOS、官网与文档）切换密度。新建、修改或审查界面时使用，涵盖颜色、字体、间距、圆角、线条、阴影、按钮、输入框、表单、表格、头像、菜单、命令面板、侧边栏、顶栏、列表、卡片、弹窗、tooltip、加载骨架、空状态、轻提示、通知、AI 对话与输入框、思考与工具调用、确认审批、提问、建议、产物预览、任务清单及品牌接入（CSS、Tailwind、SwiftUI）。只管外观，不管路由与业务逻辑；改版整页先对照 deernova-page。
---

# Deernova 设计语言

纸一样的黑白界面，做简单好用的应用。

Web 应用与 macOS 内容区（桌面档）参照 Claude 桌面端（Code）骨架与密度：288 宽侧边栏、44 高顶栏、居中对话栏、底部输入区、并排侧面板，正文 15/24；颜色、玻璃与衬线由 Deernova 定义。

本 skill 是规范与数据，非组件库，无需安装包，直接用项目现有技术栈实现。

## 管什么，不管什么

本 skill 只管外观，[deernova-page](../deernova-page/SKILL.md) 只管区块排布。产品行为不归它们管：

- 默认打开页、首页内容、导航/菜单项与顺序、路由和链接。
- 接口与数据：需新字段或新接口才画得出的列、统计、状态。
- 业务规则：权限、状态流转、通知时机。
- 操作入口：增删按钮、菜单项、快捷键，或更换交互形式（如弹窗改输入框）。

遇到这些先按现状做，并在汇报中单列「需要确认」；规范与产品现有行为冲突时，以产品为准。

**只在一处破例。** 遇到明确破例需求（「登录页要磨砂」「这张表操作常驻」）时：

1. 确认范围（页面、元素、状态），默认只改提到的那一处，不动公共样式与无关页面。
2. 破例写在局部类名或修饰类（如 `.dn-auth.is-brand`），不改 `tokens.css` 和组件共有规则。
3. 汇报单列「和规范不同的地方」（改动处、规范原样、原因）。
4. 改完按[审查清单](references/review.md)核对共用该组件的其他页面未受影响。

## 硬规则

违反即明显出错，仅读本页也须遵守：

1. **一屏一个主按钮**（墨色底）；其余用次按钮、文字按钮或图标按钮。按钮写具体动词，不用「确定」「OK」。
2. **黑白灰加三种用途色**：朱砂只表示 AI 运行中，靛青只给链接和引用，状态色只表示结果且必配图标或文字。无渐变、彩色图标底块、emoji 图标。应用底色纯色（`canvas`、`surface`），无网格、点阵、噪点、纸纹；底纹只作产品主视觉用于登录页背景和官网首屏。
3. **加载只用现成方案**：动效用 deernova-material 的 `dn-loader`，内容加载用[骨架](references/components/skeleton.md)；不手画转圈，不写旋转 `@keyframes`。
4. **只用 deernova-material 线性图标**，不手画 SVG，不混用其他图标库。
5. **表格只有一个表头**，不在分组或分页前重复列名；行高 `table-row-height`（桌面 40），有第二行说明时才用 56（见[表格](references/components/table.md)）。
6. **控件高度由令牌决定**：桌面按钮 32、输入框 32、列表行 36，上下内边距为 0；命中区不足时补透明命中区，不撑大可见控件。
7. **头像和标记只用[几档尺寸](references/components/avatar.md)**，按旁边行数选，不另写 40、48。
8. **按钮间距**：实色按钮与相邻按钮至少隔 `gap-stack`（桌面 8）；按钮内图标与文字隔 `gap-inline`（6）。
9. **聚焦无样式**：不画焦点环、不换底色，去掉浏览器默认外圈。
10. **卡片无阴影、不套卡片**；单块内容只用一种分隔（细线、留白、底色三选一）。
11. **Web 应用不用玻璃与模糊**：操作层用不透明平面加 1px 线；玻璃仅限 SwiftUI 系统控件和官网页眉。
12. **界面与 AI 回答用无衬线**，衬线只给页面大标题、空状态标题与长文；粗体只给真标题。
13. **标题不配眉标与副标题**，不写「在这里输入…」说明书，不用「·」串信息，应用首页不做成宣传页。
14. **结果可见不再提示**：不弹「成功」；能撤销的直接做并给「撤销」。浮层开闭皆有过渡。
15. **官网尺寸不进应用**，桌面尺寸不直接用于触屏。
16. **外部品牌固定占位**：logo、品牌色、吉祥物按[接入自家品牌](references/foundations/brand.md)接入；不改朱砂 `brand` 语义，不照搬 Deernova 的麋鹿与网点插画。

## 总则

1. **少写字。** 靠标题、布局与图标说话，不靠小字。一块一个标题，不加眉标与副标题（仅整页主标题下可有一句导语说明这一页决定什么）。不写操作说明书与空洞套话；说明只留给后果、费用、不可撤销、可见范围等犹豫点，紧挨控件限一句。省去多余标签，留下的标签比值淡一档；列表行/卡片最多一行标题加一行元信息（至多 3 项，间距隔开不用「·」）；空状态只有标题、一句话和至多两个按钮。检查：逐行遮住小字，意思不变即删。见[文案](references/foundations/writing.md)。
2. **纸、墨和线，两种专色点题。** 屏幕元素只有内容、控件与细线；去掉彩色图标底块、光晕、插画、emoji 与装饰阴影。层次靠字号、灰度与位置；一屏彩色只几处（朱砂 AI 运行、靛青可跳转、状态色表结果）。单块一种分隔，卡片不套卡片。检查：去掉某元素用户未少知道什么，即删。
3. **应用是工具，不是宣传页。** 打开即工作（列表、编辑器、输入框），不放英雄区、统计卡片与功能介绍。检查：三秒内先看到用户自己的东西。
4. **每个控件都要干活。** 一屏一主操作，同一操作不重复；控件匹配数据量（5 条不加搜索筛选分页，两项不做下拉，单页不套标签页）；不放空壳控件，优先系统控件。检查：每个控件有独特且真实的动作。
5. **安静。** 结果可见不弹提示，能撤销不先确认，不做庆祝动效，输入阅读时不弹窗抢焦点或挪布局。见[反馈与通知](references/foundations/feedback.md)。
6. **每种情况都有样子。** 覆盖空、加载、出错、无权限、离线、超长标题、上千条数据，均有下一步与真实感样例数据。
7. **对照[整页示例](references/examples.md)。** 内含笔记首页、AI 对话、设置页、官网首页四组「不要 / 改成」对照。

## 核心规则

1. **纸面承载内容，玻璃交给系统。** 内容放不透明纸面：`canvas` → `surface` → `surface-raised`，代码块与展开详情用 `surface-sunken`。SwiftUI 端操作层用系统 Liquid Glass；Web 应用用不透明平面加 1px 线（仅官网文档页眉用轻玻璃）。玻璃上不放段落，内容不做玻璃，玻璃不叠玻璃。
2. **黑白灰为底，两种专色点题。** `accent` 跟随 `ink`（浅色黑底白字、深色白底黑字），文字用 `on-accent`。朱砂 `brand` 只表 AI 运行中；靛青 `link` 只给正文链接与引用小块（产物、文件、`@` 提及）。状态色 `success`、`warning`、`danger`、`info` 必配图标或文字，不做实色按钮或大块底色。见[颜色](references/foundations/color.md)。
3. **细线分区，阴影表达层级。** 区块用 1px `line` 分隔（`stroke-line`）。`shadow-float` 只给菜单、弹窗、浮动面板和 Composer。
4. **无衬线做界面，衬线点题。** 界面、AI 回答、用户消息、标题栏用系统无衬线（SF Pro / 苹方）；代码与对齐数字用等宽（SF Mono）。衬线（New York；官网文档标题用思源宋体 `--font-display`）只给 `display`、`title`、`prose`。
5. **激活不加装饰，聚焦没有样式。** 悬停 `fill-hover`，按下与选中 `fill-selected`（选中项悬停不加深）。输入框与自绘下拉（框下展开 `listbox`，不用原生 `<select>`）为浅灰底加 1px `line`。聚焦无外观变化；菜单键盘高亮铺 `fill-hover`。悬停不位移，写在 `@media (hover: hover)` 内。见[交互状态](references/foundations/states.md)。
6. **层次靠字号和灰度，少用粗体。** 600 只给 `display`、`title`、`headline`；分组标题、会话名、说明、时间戳用常规字重配 `ink-secondary` / `ink-tertiary`。
7. **控件高度由 token 决定，点击区域单独补。** 用 `button-height-*`、`field-height`、`row-height` 设高，不继承页面行高；小于 `hit-min` 时补透明命中区。
8. **间距成组。** 取 4 的倍数：组内 `gap-stack`，组间 `gap-group`（至少 2 倍），内容块间 `space-4`。靠细线和紧凑留白分组。
9. **原生端用系统控件，Web 端用同一套自绘组件。** SwiftUI 导航、侧边栏、工具栏、菜单、表单、弹窗用系统控件与尺寸，仅调颜色和字体；内容区用 token。Web 按组件规格自绘，骨架见 [Web 应用](references/scenes/web.md)。
10. **对齐按内容选。** 单行控件垂直居中；图标文字按中线，不同字号按基线；两行条目小图标齐第一行、`button-height-md` 头像与标记整行居中；三行以上齐第一行。空状态略高于正中；内容栏在可用区域限宽居中。见[布局与对齐](references/foundations/layout.md)。

## 场景

按目标场景取对应密度：

<!-- tokens:scenes -->
| 场景 | 密度 | 输入 | 怎么启用 | 读这里 |
| --- | --- | --- | --- | --- |
| Web 应用 | 桌面（`desktop`） | 指针 | tokens.css 的默认值 | [scenes/web.md](references/scenes/web.md) |
| Web 触屏 | 触控（`touch`） | 触摸 | `@media (pointer: coarse)` 自动切换 | [scenes/web.md](references/scenes/web.md) |
| macOS | 桌面（`desktop`） | 指针 | 系统控件用系统尺寸；内容区用 `DeernovaTokens.swift` 的 `#if os(macOS)` | [scenes/macos.md](references/scenes/macos.md) |
| iOS | 触控（`touch`） | 触摸 | `DeernovaTokens.swift` 的 `#else` | [scenes/ios.md](references/scenes/ios.md) |
| iPadOS | 触控（`touch`） | 触摸和指针 | 同 iOS；分栏布局另见场景说明 | [scenes/ipados.md](references/scenes/ipados.md) |
| 官网与文档 | 舒展（`comfortable`） | 指针 | 根元素加 `data-density="comfortable"` | [scenes/web-marketing.md](references/scenes/web-marketing.md) |
<!-- /tokens -->

应用界面一律不用官网尺寸。SwiftUI 通用写法见 [SwiftUI 共用](references/scenes/swiftui.md)。

## 读什么

| 你在做 | 先读 |
| --- | --- |
| 任何界面 | 硬规则、总则（与[整页示例](references/examples.md)）、核心规则及对应 `references/scenes/` |
| 优化或重做整页 | 先看 [deernova-page](../deernova-page/SKILL.md) 对照区块与栏宽，再改令牌和组件 |
| 模块或整页验收 | [精致度标准](references/foundations/craft.md)，运行 `scripts/check-ui.mjs`（见工作流程第 5 步） |
| 组件组合与节奏 | [组合与间距](references/foundations/composition.md) |
| 改某个组件 | [按代码里的名字找](#按代码里的名字找) |
| 改某类样式 | [按样式问题找](#按样式问题找) |
| 图标、加载、logo | 尺寸与颜色：[图标](references/foundations/iconography.md)、[加载状态](references/components/skeleton.md)；目录与引用：[deernova-material](../deernova-material/SKILL.md) |
| 接入第三方品牌 | [接入自家品牌](references/foundations/brand.md) |
| 提示、报错、撤销、通知 | [反馈与通知](references/foundations/feedback.md) |
| AI 对话与交互组件 | [AI 交互](references/foundations/ai.md)，再读对应组件 |
| 查具体数值 | [设计变量](references/tokens.md)；数据源 `assets/tokens.json` |
| 接入变量文件 | `assets/tokens.css`、`assets/tailwind.css`、`assets/DeernovaTokens.swift` |
| 审查已有界面 | [审查清单](references/review.md) |
| 原生玻璃截图参考 | `assets/screens/`（含浅色与深色） |

### 按代码里的名字找

按组件名、文件名或角色查找：

| 代码里常见的名字 | 读 |
| --- | --- |
| Toolbar、Header、TopBar、AppBar、TitleBar、Panel、Inspector、SplitView | [顶栏与侧面板](references/components/toolbar.md) |
| Sidebar、SideNav、Nav、Navigation、NavRail | [侧边栏](references/components/sidebar.md) |
| GlassButton、FloatingToolbar、TabBar、FAB、浮动按钮 | [玻璃操作层](references/components/glass-controls.md) |
| Button、IconButton、ButtonGroup、CTA | [按钮](references/components/button.md) |
| Input、TextField、TextArea、SearchField、SearchBar | [文本框](references/components/text-field.md) |
| Checkbox、Radio、RadioGroup、Switch、Toggle、Slider | [选择控件](references/components/choice.md) |
| SegmentedControl、ToggleGroup、ViewSwitcher、Tabs（切换视图） | [分段控件](references/components/segmented.md) |
| Menu、DropdownMenu、ContextMenu、Select、Combobox、Picker | [菜单与下拉](references/components/menu.md) |
| Form、Field、FormItem、Label、Validation、Settings 页表单 | [表单](references/components/form.md) |
| Card、Tile、GridItem | [卡片](references/components/card.md) |
| List、ListItem、ListRow、Cell、Settings 分组、列表行 | [列表](references/components/list.md) |
| Table、DataTable、DataGrid | [表格](references/components/table.md) |
| Tag、Chip、Pill、StatusLabel、Badge（文字状态） | [标签](references/components/tag.md) |
| Avatar、AvatarGroup、UserAvatar、ProfilePicture、Mark、WorkspaceIcon、AgentIcon | [头像与标记](references/components/avatar.md) |
| CodeBlock、Pre、SyntaxHighlighter | [代码块](references/components/code-block.md) |
| EmptyState、ErrorPage、NotFound、ErrorBoundary、Offline | [空状态与错误页](references/components/empty-state.md) |
| Modal、Dialog、AlertDialog、Confirm、Sheet、Drawer、Popover | [弹窗、抽屉与 popover](references/components/sheet.md) |
| CommandPalette、Command、QuickOpen、Spotlight、⌘K | [命令面板](references/components/command.md) |
| Tooltip、HoverCard、Hint | [Tooltip 与悬停浮层](references/components/tooltip.md) |
| Toast、Snackbar、Sonner、Banner、Alert、Callout、InlineMessage | [横幅与轻提示](references/components/banner.md) |
| Notification、NotificationCenter、Inbox、Bell、Badge（数字角标） | [通知](references/components/notification.md) |
| Skeleton、Spinner、Loader、Loading、Progress、Shimmer | [加载状态](references/components/skeleton.md) |
| Suggestions、StarterPrompts、FollowUps、新对话首页 | [建议与新对话](references/components/suggestion.md) |
| Composer、ChatInput、PromptInput、MessageInput、Attachment | [Composer（AI 输入框）](references/components/composer.md) |
| Mention、SlashCommand、Autocomplete、`@`、`/` 命令 | [提及与命令](references/components/mention.md) |
| Message、ChatMessage、Bubble、Thread、Transcript、Citation | [消息](references/components/message.md) |
| ToolCall、ToolUse、Reasoning、Thinking、Step、Activity | [思考、工具调用与执行步骤](references/components/step-row.md) |
| Approval、PermissionPrompt、DiffReview、PlanReview | [确认与审批](references/components/approval.md) |
| Question、AskUser、OptionCard、Choices | [AI 提问](references/components/question.md) |
| TodoList、TaskList、Plan、Checklist | [任务清单](references/components/task-list.md) |
| Artifact、Preview、Canvas、WebView、ImageOutput | [产物与预览](references/components/artifact.md) |

组件文档结构统一：用途与「需要提供」→「先选对控件」（如有）→「尺寸」→ 行为与状态 → `Web` → `SwiftUI` → `不要`。AI 组件先读 [AI 交互](references/foundations/ai.md)。

### 按样式问题找

| 问题里的词 | 读 |
| --- | --- |
| color、theme、dark mode、背景色、对比 | [颜色](references/foundations/color.md) |
| hover、active、pressed、selected、focus、disabled | [交互状态](references/foundations/states.md) |
| font、font-size、line-height、font-weight | [字体](references/foundations/typography.md) |
| padding、margin、gap、留白 | [间距](references/foundations/spacing.md)与[组合与间距](references/foundations/composition.md) |
| layout、align、center、max-width、scroll | [布局与对齐](references/foundations/layout.md) |
| border-radius、圆角 | [圆角](references/foundations/radius.md) |
| border、divider、分隔线 | [线条](references/foundations/stroke.md) |
| shadow、z-index、层级 | [层级与阴影](references/foundations/elevation.md) |
| blur、backdrop-filter、Liquid Glass | [玻璃](references/foundations/glass.md) |
| animation、transition、easing、duration | [动效](references/foundations/motion.md) |
| toast 还是 banner 还是弹窗 | [反馈与通知](references/foundations/feedback.md) |
| AI 对话整体流程 | [AI 交互](references/foundations/ai.md) |
| icon、SF Symbol、logo | [图标](references/foundations/iconography.md)与 [deernova-material](../deernova-material/SKILL.md) |
| 按钮文字、标题、报错文案 | [文案](references/foundations/writing.md) |
| 第三方 logo、品牌色、吉祥物 | [接入自家品牌](references/foundations/brand.md) |
| aria、键盘、读屏、减弱动态效果 | [无障碍](references/foundations/accessibility.md) |

## 工作流程

1. **先看项目。** 确认场景、最低系统版本、现有组件与样式管理方式（CSS 变量、Tailwind、Asset Catalog）。
2. **先对照页面结构。** 改版或新建整页时，先用 [deernova-page](../deernova-page/SKILL.md) 对照区块与栏宽，再动令牌和组件，保留产品原有功能。
3. **接入变量。** 引入生成文件，全部用语义名（`ink`、`surface`、`button-height-md`），不写散落色值或像素数字。
4. **按组件实现。** 补齐默认、悬停/按下、选中、禁用、加载、空、错误状态。
5. **检查。** 过一遍总则检查法、浅深主题、实测[场景速查](#场景速查)高度、键盘焦点、命中区、长文本/200% 缩放、减弱动态效果/降低透明度及[审查清单](references/review.md)。`scripts/check-ui.mjs` 仅查渲染缺陷，还须在约 390、1280、2000 宽度截图对照 `deernova-page`。
6. **汇报。** 列出改动、未验证项、[局部破例](#管什么不管什么)及「需要确认」的产品行为；不提高最低系统版本、不引入新 UI 库、不动无关页面。

## 场景速查

实测尺寸须等于下表值；写代码时引用变量名。

<!-- tokens:summary -->
| | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 |
| --- | --- | --- | --- |
| 正文 | 15 / 24 | 17 / 23 | 15 / 24 |
| 长文、文章（衬线） | 16 / 26 | 17 / 26 | 17 / 28 |
| 默认按钮（可见高度） | 32，圆角 6 | 36，胶囊 | 36，胶囊 |
| 小 / 大按钮 | 28 / 36 | 30 / 46 | 32 / 44 |
| 最小点击区域 | 24 | 44 | 24 |
| 输入框 | 32 | 44 | 40 |
| 列表行 | 36 | 44 | 40 |
| 卡片：圆角 / 内边距 | 12 / 12 × 16 | 12 / 14 × 16 | 12 / 24 × 24 |
| 页面边距 | 32 | 16 | 32 |
| 侧边栏宽度 | 288 | 320 | 260 |
<!-- /tokens -->

数值由 `assets/tokens.json` 生成至 `assets/tokens.css`（`var(--button-height-md)`、`Deernova.buttonHeightMd`）。

## 版本与更新

通过 `npx @deernova/style` 安装时，`manifest.json` 记录版本与哈希；更新运行 `npx @deernova/style@latest update`。勿直接修改安装文件，源文件在 `skills-zh/deernova-style/`。

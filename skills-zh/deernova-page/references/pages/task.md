# AI 任务页

AI 自己动手做多分钟任务（改代码、整理文件、调研出报告），用户交代完即可离开，回来只看结果并在关键处拍板。

## 区块

任务页和 [AI 对话页](chat.md) 共用不少组件，但重心相反：

| | AI 对话页 | AI 任务页 |
| --- | --- | --- |
| 主角 | 对话本身 | AI 做出的改动、文件与预览 |
| 交互节奏 | 一来一回 | 交代、离开、回来拍板 |
| 并发 | 一次一个 | 多个并行，入口为任务列表 |
| 排法 | 对话居中，产物按需展开 | 左侧窄栏过程，右侧宽工作区常开 |

下表写**一次性任务**；定时长跑见[长期运行的智能体](#长期运行的智能体)。

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 新任务 | 一句话开始的用列表顶部输入框（下选项目和模型）；多字段配置用顶栏「新建」打开[弹窗](../../../deernova-style/references/components/sheet.md) | 是 |
| 任务列表 | [单栏列表](list.md)，分「等你处理」「进行中」「已完成」；含状态图标、任务名与步骤/结果 | 是 |
| 顶栏 | 任务名、具体进度（「第 3 步，共 4 步，已用 2 分 14 秒」）、运行时右侧常驻「停止」 | 是 |
| 过程 | 左侧可拖宽栏（默认 `clamp(300px, 30%, 440px)`）：交代的话、[计划](../../../deernova-style/references/components/task-list.md)与折叠[步骤](../../../deernova-style/references/components/step-row.md) | 是 |
| 确认 | 危险动作前在过程末尾停一张[权限确认](../../../deernova-style/references/components/approval.md)卡，写清原样命令 | 需要时 |
| 补充说明 | 过程栏底部输入框，运行中随时补充，下一步生效 | 是 |
| 工作区 | 占剩余宽：「改动」「预览」「终端」及「全部撤销」；纯文字紧靠过程栏左对齐（`content-max`） | 是 |

- **工作区是主角，先给计划再动手。** 过程只占侧栏不居中，计划置顶于过程栏。
- **颜色只跟状态走，进度写具体。** 进行中用朱砂加载，等待用 `warning`，完成用 `success`；写出步数和耗时。
- **只在有风险时停下。** 外部修改、删除、发送、付费、推送才问（读文件、跑测试不打扰），列原样命令与「允许一次」「总是允许」。
- **后台持续运行且结果可撤销。** 等确认置顶并发[通知](../../../deernova-style/references/components/notification.md)；支持逐文件差异与「全部撤销」。
- **过程栏可拖宽并记住宽度**（`clamp(300px, 30%, 440px)`、双击恢复、方向键调 16px），并**保留原有弹窗、筛选与批量操作**。

### 长期运行的智能体

定时或持续运行的智能体保留两层结构，差异如下：

| | 一次性任务 | 长期运行的智能体 |
| --- | --- | --- |
| 新建 | 顶部输入框 | 顶栏「新建目标」打开配置[弹窗](../../../deernova-style/references/components/sheet.md) |
| 分组 | 等你处理、进行中、已完成 | 产品真实状态：「等你处理」「运行中」「等下次运行」「已暂停」「已归档」（无已完成，等待不入进行中） |
| 排序收起 | 固定三组 | 「等你处理」第一；每组可收起（「已归档」默认收起）；空组隐藏 |
| 第二行 | 步骤或结果 | 上次结果与下次时间（「上次 09:00 发现 2 个问题 · 下次 明天 09:00」） |
| 过程栏 | 交代、计划、步骤 | 不放长说明；按运行一次一段折叠（标题为时间与结果） |
| 说明位置 | 过程栏顶部 | 工作区「目标信息」标签加右上角「编辑」 |
| 顶栏 | 进度与停止 | 状态与下次运行时间、「立即运行」「暂停」「更多」 |
| 工作区 | 改动、预览、终端 | 多为纯文字报告，紧靠过程栏左对齐（`content-max`） |

- **状态跟产品走并写明下次运行时间**（已暂停写「已暂停，不会自动运行」）。

## 网页

桌面和手机浏览器的布局写法，窄屏规则见本节末尾。

```css
.dn-agent-home { max-width: var(--content-max); margin-inline: auto; }
.dn-agent-home > .dn-composer-stack { margin-bottom: var(--space-4); }
.dn-agent-state { flex: none; width: var(--icon-size-md); height: var(--icon-size-md); margin-top: calc((var(--type-body-line) - var(--icon-size-md)) / 2); color: var(--ink-tertiary); }
.dn-agent-state.is-waiting { color: var(--warning); }
.dn-agent-state.is-done { color: var(--success); }
dn-loader.dn-agent-state { --loader-size: var(--icon-size-md); color: var(--brand); }
.dn-agent-progress { display: flex; align-items: baseline; gap: var(--space-2); margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; white-space: nowrap; }
/* 过程栏宽度随窗口走（300–440）；拖过分隔线后由脚本更新 grid-template-columns */
.dn-agent { display: grid; grid-template-columns: clamp(300px, 30%, 440px) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-agent-log { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-right: var(--stroke-line) solid var(--line); }
/* 分隔线命中区加宽 */
.dn-agent-resizer { position: absolute; inset-block: 0; right: calc(var(--space-1) * -1); z-index: 1; width: var(--space-2); cursor: col-resize; touch-action: none; }
.dn-agent-resizer::after { content: ""; position: absolute; inset-block: 0; left: calc(50% - var(--stroke-line) / 2); width: var(--stroke-line); transition: background-color var(--duration-instant) var(--ease-standard); }
@media (hover: hover) { .dn-agent-resizer:hover::after { background: var(--line-control); } }
.dn-agent-resizer:active::after { background: var(--line-control); }
.dn-agent-scroll { display: flex; flex: 1; flex-direction: column; gap: var(--space-3); min-height: 0; overflow-y: auto; padding: var(--space-4); }
.dn-agent-dock { padding: 0 var(--space-4) var(--space-4); }
.dn-agent-work { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-agent-work-body { flex: 1; min-height: 0; overflow: auto; padding: var(--space-3) var(--space-4); }
.dn-agent-work-body > .dn-changes { margin: 0 0 var(--space-3); }
/* 工作区只有文字时：限宽 content-max 并从过程栏边上开始排 */
.dn-agent-work-body.is-text { padding: var(--space-5) var(--space-6); }
.dn-agent-work-body.is-text > * { max-width: var(--content-max); margin-inline: 0 auto; }
/* 长期运行的智能体：可收起的状态分组 */
.dn-agent-group + .dn-agent-group { margin-top: var(--space-5); }
.dn-agent-group > summary { display: flex; align-items: center; gap: var(--space-1); margin: 0; list-style: none; cursor: pointer; }
.dn-agent-group > summary::-webkit-details-marker { display: none; }
.dn-agent-group > summary > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); transition: transform var(--duration-base) var(--ease-standard); }
.dn-agent-group:not([open]) > summary > .dn-icon { transform: rotate(-90deg); }
.dn-agent-group > summary > .dn-agent-count { margin-left: auto; font-variant-numeric: tabular-nums; }
.dn-agent-state.is-idle { color: var(--ink-tertiary); }
/* 按次折叠的运行段 */
.dn-agent-run > summary { display: flex; align-items: baseline; gap: var(--space-2); padding: var(--space-1) 0; color: var(--ink); font: var(--weight-medium) var(--type-callout-size)/var(--type-callout-line) var(--font-sans); list-style: none; cursor: pointer; }
.dn-agent-run > summary::-webkit-details-marker { display: none; }
.dn-agent-run > summary > span { color: var(--ink-tertiary); font-weight: var(--weight-regular); font-variant-numeric: tabular-nums; }
.dn-change[aria-current="true"] { background: var(--fill-selected); }
/* 窄屏时打开工作区的按钮 */
.dn-agent-open-work { display: none; }
@media (max-width: 960px) {
  .dn-agent { grid-template-columns: minmax(0, 1fr); }
  .dn-agent-resizer, .dn-agent-work, .dn-agent-progress { display: none; }
  .dn-agent-open-work { display: inline-flex; }
  .dn-agent-log .dn-approval-actions { flex-direction: column; align-items: stretch; }
  .dn-agent-log .dn-approval-actions > :first-child { margin-right: 0; }
}
```

任务列表（顶部输入框与状态分组）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>任务</span></h2></header>
  <div class="dn-app-content"><div class="dn-agent-home">
    <div class="dn-composer-stack">
      <div class="dn-composer"><textarea rows="2" aria-label="新任务" placeholder="交代一件事，比如：把设置页的颜色换成设计变量"></textarea><button class="dn-send" type="button" aria-label="开始" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
      <div class="dn-composer-meta"><button class="dn-meta-button" type="button" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><b>deernova</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><button class="dn-meta-button" type="button" aria-haspopup="menu"><b>DeepSeek V3</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button></div>
    </div>
    <ul class="dn-rows">
      <li class="dn-rows-group">等你处理</li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="等你确认"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">给设置页加深色主题</span><span class="dn-rows-detail">等你确认：npm install --save-dev stylelint</span></a><span class="dn-rows-meta">2 分钟前</span></li>
      <li class="dn-rows-group">进行中</li>
      <li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="进行中"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">调研三家竞品的定价</span><span class="dn-rows-detail">第 2 步，共 5 步：读取官网定价页</span></a><span class="dn-rows-meta">已用 6 分钟</span></li>
      <li class="dn-rows-group">已完成</li>
      <li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-done" aria-label="已完成"><use href="#dn-success"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">修复支付超时</span><span class="dn-rows-detail">改了 3 个文件，测试全部通过</span></a><span class="dn-rows-meta">10:42</span></li>
    </ul>
  </div></div>
</div></div>
```

任务详情（左侧过程停在确认卡，右侧工作区显示改动与差异）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>任务</button>
    <h2 class="dn-toolbar-title"><span>给设置页加深色主题</span></h2>
    <span class="dn-agent-progress">第 3 步，共 4 步，已用 2 分 14 秒</span>
    <div class="dn-toolbar-actions"><button class="dn-button is-plain dn-agent-open-work" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-changes"/></svg>改动 2</button><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg>停止</button></div>
  </header>
  <div class="dn-agent">
    <div class="dn-agent-log">
      <div class="dn-agent-scroll">
        <div class="dn-message-user">给设置页加深色主题，颜色全部用设计变量，改完跑一遍测试</div>
        <ul class="dn-task-list" aria-label="计划">
          <li class="dn-task is-done"><svg class="dn-task-glyph" aria-hidden="true"><use href="#dn-success"/></svg>找出设置页里写死的颜色</li>
          <li class="dn-task" aria-current="step"><dn-loader name="spinner"></dn-loader>加上颜色检查</li>
          <li class="dn-task"><span class="dn-task-glyph" aria-hidden="true"></span>运行测试</li>
        </ul>
        <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">修改</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
        <div class="dn-approval" role="group" aria-labelledby="ex-agent-ap">
          <div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-agent-ap">运行命令</h3><span class="dn-approval-status">等待你确认</span></div>
          <p class="dn-approval-body">会更新 package-lock.json。</p>
          <pre class="dn-approval-code">npm install --save-dev stylelint</pre>
          <div class="dn-approval-actions"><button class="dn-button is-plain" type="button">拒绝</button><button class="dn-button" type="button">总是允许 <span class="dn-approval-scope">本项目</span></button><button class="dn-button is-primary" type="button">允许一次</button></div>
        </div>
      </div>
      <div class="dn-agent-dock"><div class="dn-composer"><textarea rows="1" aria-label="补充说明" placeholder="补充说明，下一步生效"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
      <div class="dn-agent-resizer" role="separator" aria-orientation="vertical" aria-label="拖动调整过程栏" aria-valuemin="300" aria-valuemax="640" tabindex="0"></div>
    </div>
    <section class="dn-agent-work" aria-label="工作区">
      <div class="dn-panel-tabs">
        <div class="dn-panel-tablist" role="tablist" aria-label="工作区"><button type="button" role="tab" aria-selected="true" id="ex-task-changes-tab" aria-controls="ex-task-changes-tab-panel">改动 2</button><button type="button" role="tab" aria-selected="false">预览</button><button type="button" role="tab" aria-selected="false">终端</button></div>
        <div class="dn-panel-actions"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg>全部撤销</button></div>
      </div>
      <div role="tabpanel" id="ex-task-changes-tab-panel" aria-labelledby="ex-task-changes-tab" class="dn-agent-work-body">
        <ul class="dn-changes"><li class="dn-change" aria-current="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/settings/settings.css</span><span class="dn-approval-total"><span class="dn-diff-add">+18</span><span class="dn-diff-del">−12</span></span></li><li class="dn-change"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">src/styles/tokens.css</span><span class="dn-approval-total"><span class="dn-diff-add">+4</span></span></li></ul>
        <div class="dn-diff">
          <div class="dn-diff-line"><span>24</span><span> </span><span>.settings-row {</span></div>
          <div class="dn-diff-line is-del"><span>25</span><span>−</span><span>  background: #ffffff;</span></div>
          <div class="dn-diff-line is-add"><span>25</span><span>+</span><span>  background: var(--surface);</span></div>
          <div class="dn-diff-fold">展开 40 行未修改</div>
        </div>
      </div>
    </section>
  </div>
</div></div>
```

分隔线交互（拖动、双击重置、方向键调整并记忆在本机，上限为详情一半）：

```js
const agent = document.querySelector('.dn-agent'), handle = agent.querySelector('.dn-agent-resizer'), KEY = 'agent-log-width';
const save = w => { try { localStorage.setItem(KEY, String(w)); } catch {} };
const setWidth = w => { const v = Math.round(Math.min(Math.max(w, 300), Math.max(300, agent.clientWidth / 2))); agent.style.gridTemplateColumns = `${v}px minmax(0, 1fr)`; handle.setAttribute('aria-valuenow', v); return v; };
const reset = () => { agent.style.removeProperty('grid-template-columns'); handle.removeAttribute('aria-valuenow'); try { localStorage.removeItem(KEY); } catch {} };
try { const saved = Number(localStorage.getItem(KEY)); if (saved) setWidth(saved); } catch {}
handle.addEventListener('pointerdown', down => {
  handle.setPointerCapture(down.pointerId);
  const left = agent.getBoundingClientRect().left, move = e => save(setWidth(e.clientX - left));
  handle.addEventListener('pointermove', move);
  handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move), { once: true });
});
handle.addEventListener('dblclick', reset);
handle.addEventListener('keydown', e => {
  const now = handle.parentElement.offsetWidth;
  if (e.key === 'ArrowLeft') save(setWidth(now - 16));
  else if (e.key === 'ArrowRight') save(setWidth(now + 16));
  else if (e.key === 'Home') reset();
  else return;
  e.preventDefault();
});
```

长期运行的智能体列表（顶栏新建、可收起状态分组）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>目标</span></h2><div class="dn-toolbar-actions"><button class="dn-button is-primary" type="button" aria-haspopup="dialog"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建目标</button></div></header>
  <div class="dn-app-content"><div class="dn-agent-home">
    <details class="dn-agent-group" open><summary class="dn-rows-group">等你处理<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="等你确认"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">每天检查线上报错</span><span class="dn-rows-detail">等你确认：重启 payment-worker 的 2 个实例</span></a><span class="dn-rows-meta">09:04</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">运行中<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="运行中"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">跟进第一季度招聘目标</span><span class="dn-rows-detail">正在读取本周的面试反馈</span></a><span class="dn-rows-meta">已用 3 分钟</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">等下次运行<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="等下次运行"><use href="#dn-history"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">每周一整理周报</span><span class="dn-rows-detail">上次 周一 10:00 写好 3 页 · 下次 下周一 10:00</span></a><span class="dn-rows-meta">周一</span></li></ul></details>
    <details class="dn-agent-group" open><summary class="dn-rows-group">已暂停<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">1</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="已暂停"><use href="#dn-pause"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">同步客户工单到表格</span><span class="dn-rows-detail">已暂停，不会自动运行：工单系统的授权过期了</span></a><span class="dn-rows-meta">11 月 30 日</span></li></ul></details>
    <details class="dn-agent-group"><summary class="dn-rows-group">已归档<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg><span class="dn-agent-count">6</span></summary><ul class="dn-rows"><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-idle" aria-label="已归档"><use href="#dn-folder"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">年底活动值班</span><span class="dn-rows-detail">11 月 12 日归档</span></a></li></ul></details>
  </div></div>
</div></div>
```

长期运行的智能体详情（按次折叠记录，纯文字紧靠过程栏左对齐）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>目标</button>
    <h2 class="dn-toolbar-title"><span>每天检查线上报错</span></h2>
    <span class="dn-agent-progress">等下次运行 · 明天 09:00</span>
    <div class="dn-toolbar-actions"><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-play"/></svg>立即运行</button><button class="dn-button" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-pause"/></svg>暂停</button><button class="dn-icon-button" type="button" aria-label="更多" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </header>
  <div class="dn-agent">
    <div class="dn-agent-log">
      <div class="dn-agent-scroll">
        <details class="dn-agent-run" open><summary>今天 09:00<span>发现 2 个问题</span></summary><div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">读取</span><span class="dn-step-summary">过去 24 小时的报错</span><span class="dn-step-meta">2.1 秒</span></div></div></details>
        <details class="dn-agent-run"><summary>昨天 09:00<span>没有新问题</span></summary></details>
      </div>
      <div class="dn-agent-dock"><div class="dn-composer"><textarea rows="1" aria-label="补充说明" placeholder="补充说明，下次运行生效"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
      <div class="dn-agent-resizer" role="separator" aria-orientation="vertical" aria-label="拖动调整过程栏" aria-valuemin="300" aria-valuemax="640" tabindex="0"></div>
    </div>
    <section class="dn-agent-work" aria-label="工作区">
      <div class="dn-panel-tabs"><div class="dn-panel-tablist" role="tablist" aria-label="工作区"><button type="button" role="tab" aria-selected="true" id="ex-goal-report-tab" aria-controls="ex-goal-report-panel">今天的报告</button><button type="button" role="tab" aria-selected="false">目标信息</button></div></div>
      <div role="tabpanel" id="ex-goal-report-panel" aria-labelledby="ex-goal-report-tab" class="dn-agent-work-body is-text"><div class="dn-message-assistant"><p><strong>payment-worker 内存持续变大。</strong>两个实例从 3 点开始各到了 1.8 GB，和昨晚发布时间对得上，建议重启并回滚。</p></div></div>
    </section>
  </div>
</div></div>
```

### 窄屏和手机浏览器

- 列表保留顶部输入框（「新建目标」改底部弹窗）。窄于 `breakpoint-md` 工作区收进顶栏「改动 N」，隐藏顶栏进度，确认按钮竖排且主按钮在底。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 三栏 `NavigationSplitView`：侧边栏列表、中间过程（`.navigationSplitViewColumnWidth(min: 300, ideal: 360, max: 440)`）、右侧工作区（工具栏分段切页与「停止」⌘.）。
- 等待确认发通知与 Dock 角标；长期运行智能体侧边栏用 `Section(isExpanded:)`，「新建目标」用 `.sheet` `Form`。

```swift
NavigationSplitView {
    List(tasks, selection: $selected) { TaskRow(task: $0) }
        .toolbar { Button("新任务", systemImage: "plus", action: newTask) }
} content: {
    TaskLog(task: selected).safeAreaInset(edge: .bottom) { Composer(prompt: "补充说明，下一步生效") }
} detail: {
    Workspace(task: selected, tab: tab).toolbar {
        Picker("工作区", selection: $tab) { Text("改动").tag(WorkspaceTab.changes); Text("预览").tag(WorkspaceTab.preview); Text("终端").tag(WorkspaceTab.terminal) }.pickerStyle(.segmented)
        Button("停止", systemImage: "stop.circle", action: selected.stop).keyboardShortcut(".")
    }
}
```

```html
<div class="ex-mac has-list has-log">
  <nav class="ex-mac-sidebar" aria-label="任务">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">等你处理</p><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-waiting"/></svg><span class="dn-sidebar-label">给设置页加深色主题</span></a>
    <p class="dn-sidebar-heading">进行中</p><a class="dn-sidebar-item" href="#"><dn-loader class="dn-agent-state" name="spinner"></dn-loader><span class="dn-sidebar-label">调研三家竞品的定价</span></a>
    <p class="dn-sidebar-heading">已完成</p><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-sidebar-label">修复支付超时</span></a>
  </nav>
  <div class="ex-mac-col">
    <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">修改</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
    <div class="dn-approval" role="group" aria-labelledby="ex-mac-ap"><div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-mac-ap">运行命令</h3></div><pre class="dn-approval-code">npm install -D stylelint</pre><div class="dn-approval-actions"><button class="dn-button is-plain" type="button">拒绝</button><button class="dn-button is-primary" type="button">允许一次</button></div></div>
  </div>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">给设置页加深色主题</span><div class="dn-segmented" role="group" aria-label="工作区"><button type="button" aria-pressed="true">改动</button><button type="button" aria-pressed="false">预览</button><button type="button" aria-pressed="false">终端</button></div><button class="dn-glass dn-glass-button" type="button" aria-label="停止"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg></button></div>
    <div class="ex-mac-body">
      <ul class="dn-changes"><li class="dn-change" aria-current="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><span class="dn-change-path">settings.css</span><span class="dn-approval-total"><span class="dn-diff-add">+18</span><span class="dn-diff-del">−12</span></span></li></ul>
      <div class="dn-diff"><div class="dn-diff-line is-del"><span>25</span><span>−</span><span>  background: #ffffff;</span></div><div class="dn-diff-line is-add"><span>25</span><span>+</span><span>  background: var(--surface);</span></div></div>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 第一层任务列表（等你处理置顶，底部新任务输入框），详情分段切换「过程 / 改动」，确认按钮竖排主按钮在底；后台用通知和实时活动同步进度。
- 长期运行智能体分组可收起、右上角弹窗新建，详情切换「记录 / 目标信息」。

```swift
NavigationStack {
    List { Section("等你处理") { ForEach(waiting) { TaskRow(task: $0) } }; Section("进行中") { ForEach(running) { TaskRow(task: $0) } }; Section("已完成") { ForEach(done) { TaskRow(task: $0) } } }
        .navigationTitle("任务").safeAreaInset(edge: .bottom) { Composer(prompt: "交代一件事") }
        .navigationDestination(for: AgentTask.self) { task in TaskDetail(task: task).toolbar { Button("停止", systemImage: "stop.circle", action: task.stop) } }
}
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"></div><h3 class="ex-ios-large">任务</h3>
    <ul class="dn-rows">
      <li class="dn-rows-group">等你处理</li><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-waiting" aria-label="等你确认"><use href="#dn-waiting"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">给设置页加深色主题</span><span class="dn-rows-detail">等你确认：安装 stylelint</span></a></li>
      <li class="dn-rows-group">进行中</li><li class="dn-rows-item"><dn-loader class="dn-agent-state" name="spinner" aria-label="进行中"></dn-loader><a class="dn-rows-text" href="#"><span class="dn-rows-title">调研三家竞品的定价</span><span class="dn-rows-detail">第 2 步，共 5 步</span></a></li>
      <li class="dn-rows-group">已完成</li><li class="dn-rows-item"><svg class="dn-icon dn-agent-state is-done" aria-label="已完成"><use href="#dn-success"/></svg><a class="dn-rows-text" href="#"><span class="dn-rows-title">修复支付超时</span><span class="dn-rows-detail">改了 3 个文件，测试全部通过</span></a></li>
    </ul>
  </div>
  <div class="ex-ios-dock"><div class="dn-composer"><textarea rows="1" aria-label="新任务" placeholder="交代一件事"></textarea><button class="dn-send" type="button" aria-label="开始" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
</div></div>
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>任务</button><button class="dn-icon-button" type="button" aria-label="停止"><svg class="dn-icon" aria-hidden="true"><use href="#dn-stop-circle"/></svg></button></div>
    <div class="dn-segmented" role="group" aria-label="视图"><button type="button" aria-pressed="true">过程</button><button type="button" aria-pressed="false">改动 2</button></div>
    <div class="dn-steps"><div class="dn-step is-success"><svg class="dn-icon dn-step-glyph" aria-hidden="true"><use href="#dn-success"/></svg><span class="dn-step-name">修改</span><span class="dn-step-summary">settings.css</span><span class="dn-step-meta">+18 −12</span></div></div>
    <div class="dn-approval" role="group" aria-labelledby="ex-ios-ap"><div class="dn-approval-head"><svg class="dn-icon" aria-hidden="true"><use href="#dn-terminal"/></svg><h3 class="dn-approval-title" id="ex-ios-ap">运行命令</h3><span class="dn-approval-status">等待你确认</span></div><pre class="dn-approval-code">npm install --save-dev stylelint</pre><div class="dn-approval-actions ex-stack-actions"><button class="dn-button is-plain" type="button">拒绝</button><button class="dn-button" type="button">总是允许 <span class="dn-approval-scope">本项目</span></button><button class="dn-button is-primary" type="button">允许一次</button></div></div>
  </div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 运行中 | 过程末尾显示当前命令与耗时，计划里当前一步旋转 |
| 等待确认 | 卡片停在过程末尾，任务移到「等你处理」并写待确认动作 |
| 一步失败 | 写出原因，由 AI 跳过或换方法并在过程说明，不整体中断 |
| 用户停止 | 停在当前步保留改动，给「继续」和「撤销已做的改动」 |
| 全部完成 | 总结成果与未尽项，计划全勾，工作区停在改动，移到「已完成」 |
| 长期目标等下次 | 移到「等下次运行」灰色图标，第二行写上次结果与下次时间 |
| 长期目标已暂停 | 移到「已暂停」写停因与「不会自动运行」；「暂停」变「继续」 |
| 长期目标已归档 | 移到默认收起的「已归档」；详情只读，顶栏留「恢复」「删除」 |

## 不要

- 做成居中对话页或把改动藏在要点开的面板里。
- 只放转圈和「AI 正在努力工作中…」，或读文件跑测试也弹窗确认。
- 确认卡片不写原样命令，或把「停止」藏进菜单。
- 做完只说「完成了！」，或离开页面就暂停丢失任务。
- 套模板时删改原有的弹窗、筛选或批量操作。
- 长期智能体用「已完成」分组、把等待/暂停算进进行中、在过程顶部放长说明或让纯文字居中。
- 过程栏写死窄宽度且不可拖动。

# 智能体配置

新建或修改智能体：指令、模型、资料、工具、权限与定时任务。改动自动存草稿供边改边试，发布后才生效，因此与[设置页](settings.md)不同。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 返回、可点改标记与名字、草稿状态（「草稿，已自动保存」）、试用开关、「发布」 | 是 |
| 分类 | 左侧栏：指令、模型、资料、工具、权限、定时任务、版本，行尾带短状态（「2 个」「1 个要登录」） | 是 |
| 指令 | 占满高度的文档编辑区，输入 `@` 引用资料和工具成[提及](../../../deernova-style/references/components/mention.md)，上方一句说明 | 是 |
| 模型 | 接口格式（OpenAI / Anthropic）、地址、API Key、模型名（可输入或选带快慢说明的列表）、测试连接、生成设置或「跟随团队」 | 是 |
| 资料 | 可读的文件夹、笔记本、日历与数据源：名称、条数、读写范围 | 否 |
| 工具 | 每个连接一行（状态、开关），展开配置各操作权限 | 是 |
| 权限 | 先选一档整体权限，再列例外（「总是允许」「每次询问」「不允许」） | 是 |
| 定时任务 | 定时项（名字、周期、结果去向、开关，点开弹窗改）加最近运行（跳[AI 任务页](task.md)） | 否 |
| 版本 | 发布说明与时间；任选一版打开成新草稿 | 是 |
| 试用 | 右侧对话栏，用当前草稿测试，改动立即生效 | 是 |

- **一次只看一类**（左分类、中配置、右试用），避免长表单把权限埋在最底。
- **指令是一页文档**（底部写字数），不拆成「角色」「目标」「语气」「限制」小框。
- **模型只填一个接口**，API Key 存服务端并打码（`sk-••••3f9a` 加「更换」），先测试再发布（未测通不拦草稿保存）。
- **定时写进定时任务，不写进指令。**
- **权限先选整体档位再列例外**（每次都问、只在外发前问、自动、完全放开），「完全放开」用 `warning` 色写清后果。
- **中间栏宽 `content-max`**，设置放进分组卡片并标明来源（「团队默认」或「单独设置」配恢复按钮）；连接权限是上限（[工具与连接](connections.md)）。
- **草稿自动保存、发布才生效**；只有需处理的项用 `warning`，试用加载用朱砂。

## 网页

桌面和手机浏览器的布局写法，窄屏规则见本节末尾。

```css
.dn-builder { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr) minmax(300px, 360px); flex: 1; min-height: 0; }
.dn-builder.is-solo { grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); }
.dn-builder > .dn-settings-nav .dn-sidebar-count.is-warning { color: var(--warning); }
.dn-builder-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow-y: auto; padding: var(--space-6) max(var(--space-8), calc((100% - var(--content-max)) / 2)) var(--space-10); }
.dn-builder-main > * { flex-shrink: 0; }
.dn-builder-main > h3 { margin: 0 0 var(--space-1); font: var(--type-title); }
.dn-builder-main > h4 { margin: var(--space-8) 0 var(--space-2); font: var(--type-headline); }
.dn-builder-lede { margin: 0 0 var(--space-5); color: var(--ink-secondary); font: var(--type-callout); }
.dn-builder-state { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
/* 名字框随内容撑开 */
.dn-builder-name { width: auto; min-width: 4em; max-width: 16em; field-sizing: content; height: var(--button-height-sm); padding: 0 var(--space-2); border: 0; border-radius: var(--radius-sm); background: none; color: var(--ink); font: var(--weight-regular) var(--toolbar-title-size)/1.2 var(--font-sans); }
@media (hover: hover) { .dn-builder-name:hover { background: var(--fill-hover); } }
.dn-builder-name:focus { outline: none; }
.dn-builder-summary { margin-bottom: var(--space-4); }
.dn-prompt { flex: 1 0 auto; min-height: calc(var(--type-body-line) * 12); padding: var(--space-4) var(--space-5); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); color: var(--ink); font: var(--type-body); }
.dn-prompt > p { margin: 0 0 var(--space-3); }
.dn-prompt-foot { display: flex; justify-content: space-between; gap: var(--space-4); margin-top: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-builder-main > :is(.dn-list, .dn-list-section) + :is(.dn-list, .dn-list-section) { margin-top: var(--gap-group); }
.dn-builder-main > .dn-list + .dn-builder-add { margin-top: var(--space-3); }
.dn-builder-add { align-self: flex-start; width: auto; }
.dn-builder-main :is(.dn-input, .dn-list-value).is-code { font-family: var(--font-mono); font-size: var(--type-footnote-size); }
.dn-list-row.is-risky:has(input:checked) .dn-item-detail { color: var(--warning); }
.dn-toolbar .dn-button.is-plain[aria-pressed="true"] { background: var(--fill-selected); }
.dn-builder-try { display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: var(--stroke-line) solid var(--line); }
.dn-builder-try-head { display: flex; align-items: center; justify-content: space-between; height: var(--toolbar-height); padding: 0 var(--space-4); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-secondary); font: var(--type-callout); }
.dn-builder-try > .dn-thread { flex: 1; min-height: 0; overflow-y: auto; padding: var(--space-4); }
.dn-builder-try-dock { padding: 0 var(--space-4) var(--space-4); }
@media (max-width: 1279.98px) {
  .dn-builder, .dn-builder.is-solo { grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); }
  .dn-builder-try { display: none; }
}
@media (max-width: 760px) {
  .dn-builder, .dn-builder.is-solo { grid-template-columns: minmax(0, 1fr); }
  .dn-builder-state, .dn-builder > .dn-settings-nav { display: none; }
}
```

指令分类（文档编辑区支持 `@` 提及，右侧实时试用）：

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-icon-button" type="button" aria-label="返回智能体列表"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
    <button class="dn-mark is-sm" type="button" aria-label="更换标记">周</button>
    <input class="dn-builder-name" value="周报助手" aria-label="名字">
    <span class="dn-builder-state">草稿，已自动保存</span>
    <div class="dn-toolbar-actions"><button class="dn-button is-plain" type="button" aria-pressed="true">试用</button><button class="dn-button is-primary" type="button">发布</button></div>
  </header>
  <div class="dn-builder">
    <nav class="dn-settings-nav" aria-label="配置分类">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">指令</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-model"/></svg><span class="dn-sidebar-label">模型</span><span class="dn-sidebar-count">deepseek-chat</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">资料</span><span class="dn-sidebar-count">2 个</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg><span class="dn-sidebar-label">工具</span><span class="dn-sidebar-count is-warning">1 个要登录</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><span class="dn-sidebar-label">权限</span><span class="dn-sidebar-count">外发前问</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg><span class="dn-sidebar-label">定时任务</span><span class="dn-sidebar-count">1 个</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-history"/></svg><span class="dn-sidebar-label">版本</span><span class="dn-sidebar-count">v4</span></a>
    </nav>
    <div class="dn-builder-main">
      <h3>指令</h3>
      <p class="dn-builder-lede">写它要做什么、按什么格式交、什么时候停下来问你。</p>
      <div class="dn-field dn-builder-summary"><label class="dn-field-label" for="ex-ag-desc">一句话说明</label><input class="dn-input" id="ex-ag-desc" value="读本周的笔记和日程，起草周报"></div>
      <div class="dn-prompt" role="textbox" contenteditable="true" aria-multiline="true" aria-label="指令">
        <p>读我本周的 <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg>笔记 / 工作</span> 和 <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg>日历：工作</span>，用 <span class="dn-mention"><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>新建笔记</span> 存进「周报」文件夹，不要发给任何人。</p>
      </div>
      <div class="dn-prompt-foot"><span>输入 @ 引用资料和工具</span><span>142 字</span></div>
    </div>
    <section class="dn-builder-try" aria-label="试用">
      <div class="dn-builder-try-head">试用草稿<button class="dn-icon-button" type="button" aria-label="清空试用对话"><svg class="dn-icon" aria-hidden="true"><use href="#dn-regenerate"/></svg></button></div>
      <div class="dn-thread">
        <div class="dn-message-user">按这周的内容起草</div>
        <div class="dn-message-assistant"><p><strong>本周进展</strong></p><ul><li>首页改版定稿，「归档」移到了侧边栏。</li><li>支付超时降到 0.3%。</li></ul></div>
      </div>
      <div class="dn-builder-try-dock"><div class="dn-composer"><textarea rows="1" aria-label="试用消息" placeholder="问一句试试"></textarea><button class="dn-send" type="button" aria-label="发送" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
    </section>
  </div>
</div></div>
```

模型、权限、工具、定时任务与弹窗片段：

```html
<div class="dn-builder-main">
  <h3>模型</h3>
  <p class="dn-builder-lede">填一个兼容 OpenAI 或 Anthropic 格式的接口，或跟随团队默认。</p>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">跟随团队</span><span class="dn-item-detail">团队默认：Anthropic 格式，团队自己的 Key</span></span><span class="dn-list-control"><input class="dn-switch" type="checkbox" role="switch" aria-label="跟随团队"></span></li>
  </ul>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">接口格式</span><span class="dn-item-detail">OpenAI 或 Anthropic</span></span><span class="dn-list-control"><span class="dn-segmented" role="group" aria-label="接口格式"><button type="button" aria-pressed="true">OpenAI</button><button type="button" aria-pressed="false">Anthropic</button></span></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">地址</span></span><input class="dn-input is-inline is-code" value="https://api.deepseek.com/v1" aria-label="地址"></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">API Key</span><span class="dn-item-detail">只存在服务端</span></span><span class="dn-list-value is-code">sk-••••••••3f9a</span><span class="dn-list-control"><button class="dn-button is-sm" type="button">更换</button></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">模型</span></span><span class="dn-select"><input class="dn-input is-inline is-code" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="ex-ag-models" value="deepseek-chat" aria-label="模型"><div class="dn-menu is-end" id="ex-ag-models" role="listbox"><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">deepseek-chat</span><span class="dn-menu-shortcut">对话，快</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">deepseek-reasoner</span><span class="dn-menu-shortcut">推理，慢一些</span></div></div></span></li>
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">连接</span><span class="dn-item-detail is-success">已连接，找到 2 个模型，2 分钟前</span></span><span class="dn-list-control"><button class="dn-button is-sm" type="button">测试连接</button></span></li>
  </ul>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">思考深度<button class="dn-icon-button dn-list-reset" type="button" aria-label="恢复成团队默认"><svg class="dn-icon" aria-hidden="true"><use href="#dn-undo"/></svg></button></span><span class="dn-item-detail">单独设置，团队默认是「低」</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-1-options" aria-label="思考深度">中</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">低</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">中</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">高</span></div></div></span></span></li>
  </ul>
</div>
```

```html
<div class="dn-builder-main">
  <h3>权限</h3>
  <p class="dn-builder-lede">它做事前什么时候停下来问你。只读的操作都不问。</p>
  <div class="dn-list" role="radiogroup" aria-label="整体权限">
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">每次都问</span><span class="dn-item-detail">新建、修改、发送前都先问你。</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level" checked></span><span class="dn-item-text"><span class="dn-item-title">只在外发前问</span><span class="dn-item-detail">发送、付费、删除前问你。团队默认。</span></span></label>
    <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">自动</span><span class="dn-item-detail">只在拿不准或要付费时问你。</span></span></label>
    <label class="dn-list-row is-risky"><span class="dn-choice-box"><input type="radio" name="ex-ag-level"></span><span class="dn-item-text"><span class="dn-item-title">完全放开</span><span class="dn-item-detail">所有操作都不问，包括发邮件和删除。</span></span></label>
  </div>
  <h4>例外</h4>
  <ul class="dn-list">
    <li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">发送邮件</span><span class="dn-item-detail">邮箱 lin@example.com</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-2-options" aria-label="发送邮件的权限">不允许</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-2-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">跟随整体</span></div><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">不允许</span></div></div></span></span></li>
  </ul>
  <button class="dn-button is-plain is-sm dn-builder-add" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>添加例外</button>
</div>
```

```html
<div class="dn-builder-main">
  <h3>工具</h3>
  <p class="dn-builder-lede">决定这个智能体能用哪些已连接的外部服务。</p>
  <ul class="dn-list">
    <li class="dn-list-row has-lead"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-document"/></svg></span><span class="dn-item-text"><span class="dn-item-title">笔记</span><span class="dn-item-detail">已连接，5 个操作</span></span><input class="dn-switch" type="checkbox" role="switch" checked aria-label="使用笔记"></li>
    <li class="dn-list-row is-sub"><span class="dn-item-text"><span class="dn-item-title">新建笔记</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-agent-settings-5-options" aria-label="新建笔记的权限">跟随整体</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-agent-settings-5-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">跟随整体</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">总是允许</span></div></div></span></span></li>
    <li class="dn-list-row has-lead"><span class="dn-mark" aria-hidden="true"><svg class="dn-icon"><use href="#dn-mail"/></svg></span><span class="dn-item-text"><span class="dn-item-title">邮箱</span><span class="dn-item-detail is-warning">授权过期，要重新登录</span></span><button class="dn-button is-sm" type="button">重新登录</button></li>
  </ul>
</div>
```

```html
<div class="dn-builder-main">
  <h3>定时任务</h3>
  <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">起草周报</span><span class="dn-item-detail">每周五 16:00，每次新开一个对话</span></span><span class="dn-list-control"><input class="dn-switch" type="checkbox" role="switch" checked aria-label="启用"><button class="dn-icon-button" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></span></li></ul>
  <button class="dn-button is-plain is-sm dn-builder-add" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>新建定时任务</button>
  <h4>最近运行</h4>
  <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">11月14日 16:00</span><span class="dn-item-detail">起草了周报，问了 1 个问题</span></span><span class="dn-list-control"><a class="dn-button is-plain is-sm" href="#">查看</a></span></li></ul>
</div>
```

```html
<div class="dn-sheet" role="dialog" aria-modal="true" aria-label="起草周报">
  <div class="dn-sheet-head"><div class="dn-sheet-heading"><h3 class="dn-sheet-title">起草周报</h3><p class="dn-sheet-description">下次运行：11月21日 周五 16:00</p></div></div>
  <div class="dn-sheet-content"><div class="dn-form">
    <div class="dn-field"><label class="dn-field-label" for="ex-task-name">名字</label><input class="dn-input" id="ex-task-name" value="起草周报"></div>
    <div class="dn-form-pair"><div class="dn-field"><label class="dn-field-label" for="ex-task-day">哪几天</label><input class="dn-input" id="ex-task-day" value="每周五"></div><div class="dn-field"><label class="dn-field-label" for="ex-task-time">几点</label><input class="dn-input" id="ex-task-time" value="16:00"></div></div>
    <div class="dn-field"><label class="dn-field-label" for="ex-task-prompt">发给它的话</label><textarea class="dn-input" id="ex-task-prompt" rows="2">按这周的笔记和日程起草周报。</textarea></div>
    <fieldset class="dn-choice-group"><legend>结果</legend><label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-task-dest" checked></span><span class="dn-choice-text"><span class="dn-choice-label">每次新开一个对话</span></span></label><label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-task-dest"></span><span class="dn-choice-text"><span class="dn-choice-label">接着上次的对话</span></span></label></fieldset>
  </div></div>
  <div class="dn-sheet-actions"><button class="dn-button" type="button">取消</button><button class="dn-button is-primary" type="button">保存</button></div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-lg`：试用栏收进顶栏按钮；窄于 `breakpoint-sm`：分类退为第一页，权限下拉折到名字下占满宽。

## Mac 应用

原生 SwiftUI 外壳；区块、变量和文案同网页。尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 独立窗口：左侧分类，中间内容（指令用 `TextEditor`，权限用 `.pickerStyle(.radioGroup)` 加 `Table`，模型用分组 `Form` 加钥匙串 `SecureField`），试用在 `.inspector`（⌥⌘I），发布在工具栏（⇧⌘P）。

```swift
NavigationSplitView {
    List(BuilderSection.allCases, selection: $section) { Label($0.title, systemImage: $0.symbol).badge($0.status(for: draft)) }
} detail: {
    switch section {
    case .instructions: InstructionsEditor(text: $draft.instructions, references: draft.references)
    case .permissions:
        Form {
            Picker("整体权限", selection: $draft.level) { ForEach(PermissionLevel.allCases) { Text($0.title).tag($0) } }.pickerStyle(.radioGroup)
            Section("例外") { ExceptionsTable(exceptions: $draft.exceptions) }
        }.formStyle(.grouped)
    case .model:
        Form {
            Toggle("跟随团队", isOn: $draft.model.followsTeam)
            Section {
                Picker("接口格式", selection: $draft.model.format) { Text("OpenAI").tag(APIFormat.openAI); Text("Anthropic").tag(APIFormat.anthropic) }.pickerStyle(.segmented)
                TextField("地址", text: $draft.model.baseURL).font(.body.monospaced())
                SecureField("API Key", text: $newKey, prompt: Text(draft.model.maskedKey))
                LabeledContent { Button("测试连接", action: testConnection) } label: { Text(connectionStatus) }
            }.disabled(draft.model.followsTeam)
        }.formStyle(.grouped)
    default: SectionView(section: section, draft: $draft)
    }
}.navigationTitle($draft.name).navigationSubtitle("草稿，已自动保存").inspector(isPresented: $showsTrial) { TrialChat(agent: draft) }.toolbar { Button("发布", action: publish).keyboardShortcut("p", modifiers: [.command, .shift]) }
```

```html
<div class="ex-mac is-tall">
  <nav class="ex-mac-sidebar" aria-label="配置分类">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">指令</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-model"/></svg><span class="dn-sidebar-label">模型</span><span class="dn-sidebar-count">deepseek-chat</span></a>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><span class="dn-sidebar-label">权限</span><span class="dn-sidebar-count">外发前问</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">周报助手</span><span class="dn-builder-state">草稿</span><button class="dn-button is-primary is-sm" type="button">发布</button></div>
    <div class="ex-mac-body dn-builder-main">
      <h3>权限</h3>
      <div class="dn-list" role="radiogroup" aria-label="整体权限">
        <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-mac-level"></span><span class="dn-item-text"><span class="dn-item-title">每次都问</span></span></label>
        <label class="dn-list-row"><span class="dn-choice-box"><input type="radio" name="ex-mac-level" checked></span><span class="dn-item-text"><span class="dn-item-title">只在外发前问</span><span class="dn-item-detail">团队默认。</span></span></label>
      </div>
      <h4>例外</h4>
      <ul class="dn-list"><li class="dn-list-row"><span class="dn-item-text"><span class="dn-item-title">发送邮件</span><span class="dn-item-detail">邮箱 lin@example.com</span></span><span class="dn-list-control"><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-label="发送邮件的权限">不允许</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg></span></span></li></ul>
    </div>
  </div>
</div>
```

## iPhone 应用

原生 iOS SwiftUI 外壳；区块、变量和文案同网页。iPad 用 Mac 结构与触控尺寸。

- 首页分类分组列表（行尾写状态），指令全屏编辑；底部「试用」sheet、右上角「发布」。

```swift
Form {
    Section { NavigationLink { InstructionsEditor(text: $draft.instructions) } label: { LabeledContent("指令", value: "\(draft.instructions.count) 字") }; NavigationLink { ModelView(model: $draft.model) } label: { LabeledContent("模型", value: draft.model.name) } }
    Section { NavigationLink { ToolsView(draft: $draft) } label: { LabeledContent("工具", value: draft.toolStatus) }; NavigationLink { LevelView(level: $draft.level) } label: { LabeledContent("权限", value: draft.level.title) } }
}.navigationTitle(draft.name).toolbar { Button("发布", action: publish) }.safeAreaInset(edge: .bottom) { Button("试用") { showsTrial = true }.buttonStyle(.bordered) }.sheet(isPresented: $showsTrial) { TrialChat(agent: draft).presentationDetents([.medium, .large]) }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch">
  <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
  <div class="ex-phone-body">
    <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>智能体</button><button class="dn-button is-primary is-sm" type="button">发布</button></div>
    <h3 class="ex-ios-large">周报助手</h3>
    <section class="dn-list-section"><ul class="dn-list">
      <li class="dn-list-row">指令<span class="dn-list-value">142 字</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      <li class="dn-list-row">模型<span class="dn-list-value">deepseek-chat</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
    </ul></section>
    <section class="dn-list-section"><ul class="dn-list">
      <li class="dn-list-row">工具<span class="dn-list-value is-soon">1 个要登录</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      <li class="dn-list-row">权限<span class="dn-list-value">只在外发前问</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
    </ul></section>
    <p class="dn-list-footer">草稿，已自动保存。发布后对所有人生效。</p>
  </div>
  <div class="ex-ios-dock"><span></span><button class="dn-glass dn-glass-button" type="button">试用</button><span></span></div>
</div></div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 新建 | 名字为空停在指令，编辑区给示例占位，试用栏提示测试 |
| 未发布改动 | 顶栏「草稿，已自动保存」+ 可点「发布」；无改动禁用发布（「已发布，日期」） |
| 异常/测不通 | 分类行尾 `warning`（「1 个要登录」「连不上」），行内写原因加「重新登录」 |
| 完全放开 | 说明变 `warning` 色；发布弹窗再确认不可逆操作 |
| 指令含时间 | 定时任务页提示「指令里提到了每周五，要建一个定时任务吗」加「新建」 |
| 发布/回退 | 弹窗写可选更新说明并进版本列表；选旧版打开为新草稿 |
| 只读 | 非管理员看共享智能体整页只读，写「由林一管理」，无「发布」 |

## 不要

- 把所有配置塞进一张长表单，权限埋在最底。
- 指令只给几行框、拆成角色/目标/语气/限制，或把定时写进指令。
- 先建「服务商」才能配模型、回显完整 API Key，或模型下拉不写快慢。
- 控件散着铺开、看不出团队默认与覆盖，或默认全部「总是允许」。
- 必须先发布或跳走才能试用。

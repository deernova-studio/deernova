# 表单与多步向导

新建对象或提交申请：新建项目、开通团队、提交报销。字段少一页填完；字段多且能清晰分组时分步、一屏一步。字段排布与校验见[表单](../../../deernova-style/references/components/form.md)，本页管步骤、草稿、确认与离开。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 关闭、标题（「新建项目」）、草稿状态（「草稿已保存」） | 是 |
| 步骤 | 左列步骤名，完成打勾可回点，当前步底色标出 | 三步及以上时 |
| 这一步 | 标题、一句说明与字段，不超 `form-max` 居中 | 是 |
| 底部操作 | 吸底：左「上一步」右「下一步」，末步写结果（「创建项目」） | 是 |
| 确认 | 末步列前文清单，每组右「修改」跳回 | 四步及以上时 |
| 预览 | 右侧随填写实时更新预览 | 否 |

- **十项以内无先后关系不拆分**；最多五步，用主题名（「基本信息」「成员」「权限」「确认」），不用百分比进度条。
- **已完成步骤随时可回点**，后续步骤显示名字但暂不可点；预设默认值，低频项收进「更多选项」。
- **点「下一步」校验整步**（失焦仅查格式），聚焦首个出错项；末步主按钮写结果。
- **每改即存草稿且关闭不拦人**（不弹「放弃修改？」），下次从断点继续。

## 网页

```css
.dn-wizard { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-wizard-steps { display: flex; flex-direction: column; gap: var(--row-gap); margin: 0; padding: var(--space-6) var(--space-3); border-right: var(--stroke-line) solid var(--line); list-style: none; }
.dn-wizard-steps > li > :is(a, span) { display: flex; align-items: center; gap: var(--space-2); min-height: var(--row-height); padding: 0 var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink-tertiary); font: var(--type-callout); text-decoration: none; }
.dn-wizard-steps > .is-done > a { color: var(--ink-secondary); }
.dn-wizard-steps > .is-done > a:hover { background: var(--fill-hover); color: var(--ink); }
.dn-wizard-steps > [aria-current="step"] > span { background: var(--fill-selected); color: var(--ink); font-weight: var(--weight-medium); }
.dn-wizard-num { display: grid; place-items: center; flex: none; width: 20px; height: 20px; border: var(--stroke-line) solid var(--line-control); border-radius: var(--radius-full); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: proportional-nums; }
.dn-wizard-num > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.is-done .dn-wizard-num { border-color: var(--accent); background: var(--accent); color: var(--on-accent); }
[aria-current="step"] .dn-wizard-num { border-color: var(--ink); color: var(--ink); }
.dn-wizard-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-wizard-body { flex: 1; min-height: 0; overflow-y: auto; padding: var(--space-6) max(var(--page-margin), calc((100% - var(--form-max)) / 2)) var(--space-8); }
.dn-wizard-title { margin: 0 0 var(--space-1); font: var(--type-title); }
.dn-wizard-lede { margin: 0 0 var(--space-6); color: var(--ink-secondary); font: var(--type-callout); }
.dn-wizard-foot { padding: var(--space-3) max(var(--page-margin), calc((100% - var(--form-max)) / 2)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-wizard-foot > div { display: flex; align-items: center; gap: var(--space-2); }
.dn-wizard-foot .is-primary { margin-left: auto; }
.dn-wizard-invite { display: flex; gap: var(--space-2); }
.dn-wizard-invite > .dn-input { flex: 1; min-width: 0; }
.dn-wizard-invite > .dn-button { height: var(--field-height); }
.dn-people { display: grid; margin: 0; padding: 0; list-style: none; }
.dn-people > li { display: grid; grid-template-columns: auto minmax(0, 1fr) 128px auto; align-items: center; gap: var(--space-3); min-height: calc(var(--row-height) + var(--space-4)); border-bottom: var(--stroke-line) solid var(--line); }
.dn-people .dn-item-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-people-role { grid-column: 3 / -1; justify-self: end; padding-right: var(--space-2); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-wizard-save { padding-inline: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-wizard-progress { display: none; margin-bottom: var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-recap { display: grid; gap: var(--space-5); }
.dn-recap > section { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-2) var(--space-4); padding-bottom: var(--space-5); border-bottom: var(--stroke-line) solid var(--line); }
.dn-recap h4 { margin: 0; font: var(--type-headline); }
.dn-recap .dn-props { grid-column: 1 / -1; grid-template-columns: 5em minmax(0, 1fr); }
.dn-recap .dn-props dd { padding-inline: 0; }
@media (hover: hover) { .dn-recap .dn-props dd:hover { background: none; } }
/* 窄屏：步骤列收起，这一步的标题上面写「第 2 步，共 4 步」；成员的角色换到名字下面一行 */
@media (max-width: 760px) {
  .dn-wizard { grid-template-columns: minmax(0, 1fr); }
  .dn-wizard-steps { display: none; }
  .dn-wizard-progress { display: block; }
  .dn-people > li { grid-template-columns: auto minmax(0, 1fr) auto; row-gap: var(--space-1); padding-block: var(--space-3); }
  .dn-people > li > .dn-avatar { grid-row: 1 / span 2; align-self: start; }
  .dn-people > li > .dn-select { grid-column: 2; grid-row: 2; justify-self: start; }
  .dn-people-role { grid-column: 3; grid-row: 1; }
  .dn-people > li > .dn-select { width: 128px; }
  .dn-people-role { padding-right: 0; }
  .dn-people > li > .dn-icon-button { grid-column: 3; grid-row: 1; }
}
```

第二步「成员」：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      <h2 class="dn-toolbar-title"><span>新建项目</span></h2>
      <div class="dn-toolbar-actions"><span class="dn-wizard-save">草稿已保存</span></div>
    </header>
    <div class="dn-wizard">
      <ol class="dn-wizard-steps" aria-label="步骤">
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>基本信息</a></li>
        <li aria-current="step"><span><span class="dn-wizard-num">2</span>成员</span></li>
        <li><span><span class="dn-wizard-num">3</span>权限</span></li>
        <li><span><span class="dn-wizard-num">4</span>确认</span></li>
      </ol>
      <div class="dn-wizard-main">
        <div class="dn-wizard-body">
          <h3 class="dn-wizard-title"><span class="dn-wizard-progress">第 2 步，共 4 步</span>成员</h3>
          <p class="dn-wizard-lede">谁一起做「发布 2.0」。以后在项目设置里还能加人。</p>
          <div class="dn-form">
            <div class="dn-field">
              <label class="dn-field-label" for="ex-wiz-invite">邀请</label>
              <div class="dn-wizard-invite"><input class="dn-input" id="ex-wiz-invite" type="email" placeholder="邮箱，多个用逗号隔开" aria-describedby="ex-wiz-invite-help"><button class="dn-button" type="button">添加</button></div>
              <p class="dn-field-help" id="ex-wiz-invite-help">对方会收到一封邮件，7 天内有效。</p>
            </div>
            <ul class="dn-people" aria-label="已添加的成员">
              <li><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一（你）</span><span class="dn-item-detail">lin@example.com</span></span><span class="dn-people-role">所有者</span></li>
              <li><span class="dn-avatar is-lg" aria-hidden="true">周</span><span class="dn-item-text"><span class="dn-item-title">周舟</span><span class="dn-item-detail">zhou@example.com</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-wizard-1-options" aria-label="周舟的角色">可以编辑</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-wizard-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以编辑</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">只能查看</span></div></div></span><button class="dn-icon-button" type="button" aria-label="移除周舟"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></li>
            </ul>
            <fieldset class="dn-choice-group">
              <legend>谁能找到这个项目</legend>
              <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-wiz-scope" checked></span><span class="dn-choice-text"><span class="dn-choice-label">只有成员</span></span></label>
              <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-wiz-scope"></span><span class="dn-choice-text"><span class="dn-choice-label">团队里所有人</span><span class="dn-choice-help">不是成员的人能看到名字，可以申请加入。</span></span></label>
            </fieldset>
          </div>
        </div>
        <div class="dn-wizard-foot"><div><button class="dn-button is-plain" type="button">上一步</button><button class="dn-button is-primary" type="button">下一步</button></div></div>
      </div>
    </div>
  </div>
</div>
```

末步确认：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-icon-button" type="button" aria-label="关闭"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      <h2 class="dn-toolbar-title"><span>新建项目</span></h2>
      <div class="dn-toolbar-actions"><span class="dn-wizard-save">草稿已保存</span></div>
    </header>
    <div class="dn-wizard">
      <ol class="dn-wizard-steps" aria-label="步骤">
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>基本信息</a></li>
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>成员</a></li>
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>权限</a></li>
        <li aria-current="step"><span><span class="dn-wizard-num">4</span>确认</span></li>
      </ol>
      <div class="dn-wizard-main">
        <div class="dn-wizard-body">
          <h3 class="dn-wizard-title"><span class="dn-wizard-progress">第 4 步，共 4 步</span>确认</h3>
          <p class="dn-wizard-lede">创建后会给 1 个人发邀请。</p>
          <div class="dn-recap">
            <section><h4>基本信息</h4><a class="dn-button is-plain is-sm" href="#">修改</a><dl class="dn-props"><dt>名称</dt><dd>发布 2.0</dd><dt>开始</dt><dd>12月7日</dd><dt>结束</dt><dd>2027年1月29日</dd></dl></section>
            <section><h4>成员</h4><a class="dn-button is-plain is-sm" href="#">修改</a><dl class="dn-props"><dt>成员</dt><dd>林一、周舟</dd><dt>可见范围</dt><dd>只有成员</dd></dl></section>
            <section><h4>权限</h4><a class="dn-button is-plain is-sm" href="#">修改</a><dl class="dn-props"><dt>邀请他人</dt><dd>只有所有者</dd><dt>分享链接</dt><dd>关闭</dd></dl></section>
          </div>
        </div>
        <div class="dn-wizard-foot"><div><button class="dn-button is-plain" type="button">上一步</button><button class="dn-button is-primary" type="button">创建项目</button></div></div>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 收起步骤列改在标题上显示「第 2 步，共 4 步」；底部操作贴键盘上方；确认页「修改」与组标题同行。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 附着窗口的定宽 `sheet` 顶行写步骤路径（「基本信息 › 成员 › 权限 › 确认」），右下放默认按钮（回车）、上一步与最左取消（Esc 存草稿关闭）。

```swift
.sheet(isPresented: $creating) {
    NavigationStack(path: $steps) {
        BasicInfoStep(draft: $draft)
            .navigationDestination(for: Step.self) { step in StepView(step: step, draft: $draft) }
    }
    .frame(width: 520, height: 460)
    .safeAreaInset(edge: .top) { StepTrail(steps: Step.allCases, current: steps.last ?? .basics) }
    .toolbar {
        ToolbarItem(placement: .cancellationAction) { Button("取消", action: close) }
        ToolbarItem(placement: .confirmationAction) { Button(isLast ? "创建项目" : "下一步", action: next).keyboardShortcut(.defaultAction) }
    }
}
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">新建项目</span></div>
  <p class="dn-wizard-trail"><span>基本信息</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span aria-current="step">成员</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span>权限</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span>确认</span></p>
  <div class="ex-mac-form">
    <div class="dn-field">
      <label class="dn-field-label" for="ex-mac-wiz-invite">邀请</label>
      <div class="dn-wizard-invite"><input class="dn-input" id="ex-mac-wiz-invite" type="email" placeholder="邮箱，多个用逗号隔开"><button class="dn-button" type="button">添加</button></div>
    </div>
    <ul class="dn-people" aria-label="已添加的成员">
      <li><span class="dn-avatar is-lg" aria-hidden="true">林</span><span class="dn-item-text"><span class="dn-item-title">林一（你）</span><span class="dn-item-detail">lin@example.com</span></span><span class="dn-people-role">所有者</span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">周</span><span class="dn-item-text"><span class="dn-item-title">周舟</span><span class="dn-item-detail">zhou@example.com</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-wizard-3-options" aria-label="周舟的角色">可以编辑</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-wizard-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">可以编辑</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">只能查看</span></div></div></span><button class="dn-icon-button" type="button" aria-label="移除周舟"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></li>
    </ul>
    <div class="dn-form-actions"><button class="dn-button" type="button">取消</button><button class="dn-button" type="button">上一步</button><button class="dn-button is-primary" type="button">下一步</button></div>
  </div>
</div>
```

```css
.dn-wizard-trail { display: flex; align-items: center; justify-content: center; gap: var(--space-1); margin: 0; padding: 0 var(--space-4) var(--space-3); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-wizard-trail > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-wizard-trail > [aria-current="step"] { color: var(--ink); font-weight: var(--weight-medium); }
.dn-form-actions > .dn-button.is-plain:first-child { margin-right: auto; }
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 全屏 sheet 内 `NavigationStack` 逐页推进，左上「取消」、右上「下一步」（末步「创建」），标题下写「2 / 4」，分组 `Form` 成员左滑移除。

```swift
NavigationStack(path: $steps) {
    BasicInfoStep(draft: $draft)
        .navigationDestination(for: Step.self) { step in
            StepView(step: step, draft: $draft).navigationTitle(step.title)
                .navigationSubtitle("\(step.number) / \(Step.allCases.count)")
                .toolbar { ToolbarItem(placement: .confirmationAction) { Button(step.isLast ? "创建" : "下一步", action: next) } }
        }
        .toolbar { ToolbarItem(placement: .cancellationAction) { Button("取消", action: close) } }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="上一步"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">成员<small class="dn-wizard-count">2 / 4</small></span><button class="dn-button is-plain is-sm" type="button">下一步</button></div>
      <div class="dn-wizard-invite"><input class="dn-input" type="email" placeholder="邮箱" aria-label="邀请"><button class="dn-button" type="button">添加</button></div>
      <ul class="dn-list">
        <li class="dn-list-row">林一（你）<span class="dn-list-value">所有者</span></li>
        <li class="dn-list-row">周舟<span class="dn-list-value">可以编辑</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">谁能找到<span class="dn-list-value">只有成员</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">对方会收到一封邮件，7 天内有效。</p></section>
    </div>
  </div>
</div>
```

```css
.dn-wizard-count { display: block; color: var(--ink-tertiary); font: var(--type-caption); }
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 下一步报错 | 留在当前步写改法并聚焦第一项，步骤不打勾 |
| 回改影响后续 | 取消受影响步骤的勾，名称后写「需要重新确认」 |
| 草稿保存失败 | 「草稿已保存」换 `warning`「没能保存草稿」加「重试」，不阻断填写 |
| 接着草稿填 | 停在离开步，顶部「接着上次的草稿，11月18日」加「重新开始」 |
| 正在创建 | 主按钮保宽换加载动效加「正在创建」，字段不可再点 |
| 创建失败 | 留确认页，顶部[横幅](../../../deernova-style/references/components/banner.md)写原因并可点跳回该项 |
| 创建成功 | 直接进入新项目（不弹成功提示），移除草稿 |

## 不要

- 三四个字段硬拆成多步，或步骤只写「第一步」不写内容名。
- 顶部放百分比进度条或「还差一点就完成了！」。
- 打字时标红报错，或仅靠红星标必填。
- 关闭时弹窗拦人、按钮只写「完成」「提交」，或创建后弹撒花窗。

# 表单

将[文本框](text-field.md)、[选择控件](choice.md)、[下拉选择](menu.md)组织为可填写和提交的表单：分组、标签位置、校验与提交。

**需要提供**：字段与分组、标签和说明、必填标记、校验规则与文案、提交/取消动作及结果。

## 尺寸

<!-- tokens:form -->
| Token | 桌面<br>Web 应用、macOS 内容区 | 触控<br>iOS、iPadOS、Web 触屏 | 舒展<br>官网与文档 | 用途 |
| --- | --- | --- | --- | --- |

| Token | 值 | 用途 |
| --- | --- | --- |
| `form-label-width` | `160px` | 标签在左的表单里标签栏的宽度。 |
<!-- /tokens -->

## 布局

- 单栏，宽不超过 `form-max`。无关字段不并排；仅天然成对的项（省市、起止日期）等高并排，容器窄于 360 时折叠成单栏。
- **标签在上（默认）**：`callout`、`weight-medium`、`ink-secondary`；下方说明用 `caption`、`ink-tertiary`，只写后果和隐性格式要求（见[文案](../foundations/writing.md)）。
- **标签在左（`is-aside`）**：仅宽屏设置页用。标签宽 `form-label-width`、右对齐至控件左侧 `space-4`，对准控件首行；容器窄于 440 时自动退回标签在上。
- 组标题用 `headline`，可选配 `callout`、`ink-secondary` 说明；长设置页按钮区可吸底并加 1px `line` 顶线。
- 按钮区放末尾：主按钮在右，取消在左；触屏整页表单加 `is-stack`（通栏、主按钮在上）。

| 关系 | 距离（桌面） |
| --- | --- |
| 标签 → 输入框 | `space-2`（8） |
| 输入框 → 说明或错误 | `space-1`（4） |
| 组标题 → 说明 | `space-1`（4） |
| 组标题或说明 → 第一个字段 | `space-3`（12） |
| 字段 → 字段 | `gap-field`（16） |
| 分组 → 分组；横幅 → 内容 | `gap-field` × 2（32） |
| 最后字段 → 按钮区 | `gap-group`（24） |

## 必填和可选

- 标少数派：多数必填时在可选项后加 `ink-tertiary` 的「（可选）」；反之标「（必填）」。不单用红星号。
- 必填项加 `required` 和 `aria-required="true"`。

## 校验

- **时机**：失焦时校验，不在首字输入时报错；改对立即清除；提交时全量校验。
- **展示**：框体换 `danger-soft` 底，下方换 `danger` 纠错文案（「密码至少 8 位，还差 3 位」），不写「格式错误」。
- **提交失败**：顶部出[横幅](banner.md)（「有 2 处需要修改」）列出字段并可跳转，焦点移至首个出错字段。服务端字段错误同规则原地显示。

## 提交

- 主按钮写具体动作（「创建项目」「保存修改」），不写「提交」「确定」。
- **提交中**：主按钮加 `aria-busy="true"` 原位居中转圈，宽度不变（见[按钮](button.md)）；字段保持可读但防重复提交。
- **成功**：留原页用[轻提示](banner.md)「已保存」；跳转新页直接进，不再弹提示。
- 无改动可禁用保存；带未保存修改离开前询问「放弃修改？」。

## Web

```css
.dn-form { container-type: inline-size; display: grid; gap: var(--gap-field); width: min(100%, var(--form-max)); }
.dn-form-section { display: grid; gap: var(--gap-field); margin: 0; padding: 0; border: 0; min-width: 0; }
/* 分组之间、横幅和下面的内容之间是字段间距的 2 倍；按钮区前是 gap-group。 */
.dn-form > .dn-form-section + .dn-form-section, .dn-form > .dn-banner + * { margin-top: var(--gap-field); }
.dn-form > .dn-form-actions { margin-top: calc(var(--gap-group) - var(--gap-field)); }
.dn-form-section > legend, .dn-form-title { margin: 0 0 var(--space-3); padding: 0; color: var(--ink); font: var(--type-headline); }
.dn-form-desc { margin: calc(var(--space-1) - var(--space-3)) 0 calc(var(--space-3) - var(--gap-field)); color: var(--ink-secondary); font: var(--type-callout); }
.dn-form-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3); }
.dn-optional { color: var(--ink-tertiary); font-weight: var(--weight-regular); }
.dn-form-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: var(--gap-stack); }
.dn-form-actions.is-stack { flex-direction: column-reverse; align-items: stretch; }
.dn-form.is-aside .dn-field { grid-template-columns: var(--form-label-width) minmax(0, 1fr); column-gap: var(--space-4); align-items: start; }
/* 标签和控件的第一行按中线对齐：多行文本框、复选框组也对齐第一行。 */
.dn-form.is-aside .dn-field-label { padding-top: calc((var(--field-height) - var(--type-callout-line)) / 2); text-align: end; }
.dn-form.is-aside :is(.dn-field-help, .dn-field-foot) { grid-column: 2; }
@container (max-width: 360px) {
  .dn-form-pair { grid-template-columns: minmax(0, 1fr); }
}
/* 标签栏 160 加控件至少 240：放不下就改回标签在上。 */
@container (max-width: 440px) {
  .dn-form.is-aside .dn-field { grid-template-columns: minmax(0, 1fr); }
  .dn-form.is-aside .dn-field-label { padding-top: 0; text-align: start; }
  .dn-form.is-aside :is(.dn-field-help, .dn-field-foot) { grid-column: auto; }
}
```

```html
<form class="dn-form" novalidate>
  <div class="dn-banner" role="alert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-error"/></svg><div class="dn-banner-text"><p class="dn-banner-title">有 1 处需要修改</p><p class="dn-banner-body">项目名称</p></div></div>
  <fieldset class="dn-form-section">
    <legend>新项目</legend>
    <div class="dn-field">
      <label class="dn-field-label" for="pname">项目名称</label>
      <input class="dn-input" id="pname" value="d" aria-invalid="true" aria-describedby="pname-help" required>
      <p class="dn-field-help is-error" id="pname-help">名称至少需要 2 个字，还差 1 个。</p>
    </div>
    <div class="dn-field">
      <label class="dn-field-label" for="pdesc">描述<span class="dn-optional">（可选）</span></label>
      <input class="dn-input" id="pdesc" placeholder="一句话说明这个项目做什么">
    </div>
    <div class="dn-form-pair">
      <div class="dn-field"><label class="dn-field-label" for="pstart">开始日期</label><input class="dn-input" id="pstart" value="2026-11-10"></div>
      <div class="dn-field"><label class="dn-field-label" for="pend">结束日期</label><input class="dn-input" id="pend" value="2026-12-20"></div>
    </div>
  </fieldset>
  <div class="dn-form-actions">
    <button class="dn-button" type="button">取消</button>
    <button class="dn-button is-primary" type="submit">创建项目</button>
  </div>
</form>
```

## SwiftUI

使用 `Form` + `Section` 获得系统分组和间距；Mac 设置页用 `.formStyle(.grouped)`。错误信息放字段下方 `Text`（`.foregroundStyle(.danger)`），提交和取消放 `.toolbar` 的 `confirmationAction` 与 `cancellationAction`。

## 不要

- 多栏表单或把无关字段并排。
- 输入首字就报错、写「格式错误」或只把边框/星号变红。
- 提交时禁用整张表单、按钮宽度跳动，或留页成功却无反馈。
- 组标题紧贴首字段标签，或分组间距与字段间距一样。
- 按钮写「提交」「确定」，或把主按钮放左边。

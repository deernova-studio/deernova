# 登录与首次打开

用户首次接触应用的两页：登录（含注册与找回）和登录后首屏。两页都是任务流，越快进入产品越好。

## 区块

### 登录

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 页眉 | 左上角字标，点回官网（同[主页](home.md)） | 是 |
| 标题 | 宋体（`--font-display`）「登录 Acme」，不加欢迎语 | 是 |
| 邮箱 | 邮箱框 + 占满宽度的主按钮「继续」 | 是 |
| 其他方式 | 主按钮下方普通按钮（「用 Apple 账号继续」），最多 2 个 | 否 |
| 切换 | 底部文字按钮「还没有账号？注册」 | 是 |

- **先填邮箱、同页展开、免密优先。** 邮箱（`type="email"` `autocomplete="username"`）后同页展开 6 位验证码（`autocomplete="one-time-code"` `inputmode="numeric"`）或密码（`autocomplete="current-password"`、可显隐及「忘记密码」）保持自动填充；未注册邮箱直接建号，不先让用户二选一。
- 360px 窄栏水平居中、垂直按 2:3 略偏上，默认无卡片边框与背景图。

### 带品牌主视觉

仅在登录页需要展示产品自有主视觉时使用；首次打开与应用内回纯色纸面（规范见[接入自家品牌](../../../deernova-style/references/foundations/brand.md)）。

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 背景 | 产品自有主视觉铺满（`object-fit: cover`），图上不放字 | 是 |
| 表单卡片 | 不透明 `surface` 卡片（1px `line` 边、`radius-lg`、无阴影），内放默认表单 | 是 |
| 字标 | 从页眉移入卡片最上方 | 是 |

- 卡片保持不透明（不做磨砂半透明），窄于 760 隐藏背景图；不用渐变、光晕、网格、噪点或 Deernova 的麋鹿/网点插画凑背景。

### 首次打开

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 应用骨架 | 侧边栏与顶栏照常出现 | 是 |
| 空内容区 | [空状态](../../../deernova-style/references/components/empty-state.md)：标题、一句话、「新建笔记」与「导入」 | 是 |
| 单个问题 | 仅问会改变首屏的问题，且可跳过 | 否 |

- 不做欢迎轮播或遮罩导览；功能首次用到时给[气泡提示](../../../deernova-style/references/components/tooltip.md)，权限按需申请；示例内容只放一条真能用且可删的笔记（「快捷键」）。

## 网页

```css
.dn-auth { display: grid; grid-template-rows: auto minmax(0, 1fr); min-height: 100%; background: var(--canvas); }
.dn-auth-header { display: flex; align-items: center; height: var(--toolbar-height); padding: 0 var(--page-margin); }
.dn-auth-main { display: grid; grid-template-rows: 2fr auto 3fr; padding: 0 var(--page-margin); }
.dn-auth-form { grid-row: 2; display: grid; gap: var(--space-4); width: min(100%, 360px); margin-inline: auto; }
.dn-auth-title { margin: 0 0 var(--space-2); font: var(--weight-semibold) var(--type-display-size)/var(--type-display-line) var(--font-display); letter-spacing: var(--type-display-tracking); }
.dn-auth-form > .dn-button { width: 100%; justify-content: center; }
.dn-auth-or { display: flex; align-items: center; gap: var(--space-3); margin: var(--space-1) 0; color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-auth-or::before, .dn-auth-or::after { content: ""; flex: 1; border-top: var(--stroke-line) solid var(--line); }
.dn-auth-switch { display: flex; align-items: center; justify-content: center; margin: var(--space-2) 0 0; color: var(--ink-secondary); font: var(--type-callout); }
.dn-auth-switch > .dn-button.is-plain { min-width: 0; margin-left: calc(var(--button-padding-x-sm) * -1 + var(--space-1)); color: var(--ink); }
.dn-auth-legal { margin: 0; color: var(--ink-tertiary); font: var(--type-footnote); text-align: center; }
.dn-auth-legal a { color: inherit; }
.dn-first-menu, .dn-first-more { display: none; }
.dn-auth.is-brand { position: relative; isolation: isolate; grid-template-rows: minmax(0, 1fr); }
.dn-auth-art { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; }
.dn-auth.is-brand .dn-auth-form { width: min(100%, 424px); box-sizing: border-box; padding: var(--space-8); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-lg); background: var(--surface); }
.dn-auth.is-brand .dn-auth-form > .dn-site-mark { justify-self: start; margin-bottom: var(--space-4); }
@media (max-width: 760px) {
  .dn-first-menu, .dn-first-more { display: grid; }
  .dn-first-import { display: none; }
  .dn-auth-art { display: none; }
  .dn-auth.is-brand .dn-auth-form { width: min(100%, 360px); padding: 0; border: 0; background: none; }
}
```

```html
<div class="dn-auth ex-page is-tall" data-density="comfortable">
  <header class="dn-auth-header"><a class="dn-site-mark" href="#">acme</a></header>
  <main class="dn-auth-main"><form class="dn-auth-form">
    <h2 class="dn-auth-title">登录 Acme</h2>
    <div class="dn-field"><label class="dn-field-label" for="ex-auth-email">邮箱</label><input class="dn-input" id="ex-auth-email" type="email" autocomplete="username" value="lin@example.com"></div>
    <button class="dn-button is-primary is-lg" type="submit">继续</button>
    <p class="dn-auth-or">或者</p>
    <button class="dn-button is-lg" type="button">用 Apple 账号继续</button>
    <p class="dn-auth-switch">还没有账号？<button class="dn-button is-plain is-sm" type="button">注册</button></p>
    <p class="dn-auth-legal">继续即表示你同意<a href="#">服务条款</a>和<a href="#">隐私说明</a>。</p>
  </form></main>
</div>
```

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="侧边栏"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span><span class="dn-sidebar-count">⌘K</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg><span class="dn-sidebar-label">收藏</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-first-menu" type="button" aria-label="打开侧边栏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>全部笔记</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button dn-first-more" type="button" aria-label="更多"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div></header>
    <div class="dn-app-content"><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg><p class="dn-empty-title">写下第一条笔记</p><p class="dn-empty-body">标题和待办会在你打字时自动成形。</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">新建笔记</button><button class="dn-button is-lg dn-first-import" type="button">导入…</button></div></div></div></div>
  </div>
</div>
```

带品牌主视觉（用时替换示例网点图）：

```html
<div class="dn-auth is-brand ex-page is-tall" data-density="comfortable">
  <img class="dn-auth-art" src="assets/examples/halftone-light.png" alt="">
  <main class="dn-auth-main"><form class="dn-auth-form">
    <a class="dn-site-mark" href="#">acme</a>
    <h2 class="dn-auth-title">登录 Acme</h2>
    <div class="dn-field"><label class="dn-field-label" for="ex-brand-email">邮箱</label><input class="dn-input" id="ex-brand-email" type="email" autocomplete="username" value="lin@example.com"></div>
    <button class="dn-button is-primary is-lg" type="submit">继续</button>
    <p class="dn-auth-or">或者</p>
    <button class="dn-button is-lg" type="button">用 Apple 账号继续</button>
    <p class="dn-auth-switch">还没有账号？<button class="dn-button is-plain is-sm" type="button">注册</button></p>
    <p class="dn-auth-legal">继续即表示你同意<a href="#">服务条款</a>和<a href="#">隐私说明</a>。</p>
  </form></main>
</div>
```

### 窄屏和手机浏览器

- 登录表单占满宽度（留 `page-margin`）并隐藏背景图，弹出键盘时「继续」仍可见；首次打开收起侧边栏并把导入收进「更多」。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 小窗口或 sheet 内放邮箱、继续与「通过 Apple 登录」（支持钥匙串/通行密钥）；首次打开即主窗侧边栏加 `ContentUnavailableView`。

```swift
VStack(alignment: .leading, spacing: Deernova.space4) {
    Text("登录 Acme").font(.deernovaDisplay)
    TextField("邮箱", text: $email).textContentType(.username)
    Button("继续", action: continueWithEmail).buttonStyle(.borderedProminent).keyboardShortcut(.defaultAction)
    SignInWithAppleButton(.signIn, onRequest: configure, onCompletion: handle)
}.frame(width: 320).padding(Deernova.space8)
```

```html
<div class="ex-mac is-small">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div></div>
  <div class="ex-mac-pad"><form class="dn-auth-form"><h2 class="dn-auth-title">登录 Acme</h2><div class="dn-field"><label class="dn-field-label" for="ex-mac-email">邮箱</label><input class="dn-input" id="ex-mac-email" type="email" autocomplete="username" value="lin@example.com"></div><button class="dn-button is-primary is-lg" type="submit">继续</button><button class="dn-button is-lg" type="button">通过 Apple 登录</button></form></div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 表单置于上半屏避开键盘，验证码设 `.textContentType(.oneTimeCode)`，主按钮固定在安全区上方。

```swift
Form {
    TextField("邮箱", text: $email).textContentType(.username).keyboardType(.emailAddress)
    if codeSent { TextField("验证码", text: $code).textContentType(.oneTimeCode) }
}.safeAreaInset(edge: .bottom) { Button("继续", action: next).buttonStyle(.borderedProminent).controlSize(.large) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body"><div class="ex-ios-nav"></div><form class="dn-auth-form"><h2 class="dn-auth-title">登录 Acme</h2><div class="dn-field"><label class="dn-field-label" for="ex-ios-email">邮箱</label><input class="dn-input" id="ex-ios-email" type="email" autocomplete="username" value="lin@example.com"></div><button class="dn-button is-primary is-lg" type="submit">继续</button><button class="dn-button is-lg" type="button">通过 Apple 登录</button></form></div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 邮箱格式不对 | 失焦后在框下说明（「邮箱少了 @」），不在输入首字时报错 |
| 验证码错误/过期 | 框下说明加「重新发送」和倒计时 |
| 发送中 | 「继续」保持宽度，换成 `spinner` 加「正在发送」 |
| 账号被停用 | 整页说明原因与联系方式，不只写「登录失败」 |
| 邀请链接进入 | 自动填好邮箱，标题写「加入 设计组」 |

## 不要

- 无自有主视觉时用渐变、光晕、网格、噪点或 Deernova 麋鹿/网点插画凑背景。
- 在背景图上放口号介绍，或给表单卡片加阴影、磨砂半透明效果。
- 加「欢迎回来！」、把邮箱密码拆成两页，或先让人二选一登录/注册。
- 验证码输错清空整个框，或进应用后连弹欢迎轮播与一堆权限请求。

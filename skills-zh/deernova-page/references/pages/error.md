# 整页错误

整页无法加载（找不到、无权限、服务出错、离线、维护、版本过旧）时的页面。说清发生了什么并给出最直接的出路。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 骨架 | 应用内保留侧边栏和顶栏，错误只占内容区；官网保留页眉和页脚 | 是 |
| 标题 | 平实说明（「这一页不在了」），不写状态码或「出错了」 | 是 |
| 一句话 | 原因以及是否由用户引起 | 是 |
| 一条路 | 一个主操作（重试、申请访问、返回列表、搜索），最多加一个次要操作 | 是 |
| 错误码 | 仅客服排查需要时附句末或收进「复制错误详情」 | 否 |

- 应用内把[空状态](../../../deernova-style/references/components/empty-state.md)居中放在内容区并保持侧边栏可用；官网 404 复用[主页](home.md)首屏分栏（宋体标题、一句话、搜索框、右侧网点插画）。
- 能自动恢复的（断网重连、维护结束）自动刷新；已改地址的直接重定向。

## 网页

```css
.dn-error-search { width: min(100%, 360px); }
.dn-error-home { justify-self: start; margin-left: calc(var(--button-padding-x-md) * -1); }
.dn-error-menu { display: none; }
.dn-error-empty .dn-empty-body, .dn-error-hero .dn-hero-lede { text-wrap: balance; }
@media (max-width: 960px) {
  .dn-error-hero { min-height: 0; }
  .dn-error-hero .dn-hero-art { height: 32svh; }
  .dn-error-hero .dn-hero-copy { align-content: start; }
}
@media (max-width: 760px) {
  .dn-error-search { width: 100%; }
  .dn-error-menu { display: grid; }
  .dn-error-empty { width: 100%; }
  .dn-error-empty .dn-empty-actions { flex-direction: column; align-items: stretch; align-self: stretch; }
}
```

官网 404（复用主页首屏）：

```html
<div class="dn-site ex-page" data-density="comfortable">
  <header class="dn-site-header"><a class="dn-site-mark" href="#">acme</a><nav class="dn-site-nav" aria-label="主导航"><a href="#">文档</a><a href="#">更新记录</a><a href="#">定价</a></nav><button class="dn-icon-button dn-site-menu" type="button" aria-label="菜单"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
  <section class="dn-hero dn-error-hero">
    <div class="dn-hero-copy">
      <h2 class="dn-hero-title">这一页不在了。</h2>
      <p class="dn-hero-lede">它可能换了地址。搜一下，或者回到首页。</p>
      <label class="dn-input-group dn-error-search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="搜索文档和更新记录" aria-label="搜索"></label>
      <button class="dn-button is-plain dn-error-home" type="button">回到首页</button>
    </div>
    <figure class="dn-hero-art"><img class="is-light" src="assets/examples/halftone-light.png" alt=""><img class="is-dark" src="assets/examples/halftone-dark.png" alt=""></figure>
  </section>
</div>
```

应用内无权限（保留侧边栏）：

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="侧边栏"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span><span class="dn-sidebar-count">128</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">设计组</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-error-menu" type="button" aria-label="打开侧边栏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>设计组</span></h2></header>
    <div class="dn-app-content"><div class="dn-centered"><div class="dn-empty dn-error-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">这个文件夹属于设计组</p><p class="dn-empty-body">向管理员林一申请后就能查看和编辑。</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">申请访问</button><button class="dn-button is-plain is-lg" type="button">回到全部笔记</button></div></div></div></div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 应用内收起侧边栏、居中错误并让主按钮占满一行；官网 404 将插画移至标题上方或隐藏，搜索框占满一行。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 内容区用 `ContentUnavailableView` 并保持侧边栏与工具栏可用；离线时在工具栏下放横幅并自动恢复，不弹系统警告框。

```swift
ContentUnavailableView { Label("这个文件夹属于设计组", systemImage: "lock") }
    description: { Text("向管理员林一申请后就能查看和编辑。") }
    actions: { Button("申请访问", action: requestAccess).buttonStyle(.borderedProminent) }
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="侧边栏"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span></a><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-folder"/></svg><span class="dn-sidebar-label">设计组</span></a></nav>
  <div class="ex-mac-main"><div class="ex-mac-bar"><span class="ex-mac-title">设计组</span></div><div class="ex-mac-body"><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">这个文件夹属于设计组</p><p class="dn-empty-body">向管理员林一申请后就能查看和编辑。</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">申请访问</button></div></div></div></div></div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- `ContentUnavailableView` 视觉居中（底部标签栏可用、主按钮占满宽度）；离线时导航栏下显示横幅和已缓存内容。

```swift
ContentUnavailableView("这个文件夹属于设计组", systemImage: "lock", description: Text("向管理员林一申请后就能查看和编辑。"))
    .safeAreaInset(edge: .bottom) { Button("申请访问", action: requestAccess).buttonStyle(.borderedProminent).controlSize(.large) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body"><div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>全部笔记</button></div><div class="dn-centered"><div class="dn-empty"><svg class="dn-icon" aria-hidden="true"><use href="#dn-permission"/></svg><p class="dn-empty-title">这个文件夹属于设计组</p><p class="dn-empty-body">向管理员林一申请后就能查看和编辑。</p><div class="dn-empty-actions"><button class="dn-button is-primary is-lg" type="button">申请访问</button></div></div></div></div>
  </div>
</div>
```

## 状态

| 情况 | 标题 | 一条路 |
| --- | --- | --- |
| 找不到（404） | 这一页不在了 | 搜索框加常用入口 |
| 无权限（403） | 这个文件夹属于设计组 | 「申请访问」（已申请则写「已申请，等待林一批准」） |
| 服务出错（500） | 页面没有加载出来 | 「重试」加次要操作「复制错误详情」 |
| 离线 | 现在没有网络 | 展示已缓存内容，联网后自动刷新 |
| 维护中 | Acme 正在维护 | 预计恢复时间（「大约 15:30」）与状态页链接 |
| 版本太旧 | 需要更新到新版本 | 「更新」，说明当前数据不会丢 |

## 不要

- 标题写「404」「Oops!」「出错了」，或用俏皮话和道歉代替说明。
- 去掉页眉和导航，或应用内出错就替换整窗、隐藏侧边栏。
- 把堆栈、请求 ID 直接摊在页面上、联网或维护结束后仍要手动刷新，或在应用内错误页放插画。

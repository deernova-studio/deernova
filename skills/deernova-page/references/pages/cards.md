# 卡片页

一组以画面为主、用来浏览的条目：文档缩略图、设计稿、相册、模板。用户是在「看一眼挑一个」，不是逐条比较。条目都是一样的文字、要比较属性时，用[列表页](list.md)或[表格](../../../deernova-style/references/components/table.md)，扫读更快。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 当前范围的名字、新建，可以加列表和卡片的视图切换 | 是 |
| 筛选行 | 一个[分段控件](../../../deernova-style/references/components/segmented.md)切换范围（全部、我的、共享），右边排序 | 否 |
| 卡片网格 | 等宽的卡片，按可用宽度自动增减列数，间距 `card-gap` | 是 |
| 加载更多 | 网格末尾一个「加载更多」按钮，或者滚到底自动接上 | 条目多时 |

每张卡片从上到下：

1. **预览**：固定宽高比（文档 4 : 3，照片 1 : 1 或 3 : 2），整张卡片宽度。没有图时用内容本身的缩略（文档的前几行），不用占位插画。
2. **标题**：一行，截断。
3. **一个次要信息**：修改时间或作者，二选一。

- 卡片用 style 的[带预览的卡片](../../../deernova-style/references/components/card.md#带预览的卡片)。整张卡片是一个链接。卡片里不放主按钮；更多操作在悬停时出现在预览右上角，或者右键菜单。
- 同一行的卡片顶部对齐。一个网格只用一种预览比例，预览高度固定，所以整行自然等高；不要靠截断标题去凑。
- 选中、拖动排序这些状态用 `fill-selected` 和描边表达，不加阴影。

## 网页

HTML 和 CSS 的写法，Web 应用和官网都按这一节做。窄屏和手机浏览器见本节最后。

```css
.dn-gallery-bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-stack); margin-bottom: var(--space-4); }
.dn-gallery-bar > :last-child:not(:first-child) { margin-left: auto; }
.dn-gallery-more { display: flex; justify-content: center; margin-top: var(--gap-group); }
```

预览占主体，下面只有标题和时间；范围用分段控件切换，排序在最右边：

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>文档</span></h2>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="列表视图"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button>
        <button class="dn-icon-button" type="button" aria-label="新建文档"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-gallery-bar">
        <div class="dn-segmented" role="group" aria-label="范围">
          <button type="button" aria-pressed="true">全部</button>
          <button type="button" aria-pressed="false">我的</button>
          <button type="button" aria-pressed="false">共享</button>
        </div>
        <button class="dn-button is-plain" type="button">最近修改<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      </div>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方：七位受访者里有五位没找到「归档」。下一轮把归档放回侧边栏，搜索框挪到顶栏中间。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a>
        <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>三件事：设置页上线、搜索支持文件夹、iPad 版进入测试。每件事一位负责人，每两周对一次进度。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>设计周会记录</strong>本周定下三件事：按钮之间统一留 8，表格放不下时改成列表，空状态不放插图。</p></div><div class="dn-tile-text"><span class="dn-tile-title">设计周会记录</span><span class="dn-tile-meta">12月3日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>新人上手清单</strong>第一天：开通账号、加入频道、读完团队手册。第一周：跟一次发布，写一篇自己的上手笔记。</p></div><div class="dn-tile-text"><span class="dn-tile-title">新人上手清单</span><span class="dn-tile-meta">11月28日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>用户调研提纲</strong>先问最近一次用它做了什么，再问哪一步停下来了。不问「你喜不喜欢」，只问做了什么。</p></div><div class="dn-tile-text"><span class="dn-tile-title">用户调研提纲</span><span class="dn-tile-meta">11月20日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>支付超时复盘</strong>重试间隔从 2 秒改成指数退避，上限 30 秒。超时的订单不再自动取消，先查一次支付状态。</p></div><div class="dn-tile-text"><span class="dn-tile-title">支付超时复盘</span><span class="dn-tile-meta">11月10日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview is-pending"></div><div class="dn-tile-text"><span class="dn-tile-title">杭州周末去哪儿</span><span class="dn-tile-meta">11月2日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>读书笔记：《设计中的设计》</strong>好的设计是把已知的东西重新变得陌生。作者拿纸和日常用品当例子，讲怎么重新看见它们。</p></div><div class="dn-tile-text"><span class="dn-tile-title">读书笔记：《设计中的设计》</span><span class="dn-tile-meta">10月30日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>年会节目单</strong>开场短片 5 分钟，之后是各组的节目，每组不超过 8 分钟。最后是自由时间，节目顺序见附件。</p></div><div class="dn-tile-text"><span class="dn-tile-title">年会节目单</span><span class="dn-tile-meta">10月21日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>API 命名约定</strong>资源名用复数，动作交给 HTTP 方法；时间都用 ISO 8601，金额用分。</p></div><div class="dn-tile-text"><span class="dn-tile-title">API 命名约定</span><span class="dn-tile-meta">10月9日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>十月团建方案</strong>两个方案：去山里过两天，或者在附近走一走再吃晚饭。预算每人 600 以内，周五前定下来。</p></div><div class="dn-tile-text"><span class="dn-tile-title">十月团建方案</span><span class="dn-tile-meta">9月26日</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>组件命名约定</strong>类名用 dn- 开头，状态用 is- 开头；同一个组件的部分用连字符接在后面。</p></div><div class="dn-tile-text"><span class="dn-tile-title">组件命名约定</span><span class="dn-tile-meta">9月12日</span></div></a>
      </div>
      <div class="dn-gallery-more"><button class="dn-button" type="button">加载更多</button></div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 网格按容器宽度自动减列，最窄一列不小于 160；手机上两列，预览照样保持宽高比。
- 筛选行的分段控件放不下时改成下拉选择，排序收进同一个菜单。
- 悬停才出现的操作在触屏上不可见：改成长按菜单，或者预览右上角常驻一个「更多」按钮。

## Mac 应用

原生 macOS 应用，用 SwiftUI 和系统控件。和网页是同一个设计：区块、设计变量、组件和文案都相同，下面只写外壳的不同：窗口、材质、导航方式、系统控件和输入方式。尺寸见 style 的 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 网格用 `LazyVGrid` 的自适应列，跟着窗口宽度增减列数。
- 单击选中、双击打开、空格快速预览；右键菜单代替悬停出现的「更多」。
- 选中项用 1px `ink` 描边，和 Web 一致，不用系统强调色填满。

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(.adaptive(minimum: 160), spacing: Deernova.cardGap)]) {
        ForEach(documents) { DocumentTile(document: $0) }
    }
}
.contextMenu(forSelectionType: Document.ID.self) { DocumentActions(ids: $0) } primaryAction: { open($0) }
```

系统侧边栏加自适应列数的网格；右键菜单代替悬停出现的「更多」：

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="文件夹">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部文档</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">我的</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg><span class="dn-sidebar-label">共享</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">全部文档</span><button class="dn-glass dn-glass-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>设置页上线、搜索支持文件夹。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>支付超时复盘</strong>重试间隔改成指数退避。</p></div><div class="dn-tile-text"><span class="dn-tile-title">支付超时复盘</span><span class="dn-tile-meta">11月10日</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>设计周会记录</strong>本周定下三件事：按钮之间统一留 8，表格放不下时改成列表。</p></div><div class="dn-tile-text"><span class="dn-tile-title">设计周会记录</span><span class="dn-tile-meta">12月3日</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>新人上手清单</strong>第一天：开通账号、加入频道、读完团队手册。</p></div><div class="dn-tile-text"><span class="dn-tile-title">新人上手清单</span><span class="dn-tile-meta">11月28日</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>用户调研提纲</strong>先问最近一次用它做了什么，再问哪一步停下来了。</p></div><div class="dn-tile-text"><span class="dn-tile-title">用户调研提纲</span><span class="dn-tile-meta">11月20日</span></div></a></div></div>
  </div>
</div>
```

## iPhone 应用

原生 iOS 应用，用 SwiftUI 和系统控件。和网页是同一个设计：区块、设计变量、组件和文案都相同，下面只写外壳的不同：窗口、材质、导航方式、系统控件和输入方式。iPad 按 Mac 应用的结构、触控的尺寸来做。

- 两列网格，预览保持宽高比；长按出上下文菜单和预览。
- 没有悬停，「更多」改成长按或预览右上角常驻的按钮。
- 范围用分段控件，放在导航栏下方。

```swift
ScrollView {
    LazyVGrid(columns: [GridItem(), GridItem()], spacing: Deernova.cardGap) {
        ForEach(documents) { document in
            NavigationLink(value: document) { DocumentTile(document: document) }
                .contextMenu { DocumentActions(document: document) } preview: { DocumentPreview(document: document) }
        }
    }
}
.navigationTitle("文档")
```

两列，预览保持宽高比；长按出菜单：

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span></span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <h3 class="ex-ios-large">文档</h3>
      <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">我的</button><button type="button" aria-pressed="false">共享</button></div>
      <div class="dn-gallery"><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>首页改版：第二轮反馈</strong>导航层级是这轮反馈最集中的地方。</p></div><div class="dn-tile-text"><span class="dn-tile-title">首页改版：第二轮反馈</span><span class="dn-tile-meta">今天 14:03</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>2027 年第一季度计划</strong>设置页上线、搜索支持文件夹。</p></div><div class="dn-tile-text"><span class="dn-tile-title">2027 年第一季度计划</span><span class="dn-tile-meta">昨天</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>支付超时复盘</strong>重试间隔改成指数退避。</p></div><div class="dn-tile-text"><span class="dn-tile-title">支付超时复盘</span><span class="dn-tile-meta">11月10日</span></div></a><a class="dn-tile" href="#"><div class="dn-tile-preview"><p class="dn-tile-excerpt"><strong>读书笔记</strong>好的设计是把已知的东西重新变得陌生。</p></div><div class="dn-tile-text"><span class="dn-tile-title">读书笔记</span><span class="dn-tile-meta">10月30日</span></div></a></div>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 一张都没有 | [空状态](../../../deernova-style/references/components/empty-state.md)：「还没有文档」加「新建文档」，可以再给「从模板开始」 |
| 预览还在生成 | 预览位置是 `surface-sunken` 底，标题照常显示，生成好后淡入，位置不跳 |
| 预览生成失败 | 预览位置放文件类型图标，不显示报错；打开后再说明 |
| 加载中 | 和真实卡片同样大小的[骨架](../../../deernova-style/references/components/skeleton.md)块，数量和一屏能放下的一致 |
| 标题很长 | 一行截断，悬停显示全文 |

## 不要

- 每张卡片一个彩色图标底块，或者换着颜色的渐变封面。
- 卡片里放「查看详情」「编辑」「删除」按钮；整张卡片可点时，里面再套一个主按钮。
- 预览高度跟着内容变，一行卡片参差不齐；用截断标题去凑等高。
- 卡片加阴影、悬停时上浮放大。
- 内容其实是同类文字（订单、任务、联系人）也排成卡片，比较起来要来回扫。
- 第一屏就塞满几百张卡片；没有加载更多，滚动条一直在变短。

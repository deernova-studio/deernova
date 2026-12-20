# 搜索结果页

应用或网站内的整页搜索，让人一眼看出是否找到、在哪一条以及如何改词。只搜当前列表用[列表页](list.md)顶部搜索框。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 搜索框 | 顶部保留当前词可直接改，右放清除按钮 | 是 |
| 范围 | [分段控件](../../../deernova-style/references/components/segmented.md)（全部、笔记、文件、成员）附结果数，为 0 变灰不隐藏 | 多种类型时 |
| 结果 | 按相关度排序：类型图标、标题、所在位置、含命中词的一行片段 | 是 |
| 分组 | 「全部」下按类型分组，每组最多 5 条加「查看全部 23 条笔记」 | 多种类型时 |
| 更多 | 末尾「加载更多」或翻页；URL 同步搜索词与范围 | 结果多时 |

- **命中词加粗。** 标题和片段中命中词用 `weight-semibold` 配 `ink`（其余 `ink-secondary`），不用黄色底高亮。
- **边输边出结果（约 200ms）。** 默认搜最大范围（从文件夹发起则默认该文件夹）；↑↓ 移动、回车打开、Esc 清空，未输入时展示最近搜索与最近条目。

## 网页

```css
.dn-search { display: grid; gap: var(--space-4); max-width: var(--content-max); margin-inline: auto; }
.dn-search > .dn-input-group { height: var(--button-height-lg); }
.dn-search > .dn-segmented { justify-self: start; }
.dn-results { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.dn-results-group { margin: var(--space-4) 0 var(--space-1); padding: 0 var(--row-padding-x); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-results:has(> .dn-results-section) { gap: var(--space-6); margin-top: var(--space-2); }
.dn-results-section { display: grid; gap: 2px; }
.dn-results-section > .dn-results-group { margin-top: 0; }
.dn-result { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px var(--space-3); padding: var(--space-2) var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink-secondary); text-decoration: none; }
.dn-result > .dn-icon { grid-row: span 2; margin-top: 2px; width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-result-title { overflow: hidden; color: var(--ink); font: var(--type-body); text-overflow: ellipsis; white-space: nowrap; }
.dn-result-title small { margin-left: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-result-snippet { overflow: hidden; font: var(--type-callout); text-overflow: ellipsis; white-space: nowrap; }
.dn-result mark { background: none; color: var(--ink); font-weight: var(--weight-semibold); }
@media (hover: hover) { .dn-result:hover { background: var(--fill-hover); } }
.dn-result[aria-selected="true"] { background: var(--fill-selected); }
.dn-results-more { justify-self: start; margin: var(--space-1) 0 0 calc(var(--row-padding-x) - var(--button-padding-x-sm)); }
.dn-search-menu { display: none; }
@media (max-width: 760px) {
  .dn-search-menu { display: grid; }
  .dn-search > .dn-segmented { max-width: 100%; overflow-x: auto; scrollbar-width: none; }
  .dn-result-title small { display: block; margin: 0; overflow: hidden; text-overflow: ellipsis; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <nav class="dn-sidebar" aria-label="侧边栏"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">搜索</span><span class="dn-sidebar-count">⌘K</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">全部笔记</span><span class="dn-sidebar-count">128</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-sidebar-label">任务</span><span class="dn-sidebar-count">12</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-search-menu" type="button" aria-label="打开侧边栏"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>搜索</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-search">
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="设置页" aria-label="搜索"><button class="dn-input-action" type="button" aria-label="清除"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></label>
        <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部 9</button><button type="button" aria-pressed="false">笔记 6</button><button type="button" aria-pressed="false">任务 3</button><button type="button" aria-pressed="false">成员 0</button></div>
        <div class="dn-results" role="listbox" aria-label="搜索结果">
          <div class="dn-results-section" role="group" aria-labelledby="ex-results-notes">
            <p class="dn-results-group" id="ex-results-notes">笔记</p>
            <a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>设置页</mark>改版：账户分组<small>工作 / 设计</small></span><span class="dn-result-snippet">iCloud 同步的开关要写清楚关掉以后会怎样，其余<mark>设置</mark>不加说明。</span></a>
            <a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title">设计周会纪要<small>工作</small></span><span class="dn-result-snippet"><mark>设置页</mark>先出交互稿，周五评审，只看结构。</span></a>
            <button class="dn-button is-plain is-sm dn-results-more" type="button">查看全部 6 条笔记</button>
          </div>
          <div class="dn-results-section" role="group" aria-labelledby="ex-results-tasks">
            <p class="dn-results-group" id="ex-results-tasks">任务</p>
            <a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title"><mark>设置页</mark>先出交互稿<small>设置页改版</small></span><span class="dn-result-snippet">林一负责，11月21日到期</span></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 范围横向滑动并隐藏滚动条（[布局与对齐](../../../deernova-style/references/foundations/layout.md)）；搜索框吸顶，所在位置移至标题下。

## Mac 应用

原生 macOS 外壳（SwiftUI）。区块、变量与文案同网页；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- `.searchable(placement: .toolbar)`（⌘F）加 `.searchScopes`（回车打开、⌘回车开新窗），全局也可用 ⌘K [命令面板](../../../deernova-style/references/components/command.md)。

```swift
ResultsView(query: query, scope: scope).searchable(text: $query, placement: .toolbar)
    .searchScopes($scope) { Text("全部").tag(Scope.all); Text("笔记").tag(Scope.notes); Text("任务").tag(Scope.tasks) }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><label class="dn-input-group ex-mac-search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="设置页" aria-label="搜索"></label></div>
  <div class="ex-mac-pad">
    <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部 9</button><button type="button" aria-pressed="false">笔记 6</button><button type="button" aria-pressed="false">任务 3</button></div>
    <ul class="dn-results" role="listbox" aria-label="搜索结果">
      <li class="dn-results-group" role="presentation">笔记</li>
      <li><a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>设置页</mark>改版：账户分组</span><span class="dn-result-snippet">iCloud 同步的开关要写清楚关掉以后会怎样。</span></a></li>
      <li class="dn-results-group" role="presentation">任务</li>
      <li><a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title"><mark>设置页</mark>先出交互稿</span><span class="dn-result-snippet">林一负责，11月21日到期</span></a></li>
    </ul>
  </div>
</div>
```

## iPhone 应用

原生 iOS 外壳（SwiftUI）。区块、变量与文案同网页；iPad 用 Mac 结构、触控尺寸。

- 顶部搜索框进入即弹键盘、下放最近搜索与横排 `.searchScopes`，滚动立即收起键盘。

```swift
NavigationStack {
    ResultsView(query: query, scope: scope).searchable(text: $query, isPresented: $isSearching)
        .searchScopes($scope) { … }.scrollDismissesKeyboard(.immediately)
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"></div>
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="设置页" aria-label="搜索"></label>
      <div class="dn-segmented" role="group" aria-label="范围"><button type="button" aria-pressed="true">全部</button><button type="button" aria-pressed="false">笔记</button><button type="button" aria-pressed="false">任务</button></div>
      <ul class="dn-results" role="listbox" aria-label="搜索结果">
        <li class="dn-results-group" role="presentation">笔记</li>
        <li><a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>设置页</mark>改版：账户分组</span><span class="dn-result-snippet">iCloud 同步的开关要写清楚关掉以后会怎样。</span></a></li>
        <li class="dn-results-group" role="presentation">任务</li>
        <li><a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title"><mark>设置页</mark>先出交互稿</span><span class="dn-result-snippet">林一负责，11月21日到期</span></a></li>
      </ul>
    </div>
  </div>
</div>
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 没有结果 | 保留原词，大字「没有找到“季度预算”」，附拼写、换范围（「全部里有 3 条」）与常用入口 |
| 正在搜索 | 保留上一轮结果，框内放小 `spinner`，不闪成骨架 |
| 搜索出错 | 显示「搜索没有完成」加「重试」，保留搜索词 |
| 结果极多 | 只给量级（「1,000+ 条」），不算精确总数拖慢查询 |
| 无权限过滤 | 不展示；若全部被过滤则说明「有 2 条结果你没有权限查看」 |

## 不要

- 搜完清空搜索框，或用黄色/彩色底块高亮命中词。
- 无结果时只写「无结果」或俏皮话，或把推荐内容伪装成搜索结果。
- 只放标题看不出位置与片段、每次按键闪成骨架，或在框下堆一排「高级搜索」条件。

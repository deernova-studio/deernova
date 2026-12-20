# 日历

查看日程安排与空闲时段并新建日程。默认打开本周（今天在视野内）；点日程弹小浮层，不跳整页。

## 区块

| 区块 | 放什么 | 必须 |
| --- | --- | --- |
| 顶栏 | 范围（「2026年11月」）、「今天」、前后翻、视图（日/周/月）、新建 | 是 |
| 月历 | 侧栏小月历高亮本周，点日期跳转 | 宽屏时 |
| 日历列表 | 侧栏「我的日历」「其他人」复选框 | 多日历时 |
| 日期行 | 星期与日期；今天套墨色圆圈 | 是 |
| 全天 | 日期下放全天及跨天日程 | 是 |
| 时间网格 | 左侧时刻与每小时细线，块按起止时间占位 | 日和周视图 |
| 现在 | 今天列墨色横线，左端圆点 | 是 |

- **默认周视图**：各视图共用日程块样式（仅写标题与开始时间，详情进浮层，半小时内块同行写）。
- **不按日历配色**：实心已接受、细框个人或叠加、虚线待回复，多日历靠复选框筛选。
- **现在用墨色，冲突用 `warning`，过期用 `danger`**：过去块降低不透明度，重叠块并排，周末与非工作时间铺 `surface-sunken`。
- **空白处拖出新建**：松手弹[浮层](../../../deernova-style/references/components/sheet.md)填名字回车保存，需要详情点「更多选项」。

## 网页

```css
.dn-cal-page { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-cal-aside { display: flex; flex-direction: column; gap: var(--space-5); min-height: 0; overflow-y: auto; padding: var(--space-3) var(--space-3) var(--space-4); border-right: var(--stroke-line) solid var(--line); }
.dn-minical { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); row-gap: 2px; text-align: center; font: var(--type-caption); font-variant-numeric: proportional-nums; }
.dn-minical > span { padding-bottom: var(--space-1); color: var(--ink-tertiary); }
.dn-minical > button { height: 24px; border: 0; border-radius: var(--radius-full); background: none; color: var(--ink); font: inherit; cursor: pointer; }
.dn-minical > button:hover { background: var(--fill-hover); }
.dn-minical > .is-other { color: var(--ink-tertiary); }
.dn-minical > .is-week { border-radius: 0; background: var(--fill-selected); }
.dn-minical > .is-week:nth-child(7n + 1) { border-radius: var(--radius-full) 0 0 var(--radius-full); }
.dn-minical > .is-week:nth-child(7n) { border-radius: 0 var(--radius-full) var(--radius-full) 0; }
.dn-minical > .is-today { position: relative; z-index: 0; color: var(--on-accent); font-weight: var(--weight-semibold); }
.dn-minical > .is-today::before { content: ""; position: absolute; inset: 1px calc(50% - 11px); z-index: -1; border-radius: var(--radius-full); background: var(--accent); }
.dn-cal { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; }
.dn-cal-head, .dn-cal-allday, .dn-cal-grid { display: grid; grid-template-columns: 52px repeat(7, minmax(0, 1fr)); }
.dn-cal.is-5 :is(.dn-cal-head, .dn-cal-allday, .dn-cal-grid) { grid-template-columns: 52px repeat(5, minmax(0, 1fr)); }
.dn-cal.is-1 :is(.dn-cal-head, .dn-cal-allday, .dn-cal-grid) { grid-template-columns: 44px minmax(0, 1fr); }
.dn-cal-head { border-bottom: var(--stroke-line) solid var(--line); }
.dn-cal-day { display: flex; align-items: center; gap: var(--space-1); min-width: 0; padding: var(--space-2); color: var(--ink-secondary); font: var(--type-footnote); white-space: nowrap; }
.dn-cal-day > b { display: grid; place-items: center; min-width: 26px; height: 26px; border-radius: var(--radius-full); color: var(--ink); font: var(--weight-semibold) var(--type-headline-size)/1 var(--font-sans); font-variant-numeric: proportional-nums; }
.dn-cal-day.is-today > b { background: var(--accent); color: var(--on-accent); }
.dn-cal-day.is-weekend { color: var(--ink-tertiary); }
.dn-cal-allday { align-items: center; min-height: 30px; padding-block: 3px; border-bottom: var(--stroke-line) solid var(--line); }
.dn-cal-allday > .dn-cal-label { grid-column: 1; }
.dn-cal-label, .dn-cal-hour { padding-right: var(--space-2); color: var(--ink-tertiary); font: var(--type-caption); font-variant-numeric: tabular-nums; text-align: right; }
.dn-cal-scroll { flex: 1; min-height: 0; overflow-y: auto; }
.dn-cal-grid { grid-template-rows: repeat(24, 28px); padding-bottom: var(--space-4); }
.dn-cal-col { grid-row: 1 / -1; border-left: var(--stroke-line) solid var(--line); background-image: linear-gradient(var(--line) 1px, transparent 1px); background-size: 100% 56px; }
.dn-cal-col.is-weekend { background-color: var(--surface-sunken); }
.dn-cal-hour { grid-column: 1; align-self: start; translate: 0 -50%; }
.dn-cal-event { position: relative; z-index: 1; display: flex; flex-direction: column; min-width: 0; margin: 1px var(--space-1) 1px 2px; padding: 2px var(--space-2); overflow: hidden; border-left: var(--stroke-control) solid var(--ink); border-radius: var(--radius-xs); background: var(--fill-selected); color: var(--ink); font: var(--type-footnote); text-decoration: none; }
.dn-cal-event > b { font-weight: var(--weight-medium); overflow-wrap: anywhere; }
.dn-cal-event.is-short > b, .dn-cal-allday > .dn-cal-event > b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-cal-event > span { color: var(--ink-secondary); font-variant-numeric: tabular-nums; }
.dn-cal-event.is-short { flex-direction: row; gap: var(--space-1); align-items: center; padding-block: 0; }
.dn-cal-event.is-quiet { border: var(--stroke-line) solid var(--line); border-left: var(--stroke-control) solid var(--ink-tertiary); background: var(--surface); }
.dn-cal-event.is-tentative { border: var(--stroke-line) dashed var(--ink-tertiary); background: var(--surface); color: var(--ink-secondary); }
.dn-cal-event.is-past { opacity: 0.55; }
.dn-cal-event.is-start { margin-right: 50%; }
.dn-cal-event.is-end { margin-left: 50%; }
.dn-cal-allday > .dn-cal-event { flex-direction: row; align-items: center; gap: var(--space-1); min-height: 24px; padding-block: 1px; }
.dn-cal-now { position: relative; z-index: 2; align-self: start; height: var(--stroke-control); background: var(--ink); pointer-events: none; }
.dn-cal-now::before { content: ""; position: absolute; top: 50%; left: -4px; width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--ink); translate: 0 -50%; }
/* 窄屏：侧栏收起，周视图只留今天前后三天；手机上是今天一天，日期行变成七天的日期条。
   日期列、日程和日期都带 data-day（周一是 1），隐藏的那几天轨道宽度为 0。 */
@media (max-width: 960px) {
  .dn-cal-page { grid-template-columns: minmax(0, 1fr); }
  .dn-cal-aside { display: none; }
  .dn-cal :is(.dn-cal-head, .dn-cal-allday, .dn-cal-grid) { grid-template-columns: 44px 0 0 repeat(3, minmax(0, 1fr)) 0 0; }
  .dn-cal-grid > :is([data-day="1"], [data-day="2"], [data-day="6"], [data-day="7"]), .dn-cal-head > :is([data-day="1"], [data-day="2"], [data-day="6"], [data-day="7"]) { display: none; }
}
@media (max-width: 760px) {
  .dn-cal-nav, .dn-cal-new > span, .dn-cal-views { display: none; }
  .dn-cal-new { width: var(--button-height-md); padding-inline: 0; justify-content: center; }
  .dn-cal :is(.dn-cal-allday, .dn-cal-grid) { grid-template-columns: 44px 0 0 0 minmax(0, 1fr) 0 0 0; }
  .dn-cal-grid > [data-day]:not([data-day="4"]) { display: none; }
  .dn-cal .dn-cal-head { grid-template-columns: repeat(7, minmax(0, 1fr)); padding: var(--space-1) var(--space-2); }
  .dn-cal-head > :first-child { display: none; }
  .dn-cal-head > [data-day] { display: flex; flex-direction: column; gap: 2px; padding-inline: 0; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>2026年11月</span></h2>
      <button class="dn-button" type="button">今天</button>
      <button class="dn-icon-button dn-cal-nav" type="button" aria-label="上一周"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
      <button class="dn-icon-button dn-cal-nav" type="button" aria-label="下一周"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented dn-cal-views" role="group" aria-label="视图"><button type="button" aria-pressed="false">日</button><button type="button" aria-pressed="true">周</button><button type="button" aria-pressed="false">月</button></div>
        <button class="dn-button is-primary dn-cal-new" type="button" aria-label="新建日程"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span>新建</span></button>
      </div>
    </header>
    <div class="dn-cal-page">
      <aside class="dn-cal-aside" aria-label="日历">
        <div class="dn-minical" role="group" aria-label="2026年11月"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span><button type="button" class="is-other">26</button><button type="button" class="is-other">27</button><button type="button" class="is-other">28</button><button type="button" class="is-other">29</button><button type="button" class="is-other">30</button><button type="button" class="is-other">31</button><button type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button><button type="button">5</button><button type="button">6</button><button type="button">7</button><button type="button">8</button><button type="button">9</button><button type="button">10</button><button type="button">11</button><button type="button">12</button><button type="button">13</button><button type="button">14</button><button type="button">15</button><button type="button" class="is-week">16</button><button type="button" class="is-week">17</button><button type="button" class="is-week">18</button><button type="button" class="is-week is-today" aria-current="date">19</button><button type="button" class="is-week">20</button><button type="button" class="is-week">21</button><button type="button" class="is-week">22</button><button type="button">23</button><button type="button">24</button><button type="button">25</button><button type="button">26</button><button type="button">27</button><button type="button">28</button><button type="button">29</button><button type="button">30</button><button type="button" class="is-other">1</button><button type="button" class="is-other">2</button><button type="button" class="is-other">3</button><button type="button" class="is-other">4</button><button type="button" class="is-other">5</button><button type="button" class="is-other">6</button></div>
        <fieldset class="dn-choice-group">
          <legend class="dn-sidebar-heading">我的日历</legend>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">工作</span></span></label>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">个人</span></span></label>
        </fieldset>
        <fieldset class="dn-choice-group">
          <legend class="dn-sidebar-heading">其他人</legend>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">周舟</span></span></label>
        </fieldset>
      </aside>
      <div class="dn-cal">
        <div class="dn-cal-head"><span></span><span class="dn-cal-day" data-day="1">周一<b>16</b></span><span class="dn-cal-day" data-day="2">周二<b>17</b></span><span class="dn-cal-day" data-day="3">周三<b>18</b></span><span class="dn-cal-day is-today" data-day="4" aria-current="date">周四<b>19</b></span><span class="dn-cal-day" data-day="5">周五<b>20</b></span><span class="dn-cal-day is-weekend" data-day="6">周六<b>21</b></span><span class="dn-cal-day is-weekend" data-day="7">周日<b>22</b></span></div>
        <div class="dn-cal-allday"><span class="dn-cal-label">全天</span><a class="dn-cal-event" href="#" style="grid-column: 5 / 7"><b>发布冻结</b></a></div>
        <div class="dn-cal-scroll">
          <div class="dn-cal-grid">
            <span class="dn-cal-col" data-day="1" style="grid-column: 2" aria-hidden="true"></span>
            <span class="dn-cal-col" data-day="2" style="grid-column: 3" aria-hidden="true"></span>
            <span class="dn-cal-col" data-day="3" style="grid-column: 4" aria-hidden="true"></span>
            <span class="dn-cal-col" data-day="4" style="grid-column: 5" aria-hidden="true"></span>
            <span class="dn-cal-col" data-day="5" style="grid-column: 6" aria-hidden="true"></span>
            <span class="dn-cal-col is-weekend" data-day="6" style="grid-column: 7" aria-hidden="true"></span>
            <span class="dn-cal-col is-weekend" data-day="7" style="grid-column: 8" aria-hidden="true"></span>
            <span class="dn-cal-hour" style="grid-row: 3">9:00</span>
            <span class="dn-cal-hour" style="grid-row: 7">11:00</span>
            <span class="dn-cal-hour" style="grid-row: 11">13:00</span>
            <span class="dn-cal-hour" style="grid-row: 15">15:00</span>
            <span class="dn-cal-hour" style="grid-row: 19">17:00</span>
            <a class="dn-cal-event is-past" href="#" data-day="1" style="grid-column: 2; grid-row: 5 / 7"><b>周会</b><span>10:00</span></a>
            <a class="dn-cal-event is-quiet is-past" href="#" data-day="2" style="grid-column: 3; grid-row: 15 / 19"><b>写发布说明</b><span>15:00</span></a>
            <a class="dn-cal-event is-past is-short" href="#" data-day="4" style="grid-column: 5; grid-row: 4 / 5"><b>站会</b><span>9:30</span></a>
            <a class="dn-cal-event is-start is-past" href="#" data-day="4" style="grid-column: 5; grid-row: 6 / 8"><b>发布评审</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" data-day="4" style="grid-column: 5; grid-row: 7 / 9"><b>客户电话</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" data-day="4" style="grid-column: 5; grid-row: 15 / 17"><b>一对一：沈遥</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" data-day="5" style="grid-column: 6; grid-row: 17 / 19"><b>周报</b><span>16:00</span></a>
            <span class="dn-cal-now" data-day="4" style="grid-column: 5; grid-row: 13; margin-top: 19px" aria-label="现在 14:20"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 窄屏和手机浏览器

- 窄于 `breakpoint-md` 侧栏进顶栏菜单、周视图留今天前后三天（`data-day` 隐藏列轨道设 `0`）；手机默认日视图加七天日期条，左右滑切换、点空白新建 1 小时，视图切进月份标题菜单。

## Mac 应用

共用相同区块、令牌与文案，仅列原生外壳差异；尺寸见 [macOS](../../../deernova-style/references/scenes/macos.md)。

- 侧边栏放图形月历与日历列表，工具栏可只看工作日；原生拖放挪时间、拉下缘改时长、⌥ 复制或拖文字新建；点开 `popover`，双击开独立窗（⌘T / ⌘←→ / ⌘1–3）。

```swift
NavigationSplitView {
    VStack(alignment: .leading, spacing: Deernova.space5) {
        DatePicker("日期", selection: $focusDate, displayedComponents: .date).datePickerStyle(.graphical).labelsHidden()
        CalendarList(calendars: $calendars)
    }.padding(Deernova.space3)
} detail: {
    WeekView(start: weekStart, days: workWeekOnly ? 5 : 7, events: visibleEvents)
        .popover(item: $openEvent) { EventPopover(event: $0) }
        .toolbar {
            Button("今天", action: goToToday).keyboardShortcut("t")
            ControlGroup { Button("上一周", systemImage: "chevron.left", action: previous); Button("下一周", systemImage: "chevron.right", action: next) }
            Picker("视图", selection: $scale) { Text("日").tag(Scale.day); Text("周").tag(Scale.week); Text("月").tag(Scale.month) }.pickerStyle(.segmented)
        }
}
```

```html
<div class="ex-mac is-roomy">
  <nav class="ex-mac-sidebar" aria-label="日历">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">我的日历</p>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg><span class="dn-sidebar-label">工作</span></a>
    <p class="dn-sidebar-heading">其他人</p>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">周舟</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">2026年11月</span><div class="dn-glass-group"><button class="dn-glass dn-glass-button" type="button" aria-label="上一周"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><button class="dn-glass dn-glass-button" type="button" aria-label="下一周"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></div></div>
    <div class="dn-cal is-5">
      <div class="dn-cal-head"><span></span><span class="dn-cal-day">周一<b>16</b></span><span class="dn-cal-day">周二<b>17</b></span><span class="dn-cal-day">周三<b>18</b></span><span class="dn-cal-day is-today" aria-current="date">周四<b>19</b></span><span class="dn-cal-day">周五<b>20</b></span></div>
      <div class="dn-cal-allday"><span class="dn-cal-label">全天</span><a class="dn-cal-event" href="#" style="grid-column: 5 / 7"><b>发布冻结</b></a></div>
      <div class="dn-cal-scroll">
        <div class="dn-cal-grid">
            <span class="dn-cal-col" style="grid-column: 2" aria-hidden="true"></span>
            <span class="dn-cal-col" style="grid-column: 3" aria-hidden="true"></span>
            <span class="dn-cal-col" style="grid-column: 4" aria-hidden="true"></span>
            <span class="dn-cal-col" style="grid-column: 5" aria-hidden="true"></span>
            <span class="dn-cal-col" style="grid-column: 6" aria-hidden="true"></span>
            <span class="dn-cal-hour" style="grid-row: 3">10:00</span>
            <span class="dn-cal-hour" style="grid-row: 7">12:00</span>
            <span class="dn-cal-hour" style="grid-row: 11">14:00</span>
            <span class="dn-cal-hour" style="grid-row: 15">16:00</span>
            <a class="dn-cal-event is-past" href="#" style="grid-column: 2; grid-row: 3 / 5"><b>周会</b><span>10:00</span></a>
            <a class="dn-cal-event is-start is-past" href="#" style="grid-column: 5; grid-row: 4 / 6"><b>评审</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" style="grid-column: 5; grid-row: 5 / 7"><b>电话</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" style="grid-column: 5; grid-row: 13 / 15"><b>一对一：沈遥</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" style="grid-column: 6; grid-row: 15 / 17"><b>周报</b><span>16:00</span></a>
            <span class="dn-cal-now" style="grid-column: 5; grid-row: 11; margin-top: 15px" aria-label="现在 14:20"></span>
        </div>
      </div>
    </div>
  </div>
</div>
```

## iPhone 应用

共用相同区块、令牌与文案，仅列原生外壳差异；iPad 用 Mac 结构与触控尺寸。

- 日视图配顶部七天日期条（横滑换周/换天）；点月份切打点月视图；长按新建/拖动，点日程升起 `sheet`。

```swift
NavigationStack {
    VStack(spacing: 0) {
        WeekStrip(selection: $day)
        DayTimeline(day: day, events: events(on: day)).gesture(DragGesture().onEnded(changeDay))
    }
    .navigationTitle(day.formatted(.dateTime.month().year()))
    .toolbarTitleMenu { Button("月视图", action: showMonth) }
    .toolbar { Button("今天", action: goToToday); Button("新建", systemImage: "plus", action: newEvent) }
    .sheet(item: $openEvent) { EventDetail(event: $0).presentationDetents([.medium, .large]) }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span class="ex-ios-nav-title">2026年11月</span><button class="dn-icon-button" type="button" aria-label="新建"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <div class="dn-cal-strip"><span></span><span class="dn-cal-day">周一<b>16</b></span><span class="dn-cal-day">周二<b>17</b></span><span class="dn-cal-day">周三<b>18</b></span><span class="dn-cal-day is-today" aria-current="date">周四<b>19</b></span><span class="dn-cal-day">周五<b>20</b></span><span class="dn-cal-day is-weekend">周六<b>21</b></span><span class="dn-cal-day is-weekend">周日<b>22</b></span></div>
      <div class="dn-cal is-1">
        <div class="dn-cal-scroll">
          <div class="dn-cal-grid">
            <span class="dn-cal-col" style="grid-column: 2" aria-hidden="true"></span>
            <span class="dn-cal-hour" style="grid-row: 3">10:00</span>
            <span class="dn-cal-hour" style="grid-row: 7">12:00</span>
            <span class="dn-cal-hour" style="grid-row: 11">14:00</span>
            <span class="dn-cal-hour" style="grid-row: 15">16:00</span>
            <a class="dn-cal-event is-past is-short" href="#" style="grid-column: 2; grid-row: 2 / 3"><b>站会</b><span>9:30</span></a>
            <a class="dn-cal-event is-start is-past" href="#" style="grid-column: 2; grid-row: 4 / 6"><b>发布评审</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" style="grid-column: 2; grid-row: 5 / 7"><b>客户电话</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" style="grid-column: 2; grid-row: 13 / 15"><b>一对一：沈遥</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" style="grid-column: 2; grid-row: 16 / 18"><b>整理评审意见</b><span>16:30</span></a>
            <span class="dn-cal-now" style="grid-column: 2; grid-row: 11; margin-top: 15px" aria-label="现在 14:20"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```css
.dn-cal-strip { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-bottom: var(--stroke-line) solid var(--line); }
.dn-cal-strip > span:empty { display: none; }
.dn-cal-strip > .dn-cal-day { flex-direction: column; gap: 2px; padding-inline: 0; }
```

## 状态

| 情况 | 样子 |
| --- | --- |
| 本周无安排 | 照常画网格，不放插画或「享受空闲时光」 |
| 时间冲突 | 两块并排；浮层出 `warning`「和“发布评审”重叠 30 分钟」 |
| 仅看忙闲 | 空心细框只写「忙」，无详情浮层 |
| 跨时区 | 时刻列写「北京时间」，出差可并排两列时刻 |
| 同步失败 | 顶栏下[横幅](../../../deernova-style/references/components/banner.md)「工作日历 10 分钟没有同步」加「重试」 |
| 单日过多（月视图） | 每格最多三条加「还有 2 项」 |

## 不要

- 每个日历一种颜色铺满彩色块或按会议类型配色。
- 现在线用红色或整列高亮今天。
- 日程块塞地点、头像、会议链接图标。
- 重叠块互相遮挡或隐藏，或新建必进整页表单。
- 过去与未来日程样式完全一致。

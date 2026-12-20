# Calendar

See what is scheduled, spot open slots, and book events. Opens to the current week with Today in view; clicking an event opens a popover rather than leaving the grid.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Scope ("Nov 2026"), "Today", prev/next, view switcher (Day, Week, Month), New | Yes |
| Mini calendar | Sidebar month grid highlighting current week; click day to jump | Wide screens |
| Calendar list | Sidebar checkboxes under "My Calendars" and "Others" | Multiple calendars |
| Date header | Day of week and date; Today inside an ink circle | Yes |
| All-day row | Strip below dates for all-day and multi-day events | Yes |
| Time grid | Hour labels left with hourly hairlines; blocks sized to start/end | Day & Week |
| Now indicator | Ink horizontal line with left dot across Today | Yes |

- **Week view is default**: All views share one block language (title + start time only; details live in popover; sub-30m events stay single-line).
- **No per-calendar colors**: Solid for accepted events, outlined for personal/overlaid, dashed for unconfirmed invites; filter via checkboxes.
- **Ink for "now"; `warning` for conflicts, `danger` for overdue**: Dim past events above the line, split overlapping blocks side by side, and tint weekends/off-hours with `surface-sunken`.
- **Drag empty slots to create**: Releasing opens a [sheet](../../../deernova-style/references/components/sheet.md) popover for title (`Return` saves; "More options" opens full form).

## Web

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
/* Narrow: hide sidebar, show 3 days centered on Today (Thu=4); mobile collapses to Today + 7-day strip */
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
      <h2 class="dn-toolbar-title"><span>Nov 2026</span></h2>
      <button class="dn-button" type="button">Today</button>
      <button class="dn-icon-button dn-cal-nav" type="button" aria-label="Previous week"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button>
      <button class="dn-icon-button dn-cal-nav" type="button" aria-label="Next week"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button>
      <div class="dn-toolbar-actions">
        <div class="dn-segmented dn-cal-views" role="group" aria-label="View"><button type="button" aria-pressed="false">Day</button><button type="button" aria-pressed="true">Week</button><button type="button" aria-pressed="false">Month</button></div>
        <button class="dn-button is-primary dn-cal-new" type="button" aria-label="New event"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg><span>New</span></button>
      </div>
    </header>
    <div class="dn-cal-page">
      <aside class="dn-cal-aside" aria-label="Calendars">
        <div class="dn-minical" role="group" aria-label="Nov 2026"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span><button type="button" class="is-other">26</button><button type="button" class="is-other">27</button><button type="button" class="is-other">28</button><button type="button" class="is-other">29</button><button type="button" class="is-other">30</button><button type="button" class="is-other">31</button><button type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button><button type="button">5</button><button type="button">6</button><button type="button">7</button><button type="button">8</button><button type="button">9</button><button type="button">10</button><button type="button">11</button><button type="button">12</button><button type="button">13</button><button type="button">14</button><button type="button">15</button><button type="button" class="is-week">16</button><button type="button" class="is-week">17</button><button type="button" class="is-week">18</button><button type="button" class="is-week is-today" aria-current="date">19</button><button type="button" class="is-week">20</button><button type="button" class="is-week">21</button><button type="button" class="is-week">22</button><button type="button">23</button><button type="button">24</button><button type="button">25</button><button type="button">26</button><button type="button">27</button><button type="button">28</button><button type="button">29</button><button type="button">30</button><button type="button" class="is-other">1</button><button type="button" class="is-other">2</button><button type="button" class="is-other">3</button><button type="button" class="is-other">4</button><button type="button" class="is-other">5</button><button type="button" class="is-other">6</button></div>
        <fieldset class="dn-choice-group">
          <legend class="dn-sidebar-heading">My Calendars</legend>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Work</span></span></label>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox" checked><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Personal</span></span></label>
        </fieldset>
        <fieldset class="dn-choice-group">
          <legend class="dn-sidebar-heading">Others</legend>
          <label class="dn-choice"><span class="dn-choice-box"><input type="checkbox"><svg class="dn-icon is-check" aria-hidden="true"><use href="#dn-check"/></svg></span><span class="dn-choice-text"><span class="dn-choice-label">Alex Chen</span></span></label>
        </fieldset>
      </aside>
      <div class="dn-cal">
        <div class="dn-cal-head"><span></span><span class="dn-cal-day" data-day="1">Mon<b>16</b></span><span class="dn-cal-day" data-day="2">Tue<b>17</b></span><span class="dn-cal-day" data-day="3">Wed<b>18</b></span><span class="dn-cal-day is-today" data-day="4" aria-current="date">Thu<b>19</b></span><span class="dn-cal-day" data-day="5">Fri<b>20</b></span><span class="dn-cal-day is-weekend" data-day="6">Sat<b>21</b></span><span class="dn-cal-day is-weekend" data-day="7">Sun<b>22</b></span></div>
        <div class="dn-cal-allday"><span class="dn-cal-label">All day</span><a class="dn-cal-event" href="#" style="grid-column: 5 / 7"><b>Release Freeze</b></a></div>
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
            <a class="dn-cal-event is-past" href="#" data-day="1" style="grid-column: 2; grid-row: 5 / 7"><b>Weekly Sync</b><span>10:00</span></a>
            <a class="dn-cal-event is-quiet is-past" href="#" data-day="2" style="grid-column: 3; grid-row: 15 / 19"><b>Write release notes</b><span>15:00</span></a>
            <a class="dn-cal-event is-past is-short" href="#" data-day="4" style="grid-column: 5; grid-row: 4 / 5"><b>Standup</b><span>9:30</span></a>
            <a class="dn-cal-event is-start is-past" href="#" data-day="4" style="grid-column: 5; grid-row: 6 / 8"><b>Launch Review</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" data-day="4" style="grid-column: 5; grid-row: 7 / 9"><b>Client Call</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" data-day="4" style="grid-column: 5; grid-row: 15 / 17"><b>1:1 Sam Park</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" data-day="5" style="grid-column: 6; grid-row: 17 / 19"><b>Weekly Report</b><span>16:00</span></a>
            <span class="dn-cal-now" data-day="4" style="grid-column: 5; grid-row: 13; margin-top: 19px" aria-label="Now 14:20"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Below `breakpoint-md`: move mini-cal and calendars into a toolbar menu; show 3 days around Today (`data-day` hides extra columns via `0` tracks).
- Mobile: default to Day view under a 7-day strip, swipe to navigate, tap slots to create 1h events, and fold view picker into the month title menu.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Sidebar holds date picker + calendar list; toolbar toggles 5-day work week; native drag moves/resizes/`⌥`-duplicates or creates from dragged text; click opens `popover`, double-click opens window (`⌘T`, `⌘←`/`⌘→`, `⌘1–3`).

```swift
NavigationSplitView {
    VStack(alignment: .leading, spacing: Deernova.space5) {
        DatePicker("Date", selection: $focusDate, displayedComponents: .date).datePickerStyle(.graphical).labelsHidden()
        CalendarList(calendars: $calendars)
    }.padding(Deernova.space3)
} detail: {
    WeekView(start: weekStart, days: workWeekOnly ? 5 : 7, events: visibleEvents)
        .popover(item: $openEvent) { EventPopover(event: $0) }
        .toolbar {
            Button("Today", action: goToToday).keyboardShortcut("t")
            ControlGroup { Button("Previous week", systemImage: "chevron.left", action: previous); Button("Next week", systemImage: "chevron.right", action: next) }
            Picker("View", selection: $scale) { Text("Day").tag(Scale.day); Text("Week").tag(Scale.week); Text("Month").tag(Scale.month) }.pickerStyle(.segmented)
        }
}
```

```html
<div class="ex-mac is-roomy">
  <nav class="ex-mac-sidebar" aria-label="Calendars">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">My Calendars</p>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-calendar"/></svg><span class="dn-sidebar-label">Work</span></a>
    <p class="dn-sidebar-heading">Others</p>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-user"/></svg><span class="dn-sidebar-label">Alex Chen</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Nov 2026</span><div class="dn-glass-group"><button class="dn-glass dn-glass-button" type="button" aria-label="Previous week"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><button class="dn-glass dn-glass-button" type="button" aria-label="Next week"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></button></div></div>
    <div class="dn-cal is-5">
      <div class="dn-cal-head"><span></span><span class="dn-cal-day">Mon<b>16</b></span><span class="dn-cal-day">Tue<b>17</b></span><span class="dn-cal-day">Wed<b>18</b></span><span class="dn-cal-day is-today" aria-current="date">Thu<b>19</b></span><span class="dn-cal-day">Fri<b>20</b></span></div>
      <div class="dn-cal-allday"><span class="dn-cal-label">All day</span><a class="dn-cal-event" href="#" style="grid-column: 5 / 7"><b>Release Freeze</b></a></div>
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
            <a class="dn-cal-event is-past" href="#" style="grid-column: 2; grid-row: 3 / 5"><b>Weekly Sync</b><span>10:00</span></a>
            <a class="dn-cal-event is-start is-past" href="#" style="grid-column: 5; grid-row: 4 / 6"><b>Review</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" style="grid-column: 5; grid-row: 5 / 7"><b>Call</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" style="grid-column: 5; grid-row: 13 / 15"><b>1:1 Sam Park</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" style="grid-column: 6; grid-row: 15 / 17"><b>Weekly Report</b><span>16:00</span></a>
            <span class="dn-cal-now" style="grid-column: 5; grid-row: 11; margin-top: 15px" aria-label="Now 14:20"></span>
        </div>
      </div>
    </div>
  </div>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Day view under a swipeable 7-day strip; tap month title for dotted Month view; long-press slot to create, long-press event to drag, tap for sheet detail.

```swift
NavigationStack {
    VStack(spacing: 0) {
        WeekStrip(selection: $day)
        DayTimeline(day: day, events: events(on: day)).gesture(DragGesture().onEnded(changeDay))
    }
    .navigationTitle(day.formatted(.dateTime.month().year()))
    .toolbarTitleMenu { Button("Month view", action: showMonth) }
    .toolbar { Button("Today", action: goToToday); Button("New", systemImage: "plus", action: newEvent) }
    .sheet(item: $openEvent) { EventDetail(event: $0).presentationDetents([.medium, .large]) }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><span class="ex-ios-nav-title">Nov 2026</span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <div class="dn-cal-strip"><span></span><span class="dn-cal-day">Mon<b>16</b></span><span class="dn-cal-day">Tue<b>17</b></span><span class="dn-cal-day">Wed<b>18</b></span><span class="dn-cal-day is-today" aria-current="date">Thu<b>19</b></span><span class="dn-cal-day">Fri<b>20</b></span><span class="dn-cal-day is-weekend">Sat<b>21</b></span><span class="dn-cal-day is-weekend">Sun<b>22</b></span></div>
      <div class="dn-cal is-1">
        <div class="dn-cal-scroll">
          <div class="dn-cal-grid">
            <span class="dn-cal-col" style="grid-column: 2" aria-hidden="true"></span>
            <span class="dn-cal-hour" style="grid-row: 3">10:00</span>
            <span class="dn-cal-hour" style="grid-row: 7">12:00</span>
            <span class="dn-cal-hour" style="grid-row: 11">14:00</span>
            <span class="dn-cal-hour" style="grid-row: 15">16:00</span>
            <a class="dn-cal-event is-past is-short" href="#" style="grid-column: 2; grid-row: 2 / 3"><b>Standup</b><span>9:30</span></a>
            <a class="dn-cal-event is-start is-past" href="#" style="grid-column: 2; grid-row: 4 / 6"><b>Launch Review</b><span>10:30</span></a>
            <a class="dn-cal-event is-end is-past" href="#" style="grid-column: 2; grid-row: 5 / 7"><b>Client Call</b><span>11:00</span></a>
            <a class="dn-cal-event is-tentative" href="#" style="grid-column: 2; grid-row: 13 / 15"><b>1:1 Sam Park</b><span>15:00</span></a>
            <a class="dn-cal-event" href="#" style="grid-column: 2; grid-row: 16 / 18"><b>Review Notes</b><span>16:30</span></a>
            <span class="dn-cal-now" style="grid-column: 2; grid-row: 11; margin-top: 15px" aria-label="Now 14:20"></span>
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

## States

| State | Presentation |
| --- | --- |
| Empty week | Draw grid normally without illustrations or "Enjoy your free time" |
| Time conflict | Split width; show `warning` "Overlaps Launch Review by 30m" in creation/move sheet |
| Free/busy only | Outlined block labeled "Busy" with no popover |
| Foreign timezone | Label time axis ("CST"); optional second parallel axis when traveling |
| Sync failed | Top [banner](../../../deernova-style/references/components/banner.md) "Work calendar hasn't synced for 10m" + "Retry" |
| Crowded month day | Cap at 3 rows + "2 more" link |

## Don'ts

- Rainbow per-calendar or event-type colors.
- Red now lines or highlighting Today's full column.
- Cramming location, avatars, or meeting icons onto grid blocks.
- Overlapping events hiding each other, or full-page forms just to add a block.
- Styling past and upcoming events identically.

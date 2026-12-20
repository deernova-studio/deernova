# Board

Organize work by progress across columns: To Do, In Progress, In Review, Done. Users spot bottlenecks and drag cards forward. Shares data with [list](list.md) via a toolbar view switcher; clicking a card opens [detail](detail.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Project switcher (chevron), view switcher (List, Board, Calendar), Filter, New | Yes |
| Filter bar | Removable active chips ("Owner: Maya ×") + "Clear" | When filtered |
| Columns | 3–6 stage columns sharing viewport width (260–360px each; horizontal scroll on overflow) | Yes |
| Column header | Stage name (`headline`), count (`3 / 4` when capped), trailing Add button | Yes |
| Card | Compact [card](../../../deernova-style/references/components/card.md): body-weight title, `radius-md`, bottom row up to 3 items (due/done date, 1 tag, avatar); `fill-selected` when selected | Yes |
| Done collapse | Last 7 days shown; older items folded into "38 earlier completed" | When many |
| Swimlanes | Horizontal grouping by owner or priority, each with full columns | No |

- **Full viewport on Web**: Collapse any app sidebar on entry (expandable on demand); switch projects in the toolbar.
- **Stages only, never categories**: Cards flow left-to-right to Done; use filters or swimlanes for categories. Show only title, due date, and owner on cards.
- **Neutral headers and cards**: Reserve color for attention (`danger` for overdue/Blocked, `warning` for due within 3 days, muted ink otherwise, neutral `dn-tag`).
- **Flat cards, 2px ink drop line**: Dragged card lifts (`shadow-float`), leaving a faded source ghost and 2px ink line (never glow columns or tilt cards).
- **Soft WIP limits & Undo on Done**: Overflow turns count `warning` (`5 / 4`) without blocking; moving to Done shows an Undo [banner](../../../deernova-style/references/components/banner.md).

## Web

```css
.dn-board { display: flex; align-items: flex-start; gap: var(--space-3); flex: 1; min-height: 0; overflow: auto hidden; padding: var(--space-4) var(--page-margin); }
/* Columns divide viewport width (260–360px each) and scroll horizontally only when overflowing */
.dn-board-col { display: flex; flex-direction: column; gap: var(--space-2); flex: 1 0 260px; max-width: 360px; max-height: 100%; padding: var(--space-2); border-radius: calc(var(--radius-md) + var(--space-2)); background: var(--surface-sunken); }
/* Keep Done header height identical to columns with Add button so first cards align */
.dn-board-head { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-md); padding-left: var(--space-2); font: var(--type-headline); }
.dn-board-count { color: var(--ink-tertiary); font-weight: var(--weight-regular); font-variant-numeric: tabular-nums; }
.dn-board-count.is-over { color: var(--warning); }
.dn-board-head > .dn-icon-button { margin-left: auto; }
.dn-board-cards { display: grid; gap: var(--space-2); min-height: 0; margin: 0; padding: 0; overflow-y: auto; list-style: none; }
.dn-board-card { display: grid; gap: var(--space-2); padding: var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); background: var(--surface); cursor: grab; position: relative; }
.dn-board-card > a { color: var(--ink); font: var(--type-body); text-decoration: none; }
.dn-board-card > a::after { content: ""; position: absolute; inset: 0; }
.dn-board-meta { display: flex; align-items: center; gap: var(--space-2); min-height: var(--button-height-sm); color: var(--ink-tertiary); font: var(--type-footnote); font-variant-numeric: tabular-nums; }
.dn-board-meta > .dn-avatar { margin-left: auto; }
.dn-board-due.is-late { color: var(--danger); }
.dn-board-due.is-soon { color: var(--warning); }
.dn-board-card.is-source { opacity: 0.4; }
.dn-board-card.is-lifted { box-shadow: var(--shadow-float); cursor: grabbing; }
.dn-board-card[aria-selected="true"] { background: var(--fill-selected); }
@media (hover: hover) { .dn-board-card:hover { border-color: var(--line-control); } }
.dn-board-drop { height: 2px; margin-block: calc(-1 * var(--space-1)); border-radius: var(--radius-full); background: var(--ink); }
.dn-board-inspect { margin: 0 0 var(--space-4); font: var(--type-headline); }
.dn-board-more { padding: var(--space-1) var(--space-2); border: 0; background: none; color: var(--ink-secondary); font: var(--type-footnote); text-align: left; cursor: pointer; }
.dn-board-more:hover { color: var(--ink); }
/* Column tabs and overflow switcher appear only on narrow viewports */
.dn-board-tabs, .dn-board-overflow { display: none; }
@media (max-width: 760px) {
  .dn-board-views { display: none; }
  .dn-board-overflow { display: inline-grid; }
  .dn-panel-tabs.dn-board-tabs { display: flex; padding: var(--space-2) var(--space-4); }
  /* Column name and count move into top tabs; use toolbar New button */
  .dn-board-head { display: none; }
  .dn-board { gap: var(--space-2); padding: var(--space-2) var(--space-4) var(--space-4); scroll-snap-type: x mandatory; }
  .dn-board-col { flex: none; width: calc(100vw - var(--space-12)); max-width: none; scroll-snap-align: center; }
}
```

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-toolbar-title" type="button" aria-label="Switch project, current Release 2.0"><span>Release 2.0</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-segmented dn-board-views" role="group" aria-label="View"><button type="button" aria-pressed="false">List</button><button type="button" aria-pressed="true">Board</button><button type="button" aria-pressed="false">Calendar</button></div>
      <div class="dn-toolbar-actions">
        <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-filter"/></svg>Filter</button>
        <button class="dn-button is-primary" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg>New</button>
        <button class="dn-icon-button dn-board-overflow" type="button" aria-label="More views: List, Calendar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button>
      </div>
    </header>
    <div class="dn-panel-tabs is-plain dn-board-tabs">
      <div class="dn-panel-tablist" role="tablist" aria-label="Columns">
        <button type="button" role="tab" aria-selected="true">To Do 6</button>
        <button type="button" role="tab" aria-selected="false">In Progress 3 / 4</button>
        <button type="button" role="tab" aria-selected="false">In Review 2</button>
        <button type="button" role="tab" aria-selected="false">Done 40</button>
      </div>
    </div>
    <div class="dn-board">
      <section class="dn-board-col" aria-label="To Do">
        <h3 class="dn-board-head">To Do<span class="dn-board-count">6</span><button class="dn-icon-button" type="button" aria-label="Add in To Do"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Keep attachments on legacy note import</a><div class="dn-board-meta"><span class="dn-board-due">Nov 28</span><span class="dn-avatar" role="img" aria-label="Alex Chen">A</span></div></li>
          <li class="dn-board-card"><a href="#">Add System appearance option in Settings</a><div class="dn-board-meta"><span class="dn-tag">Design</span><span class="dn-avatar" role="img" aria-label="Maya Lin">M</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="In Progress">
        <h3 class="dn-board-head">In Progress<span class="dn-board-count">3 / 4</span><button class="dn-icon-button" type="button" aria-label="Add in In Progress"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Sort search results by last edited</a><div class="dn-board-meta"><span class="dn-board-due is-late">Due yesterday</span><span class="dn-avatar" role="img" aria-label="Sam Park">S</span></div></li>
          <li class="dn-board-card is-source" aria-grabbed="true"><a href="#">Add expiration to share links</a><div class="dn-board-meta"><span class="dn-board-due is-soon">In 2 days</span><span class="dn-avatar" role="img" aria-label="Maya Lin">M</span></div></li>
          <li class="dn-board-card"><a href="#">Keep both copies on sync conflict</a><div class="dn-board-meta"><span class="dn-tag is-danger"><span class="dn-dot"></span>Blocked</span><span class="dn-avatar" role="img" aria-label="Alex Chen">A</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="In Review">
        <h3 class="dn-board-head">In Review<span class="dn-board-count">2</span><button class="dn-icon-button" type="button" aria-label="Add in In Review"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Swap new icon set into sidebar</a><div class="dn-board-meta"><span class="dn-tag">Design</span><span class="dn-avatar" role="img" aria-label="Sam Park">S</span></div></li>
          <li class="dn-board-drop" aria-hidden="true"></li>
          <li class="dn-board-card"><a href="#">Support pinyin matching in command palette</a><div class="dn-board-meta"><span class="dn-board-due">Nov 25</span><span class="dn-avatar" role="img" aria-label="Maya Lin">M</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="Done">
        <h3 class="dn-board-head">Done<span class="dn-board-count">40</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Tune dark-mode code block contrast</a><div class="dn-board-meta"><span>Done today</span><span class="dn-avatar" role="img" aria-label="Alex Chen">A</span></div></li>
        </ul>
        <button class="dn-board-more" type="button">38 earlier completed</button>
      </section>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Snap one column per viewport (next column edge peeking); hide column headers and put `is-plain` [panel tabs](../../../deernova-style/references/components/toolbar.md) with counts under the toolbar, collapse view switcher into More, and add a "Move to…" menu alongside edge-scroll drag.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Sidebar projects + toolbar segmented picker; native drag-and-drop (`⌘`-click multi-drag, cross-project, drag out as link).
- Spacebar opens `.inspector`, double-click opens detail, arrows navigate, `⌘→` advances one column.

```swift
ScrollView(.horizontal) {
    LazyHStack(alignment: .top, spacing: Deernova.space3) {
        ForEach(columns) { column in
            BoardColumn(column: column) {
                ForEach(column.cards) { card in BoardCard(card: card).draggable(card.transferID) }
            }
            .dropDestination(for: Card.TransferID.self) { ids, loc in move(ids, to: column, at: loc) }.frame(width: 240)
        }
    }.padding(Deernova.pageMargin)
}
.inspector(isPresented: $showsInspector) { CardInspector(card: selectedCard) }
.toolbar {
    Picker("View", selection: $view) { Text("List").tag(ViewMode.list); Text("Board").tag(ViewMode.board); Text("Calendar").tag(ViewMode.calendar) }.pickerStyle(.segmented)
    Button("New", systemImage: "plus", action: newCard)
}
```

```html
<div class="ex-mac has-aside">
  <nav class="ex-mac-sidebar" aria-label="Projects">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <p class="dn-sidebar-heading">Projects</p>
    <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg><span class="dn-sidebar-label">Release 2.0</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-board"/></svg><span class="dn-sidebar-label">Website Redesign</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Release 2.0</span><div class="dn-segmented" role="group" aria-label="View"><button type="button" aria-pressed="false">List</button><button type="button" aria-pressed="true">Board</button></div><button class="dn-glass dn-glass-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
    <div class="dn-board">
      <section class="dn-board-col" aria-label="To Do">
        <h3 class="dn-board-head">To Do<span class="dn-board-count">6</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Keep attachments on legacy note import</a><div class="dn-board-meta"><span class="dn-board-due">Nov 28</span><span class="dn-avatar" role="img" aria-label="Alex Chen">A</span></div></li>
        </ul>
      </section>
      <section class="dn-board-col" aria-label="In Progress">
        <h3 class="dn-board-head">In Progress<span class="dn-board-count">3 / 4</span></h3>
        <ul class="dn-board-cards">
          <li class="dn-board-card"><a href="#">Sort search results by last edited</a><div class="dn-board-meta"><span class="dn-board-due is-late">Due yesterday</span><span class="dn-avatar" role="img" aria-label="Sam Park">S</span></div></li>
          <li class="dn-board-card" aria-selected="true"><a href="#">Add expiration to share links</a><div class="dn-board-meta"><span class="dn-board-due is-soon">In 2 days</span><span class="dn-avatar" role="img" aria-label="Maya Lin">M</span></div></li>
        </ul>
      </section>
    </div>
  </div>
  <aside class="ex-mac-inspector" aria-label="Card">
    <h3 class="dn-board-inspect">Add expiration to share links</h3>
    <dl class="dn-props"><dt>Status</dt><dd>In Progress</dd><dt>Owner</dt><dd>Maya Lin</dd><dt>Due</dt><dd>Nov 21</dd></dl>
  </aside>
</div>
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Top swipeable column strip (tap or horizontal swipe), long-press edge drag + "Move to…" menu, tap card for detail, top-right New adds to active column.

```swift
TabView(selection: $column) {
    ForEach(columns) { column in
        List(column.cards) { card in
            NavigationLink(value: card) { BoardCardRow(card: card) }.contextMenu { MoveMenu(card: card, columns: columns) }
        }.tag(column.id)
    }
}
.tabViewStyle(.page(indexDisplayMode: .never))
.safeAreaInset(edge: .top) { ColumnStrip(columns: columns, selection: $column) }
.navigationTitle("Release 2.0").toolbar { Button("New", systemImage: "plus", action: newCard) }
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">Release 2.0</span><button class="dn-icon-button" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div>
      <div class="dn-panel-tabs is-plain" role="tablist" aria-label="Columns">
        <button type="button" role="tab" aria-selected="false">To Do 6</button>
        <button type="button" role="tab" aria-selected="true" id="ex-board-col-tab" aria-controls="ex-board-col-tab-panel">In Progress 3</button>
        <button type="button" role="tab" aria-selected="false">In Review 2</button>
        <button type="button" role="tab" aria-selected="false">Done</button>
      </div>
      <div role="tabpanel" id="ex-board-col-tab-panel" aria-labelledby="ex-board-col-tab">
      <ul class="dn-board-cards">
        <li class="dn-board-card"><a href="#">Sort search results by last edited</a><div class="dn-board-meta"><span class="dn-board-due is-late">Due yesterday</span><span class="dn-avatar" role="img" aria-label="Sam Park">S</span></div></li>
        <li class="dn-board-card"><a href="#">Keep both copies on sync conflict</a><div class="dn-board-meta"><span class="dn-tag is-danger"><span class="dn-dot"></span>Blocked</span><span class="dn-avatar" role="img" aria-label="Alex Chen">A</span></div></li>
      </ul>
      </div>
    </div>
  </div>
</div>
```

## States

| State | Presentation |
| --- | --- |
| No cards yet | Empty columns with "Add work to get started" + "Add" in the first column (no illustrations) |
| Empty column | Header only; show drop line on drag-over |
| No filter results | Empty columns + "No cards match your filters" + "Clear filters" above board |
| Move failed | Revert card; show "Couldn't move card, offline" + "Retry" |
| Remote move | Slide card smoothly without interrupting active drags |
| Read-only | Default cursor, drag disabled, omit header Add buttons |

## Don'ts

- Color-coding columns or tinting cards by status.
- Crowding cards with comment, attachment, subtask, priority, and reaction icons.
- Category columns with no workflow progression, or unbounded Done columns.
- Glowing drop columns, tilting cards, bouncy drop animations, or hard-blocking WIP modals.

# Search Results

Full-page global search so users see at a glance whether a match exists, where it lives, and how to refine the query. For filtering one list in place, use the search box in [List](list.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Search box | Top input keeping the query editable, with trailing clear | Yes |
| Scope | [Segmented control](../../../deernova-style/references/components/segmented.md) (All, Notes, Files, Members) with counts; zero-count tabs dim without disappearing | Multiple types |
| Results | Relevance-ranked rows: type icon, title, path, matching snippet | Yes |
| Groups | In "All", group by type (max 5 rows) + "View all 23 notes" | Multiple types |
| More | Trailing "Load more" or pagination; sync query and scope in URL | Many results |

- **Bold matched terms.** Style hits in titles and snippets with `weight-semibold` and `ink` over `ink-secondary`—never yellow highlights.
- **Search as you type (~200ms).** Default to the widest scope (or current folder when launched inside one); `↑`/`↓` moves, `Enter` opens, `Esc` clears; show recent searches/items before typing.

## Web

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
  <nav class="dn-sidebar" aria-label="Sidebar"><div class="dn-sidebar-section"><a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span><span class="dn-sidebar-count">⌘K</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span><span class="dn-sidebar-count">128</span></a><a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-sidebar-label">Tasks</span><span class="dn-sidebar-count">12</span></a></div></nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button dn-search-menu" type="button" aria-label="Open sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button><h2 class="dn-toolbar-title"><span>Search</span></h2></header>
    <div class="dn-app-content">
      <div class="dn-search">
        <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="settings" aria-label="Search"><button class="dn-input-action" type="button" aria-label="Clear"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></label>
        <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All 9</button><button type="button" aria-pressed="false">Notes 6</button><button type="button" aria-pressed="false">Tasks 3</button><button type="button" aria-pressed="false">Members 0</button></div>
        <div class="dn-results" role="listbox" aria-label="Search results">
          <div class="dn-results-section" role="group" aria-labelledby="ex-results-notes">
            <p class="dn-results-group" id="ex-results-notes">Notes</p>
            <a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>Settings</mark> Redesign: Account Group<small>Work / Design</small></span><span class="dn-result-snippet">Explain what happens when iCloud sync is off; keep other <mark>settings</mark> bare.</span></a>
            <a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title">Design Weekly Notes<small>Work</small></span><span class="dn-result-snippet">Draft <mark>settings</mark> wireframes first and review structure on Friday.</span></a>
            <button class="dn-button is-plain is-sm dn-results-more" type="button">View all 6 notes</button>
          </div>
          <div class="dn-results-section" role="group" aria-labelledby="ex-results-tasks">
            <p class="dn-results-group" id="ex-results-tasks">Tasks</p>
            <a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title">Wireframe <mark>settings</mark> page<small>Settings Redesign</small></span><span class="dn-result-snippet">Lin Yi · Due Nov 21</span></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile Web

- Scroll scope tabs horizontally with hidden scrollbars and edge fade ([Layout](../../../deernova-style/references/foundations/layout.md)); pin the search box and move the path under the title.

## Mac App

Native macOS shell (SwiftUI). Shares sections, tokens, and copy with Web; sizing follows [macOS](../../../deernova-style/references/scenes/macos.md).

- `.searchable(placement: .toolbar)` (`⌘F`) + `.searchScopes` below (`Enter` opens, `⌘Enter` opens in new window), or `⌘K` [Command Palette](../../../deernova-style/references/components/command.md) for global jump.

```swift
ResultsView(query: query, scope: scope).searchable(text: $query, placement: .toolbar)
    .searchScopes($scope) { Text("All").tag(Scope.all); Text("Notes").tag(Scope.notes); Text("Tasks").tag(Scope.tasks) }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><label class="dn-input-group ex-mac-search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="settings" aria-label="Search"></label></div>
  <div class="ex-mac-pad">
    <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All 9</button><button type="button" aria-pressed="false">Notes 6</button><button type="button" aria-pressed="false">Tasks 3</button></div>
    <ul class="dn-results" role="listbox" aria-label="Search results">
      <li class="dn-results-group" role="presentation">Notes</li>
      <li><a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>Settings</mark> Redesign: Account Group</span><span class="dn-result-snippet">Explain what happens when iCloud sync is off.</span></a></li>
      <li class="dn-results-group" role="presentation">Tasks</li>
      <li><a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title">Wireframe <mark>settings</mark> page</span><span class="dn-result-snippet">Lin Yi · Due Nov 21</span></a></li>
    </ul>
  </div>
</div>
```

## iPhone App

Native iOS shell (SwiftUI). Shares sections, tokens, and copy with Web; iPad uses the Mac structure with touch sizing.

- Focus `.searchable` on entry above recent searches, place `.searchScopes` horizontally below, and dismiss the keyboard immediately on scroll.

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
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" value="settings" aria-label="Search"></label>
      <div class="dn-segmented" role="group" aria-label="Scope"><button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Notes</button><button type="button" aria-pressed="false">Tasks</button></div>
      <ul class="dn-results" role="listbox" aria-label="Search results">
        <li class="dn-results-group" role="presentation">Notes</li>
        <li><a class="dn-result" href="#" role="option" aria-selected="true"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-result-title"><mark>Settings</mark> Redesign: Account Group</span><span class="dn-result-snippet">Explain what happens when iCloud sync is off.</span></a></li>
        <li class="dn-results-group" role="presentation">Tasks</li>
        <li><a class="dn-result" href="#" role="option"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-result-title">Wireframe <mark>settings</mark> page</span><span class="dn-result-snippet">Lin Yi · Due Nov 21</span></a></li>
      </ul>
    </div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| No results | Keep query; show `No results for "quarterly budget"`, spelling/scope hints ("3 in All"), and top shortcuts |
| Searching | Keep previous results visible with an inline `spinner`—never flash skeletons |
| Error | "Search didn't finish" + "Retry" while preserving the query |
| Huge total | Show magnitude ("1,000+ results") instead of slow exact counts |
| Hidden permissions | Omit restricted rows; if all filtered out, note "2 results hidden by permissions" |

## Don'ts

- Clear the input on submit or highlight matches with yellow/colored background pills.
- Show bare "No results", cute quips, or disguise promoted items as matches.
- Show titles without path/snippet, flash skeletons on every keystroke, or crowd the top with "Advanced search" filters.

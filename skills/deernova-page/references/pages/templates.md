# Templates

Start a new page from reusable structures (meeting notes, specs, weekly updates, postmortems) via sidebar Templates or "Start from template". Team templates come first; clicking opens a read-only preview before creating.

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Categories | Left rail: Team, Personal, Meetings, Projects, Writing, plus search | Yes |
| Grid | [Cards](cards.md) with miniature doc thumbnails, title, and one-line "when to use" | Yes |
| Blank page | First tile in the grid | Yes |
| Preview | Read-only full-page preview with "Use template" in topbar | Yes |
| Save as template | More › Save as template on any page to store in Personal or Team | Yes |

- **Live miniature thumbnails, team first.** Render scaled-down real headings and blocks—no illustrations, photos, or icons. Team templates lead; built-in templates follow.
- **Actionable placeholders, detached copies.** Muted prompts like "(The single decision for this meeting)" clear on typing—never "Type content here". Created pages detach from the template; previews list bundled subpages/databases. No store ratings, download counts, or badges.

## Web

```css
.dn-templates { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-templates-main { min-width: 0; overflow-y: auto; padding: var(--space-6) var(--page-margin) var(--space-10); }
.dn-templates-main h3 { margin: 0 0 var(--space-3); color: var(--ink-tertiary); font: var(--weight-medium) var(--type-footnote-size)/var(--type-footnote-line) var(--font-sans); }
.dn-templates-main .dn-gallery { grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); margin-bottom: var(--space-8); }
.dn-mini-doc { display: grid; align-content: start; gap: var(--space-1); box-sizing: border-box; height: 100%; overflow: hidden; -webkit-mask-image: linear-gradient(var(--ink) calc(100% - var(--space-6)), transparent); mask-image: linear-gradient(var(--ink) calc(100% - var(--space-6)), transparent); padding: var(--space-3) var(--space-4); color: var(--ink-tertiary); font: var(--weight-regular) calc(var(--type-caption-size) * 0.75)/1.4 var(--font-sans); }
.dn-mini-doc > strong { margin-bottom: 2px; color: var(--ink); font: var(--weight-semibold) var(--type-caption-size)/1.3 var(--font-serif); }
.dn-mini-doc > b { margin-top: 3px; color: var(--ink-secondary); font-weight: var(--weight-semibold); }
.dn-mini-doc > i { display: block; height: 5px; border-radius: var(--radius-full); background: var(--fill-selected); font-style: normal; }
.dn-mini-doc > i.is-short { width: 60%; }
.dn-tile-preview.is-blank { display: grid; place-items: center; color: var(--ink-tertiary); }
.dn-tile-preview.is-blank > .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
.dn-doc .dn-placeholder { color: var(--ink-tertiary); }
.dn-doc > .dn-template-note { margin: 0 0 var(--space-12); padding: var(--space-2) var(--space-3); border-radius: var(--radius-md); background: var(--surface-sunken); color: var(--ink-secondary); font: var(--type-footnote); }
/* Narrow-only: the categories as a row of short tabs that scrolls sideways; a bar holding the use button. */
.dn-template-tabs, .dn-template-narrow, .dn-template-bar { display: none; }
.dn-template-tabs { gap: var(--space-2); margin: 0 calc(-1 * var(--page-margin)) var(--space-6); padding: 0 var(--page-margin); overflow-x: auto; scrollbar-width: none; }
.dn-template-tabs > a { flex: none; display: inline-flex; align-items: center; height: var(--button-height-sm); padding: 0 var(--space-3); border: var(--stroke-line) solid var(--line); border-radius: var(--radius-full); color: var(--ink-secondary); font: var(--type-footnote); text-decoration: none; white-space: nowrap; }
.dn-template-tabs > a[aria-current="page"] { border-color: transparent; background: var(--fill-selected); color: var(--ink); font-weight: var(--weight-medium); }
@media (max-width: 760px) {
  .dn-templates { grid-template-columns: minmax(0, 1fr); }
  .dn-templates > .dn-settings-nav, .dn-template-wide { display: none; }
  .dn-template-tabs { display: flex; }
  .dn-template-narrow { display: inline-flex; }
  .dn-templates-main .dn-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-bottom: var(--space-6); }
  .dn-template-bar { display: block; flex: none; padding: var(--space-2) var(--page-margin) calc(var(--space-2) + env(safe-area-inset-bottom)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
  .dn-template-bar > .dn-button { width: 100%; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button><h2 class="dn-toolbar-title"><span>Start from template</span></h2><div class="dn-toolbar-actions"><button class="dn-icon-button dn-template-narrow" type="button" aria-label="Search templates"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button></div></header>
  <div class="dn-templates">
    <nav class="dn-settings-nav" aria-label="Categories">
      <label class="dn-input-group"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><input type="search" placeholder="Search templates" aria-label="Search templates"></label>
      <a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">All</span></a>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Team</span><span class="dn-sidebar-count">4</span></a>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Personal</span><span class="dn-sidebar-count">2</span></a>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Meetings</span></a>
    </nav>
    <div class="dn-templates-main">
      <nav class="dn-template-tabs" aria-label="Categories"><a href="#" aria-current="page">All</a><a href="#">Team 4</a><a href="#">Personal 2</a><a href="#">Meetings</a></nav>
      <h3>Hillside Studio</h3>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview is-blank"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></div><div class="dn-tile-text"><span class="dn-tile-title">Blank page</span><span class="dn-tile-meta">Start from scratch</span></div></a>
        <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Product Spec</strong>Background<i></i><i class="is-short"></i><b>Scope</b><i></i><b>Non-goals</b><i class="is-short"></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Product Spec</span><span class="dn-tile-meta">Define scope and non-goals</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Weekly Sync</strong><b>Last week</b><i></i><b>Decisions</b><i></i><b>Actions</b><i class="is-short"></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Weekly Sync</span><span class="dn-tile-meta">Mondays, 30 min</span></div></a>
      </div>
      <h3>Personal</h3>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Weekly Update</strong><b>Shipped</b><i></i><b>Next</b><i></i><b>Blockers</b><i class="is-short"></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Weekly Update</span><span class="dn-tile-meta">Every Friday</span></div></a>
      </div>
      <h3>Built-in</h3>
      <div class="dn-gallery">
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Book Notes</strong><b>One sentence</b><i class="is-short"></i><b>Excerpts</b><i></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Book Notes</span><span class="dn-tile-meta">After finishing a book</span></div></a>
        <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Project Plan</strong><b>Goals</b><i class="is-short"></i><b>Milestones</b><i></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Project Plan</span><span class="dn-tile-meta">Includes a task database</span></div></a>
      </div>
    </div>
  </div>
</div></div>
```

Read-only preview with bundled-resource note and placeholder prompts:

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar"><button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Templates</button><div class="dn-toolbar-actions"><button class="dn-button is-primary dn-template-wide" type="button">Use template</button></div></header>
  <div class="dn-editor"><div class="dn-editor-scroll"><article class="dn-doc">
    <p class="dn-template-note">Team template by Yao, updated Nov 2. Creates this page and 1 "Open Questions" database.</p>
    <h1>Product Spec</h1>
    <h2>Background</h2><p class="dn-placeholder">(Who hits the problem, how often, and current workarounds)</p>
    <h2>Scope</h2><p class="dn-placeholder">(Deliverables for this release, one verifiable sentence each)</p>
  </article></div></div>
  <div class="dn-template-bar"><button class="dn-button is-primary" type="button">Use template</button></div>
</div></div>
```

### Narrow Screens

- Categories become a horizontal pill strip over a 2-column grid; preview opens full-screen with "Use template" pinned at bottom.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- ⌘N creates blank; ⇧⌘N opens chooser sheet (Space for Quick Look, Return to use); File › Save as Template saves the active page.

```swift
.sheet(isPresented: $choosingTemplate) {
    NavigationSplitView { List(TemplateCategory.allCases, selection: $category) { Text($0.title) } } detail: {
        ScrollView { LazyVGrid(columns: [GridItem(.adaptive(minimum: 180), spacing: Deernova.cardGap)]) { ForEach(templates(in: category)) { t in TemplateTile(template: t).onTapGesture(count: 2) { use(t) } } }.padding(Deernova.pageMargin) }
    }.frame(width: 760, height: 520)
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Categories"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Team</span><span class="dn-sidebar-count">4</span></a><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Personal</span><span class="dn-sidebar-count">2</span></a><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Meetings</span></a></nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Start from template</span><button class="dn-button is-primary is-sm" type="button">Use</button></div>
    <div class="ex-mac-body"><div class="dn-gallery">
      <a class="dn-tile" href="#" aria-current="true"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Product Spec</strong>Background<i></i><b>Scope</b><i></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Product Spec</span></div></a>
      <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Weekly Sync</strong><b>Last week</b><i></i><b>Decisions</b><i></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Weekly Sync</span></div></a>
      <a class="dn-tile" href="#"><div class="dn-tile-preview is-blank"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></div><div class="dn-tile-text"><span class="dn-tile-title">Blank page</span></div></a>
    </div></div>
  </div>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Long-press New for "Start from template" sheet (category strip + 2-column grid); tap pushes preview; Save as template lives in More.

```swift
NavigationStack { ScrollView { CategoryStrip(selection: $category); LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: Deernova.cardGap) { ForEach(templates(in: category)) { t in NavigationLink(value: t) { TemplateTile(template: t) } } }.padding(.horizontal) }.navigationTitle("Start from template").navigationDestination(for: Template.self) { TemplatePreview(template: $0) } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button">Cancel</button></div>
  <h3 class="ex-ios-large">Start from template</h3>
  <div class="dn-segmented" role="group" aria-label="Categories"><button type="button" aria-pressed="true">Team</button><button type="button" aria-pressed="false">Personal</button><button type="button" aria-pressed="false">Built-in</button></div>
  <div class="dn-gallery ex-gallery-2">
    <a class="dn-tile" href="#"><div class="dn-tile-preview is-blank"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></div><div class="dn-tile-text"><span class="dn-tile-title">Blank page</span></div></a>
    <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Product Spec</strong>Background<i></i><b>Scope</b><i class="is-short"></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Product Spec</span></div></a>
    <a class="dn-tile" href="#"><div class="dn-tile-preview"><div class="dn-mini-doc"><strong>Weekly Sync</strong><b>Decisions</b><i></i><i class="is-short"></i></div></div><div class="dn-tile-text"><span class="dn-tile-title">Weekly Sync</span></div></a>
  </div>
</div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| No team templates | "Save any page as a template for your team" + "How to save" link |
| No search match | "No template named 'OKR'" followed by Blank page and top 3 templates |
| Large database | Preview notes "Creates 1 database (schema only, excludes 120 rows)" |
| Deleted / Read-only | Existing pages stay intact; without team write access, Save offers Personal only |

## Don'ts

- Using illustrations, photos, or gradient blocks instead of scaled-down template previews.
- Turning the library into a store with download counts, star ratings, "Hot" badges, or paid tags.
- Using "Type content here" / "Lorem ipsum", mutating existing pages on edit, or forcing templates before blank pages.

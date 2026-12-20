# Document Editor

Where users write notes and documents. Outside the active words, the interface stays quiet.

## Sections

| Section | Content | Required |
| --- | --- | --- |
| Topbar | Parent folder link left; save state, Share, More right (no formatting buttons) | Yes |
| Title | First document line typed inline above body; no separate title field | Yes |
| Body | Centered column up to `content-max`; `type-body` default, `type-prose` for reading | Yes |
| Format bar | Floats above text selection (bold, italic, link, heading, list) | Yes |
| Insert menu | Typing `/` on empty line opens [Command](../../../deernova-style/references/components/command.md) menu | Yes |
| Outline | Collapsible right rail from headings; hidden under 3 headings | No |

- **No persistent toolbar.** Rely on selection formatting, shortcuts, and Markdown (`#`, `-`, `**`); block spacing comes from block type, never blank lines.
- **Silent autosave & receding chrome.** Topbar shows muted "Saved" ("Saved locally" offline); chrome fades to `ink-tertiary` while typing and restores on hover; word count lives in More.

## Web

```css
.dn-editor { display: grid; grid-template-columns: minmax(0, 1fr) auto; flex: 1; min-height: 0; }
.dn-editor-scroll { position: relative; min-width: 0; min-height: 0; overflow-y: auto; scrollbar-gutter: stable both-edges; padding: var(--space-12) var(--page-margin); }
.dn-doc { max-width: var(--content-max); margin-inline: auto; color: var(--ink); font: var(--type-body); }
.dn-doc h1 { margin: 0 0 var(--space-6); font: var(--type-display); letter-spacing: var(--type-display-tracking); }
.dn-doc h2 { margin: var(--space-8) 0 var(--space-3); font: var(--type-headline); }
.dn-doc p { margin: 0 0 var(--space-3); }
.dn-doc > :first-child { margin-top: 0; }
.dn-doc :is(ul, ol) { margin: 0 0 var(--space-3); padding-left: 1.4em; }
.dn-doc ::selection { background: var(--fill-selected); }
.dn-doc mark.is-selected { background: var(--fill-selected); color: inherit; }
.dn-save-state { color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-format-bar { position: absolute; display: flex; gap: var(--gap-tight); padding: var(--space-1); border: var(--stroke-line) solid var(--line); border-radius: var(--menu-radius); background: var(--surface-raised); box-shadow: var(--shadow-float); }
.dn-outline { display: grid; align-content: start; gap: 0; width: 200px; padding: var(--space-12) var(--space-4); font: var(--type-footnote); }
.dn-outline a { display: flex; align-items: center; min-height: var(--hit-min); color: var(--ink-tertiary); text-decoration: none; }
.dn-outline a.is-sub { padding-left: var(--space-3); }
.dn-outline a[aria-current="true"] { color: var(--ink); }
/* The selection wraps the bar, so the bar sits centred above the selected text. */
.dn-selection { position: relative; }
.dn-selection > .dn-format-bar { bottom: calc(100% + var(--space-2)); left: 50%; translate: -50% 0; z-index: 1; }
@media (max-width: 960px) { .dn-editor { grid-template-columns: minmax(0, 1fr); } .dn-outline { display: none; } }
/* On a phone the bar is one row pinned to the bottom (above the keyboard), scrolling sideways. */
@media (max-width: 760px) {
  .dn-selection > .dn-format-bar { position: fixed; inset: auto 0 0; translate: none; overflow-x: auto; padding: var(--space-1) var(--page-margin) calc(var(--space-1) + env(safe-area-inset-bottom)); border-width: var(--stroke-line) 0 0; border-radius: 0; box-shadow: none; }
}
```

```html
<div class="dn-app ex-page is-tall"><div class="dn-app-main">
  <header class="dn-toolbar">
    <button class="dn-button is-plain" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Work</button>
    <div class="dn-toolbar-actions"><span class="dn-save-state">Saved</span><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button><button class="dn-icon-button" type="button" aria-label="More"><svg class="dn-icon" aria-hidden="true"><use href="#dn-more"/></svg></button></div>
  </header>
  <div class="dn-editor">
    <div class="dn-editor-scroll"><article class="dn-doc">
      <h1>Home Redesign: Round 2</h1>
      <p>Navigation hierarchy drew the most feedback: five of seven participants missed Archive. Next pass moves it to the footer <span class="dn-selection"><span class="dn-format-bar" role="toolbar" aria-label="Format"><button class="dn-icon-button" type="button" aria-label="Bold" aria-pressed="true"><b>B</b></button><button class="dn-icon-button" type="button" aria-label="Italic"><i>I</i></button><button class="dn-icon-button" type="button" aria-label="Link"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg></button><button class="dn-icon-button" type="button" aria-label="List"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button></span><mark class="is-selected">alongside Trash</mark></span>.</p>
      <h2>Findings</h2><ul><li>Five missed Archive and checked More first.</li><li>Three mistook Recent for Favorites.</li></ul>
      <h2>Next</h2><ul><li>Update prototype by Wednesday</li><li>Run round 3 on Monday</li></ul>
    </article></div>
    <nav class="dn-outline" aria-label="Outline"><a href="#" aria-current="true">Home Redesign: Round 2</a><a class="is-sub" href="#">Findings</a><a class="is-sub" href="#">Next</a></nav>
  </div>
</div></div>
```

### Narrow Screens

- Below `breakpoint-md`, outline moves into More; touch pins format bar above the keyboard and hides the sidebar while typing.

## Mac App

SwiftUI shell over the shared spec; see [macOS](../../../deernova-style/references/scenes/macos.md).

- Formatting sits in menu bar (`Format`) + shortcuts; toolbar keeps Share and More; ⌃⌘F enters full-screen focus, `.inspector` holds outline, and File › Revert To handles history.

```swift
DocumentGroup(newDocument: NoteDocument()) { file in
    EditorView(document: file.$document).toolbar { ShareLink(item: file.fileURL!) }
}.commands { TextFormattingCommands() }
```

```html
<div class="ex-mac is-small ex-mac-wide">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">Home Redesign: Round 2</span><button class="dn-glass dn-glass-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
  <div class="ex-mac-pad"><article class="dn-doc"><h1>Home Redesign: Round 2</h1><p>Navigation hierarchy drew the most feedback: five of seven missed Archive.</p><h2>Next</h2><ul><li>Update prototype by Wednesday</li><li>Run round 3 on Monday</li></ul></article></div>
</div>
```

## iPhone App

SwiftUI iOS shell (iPad follows Mac layout with touch sizing).

- Format bar pins to `.toolbar(placement: .keyboard)` with horizontal scroll; `/` sheet rises above keyboard; nav bar hides while typing.

```swift
EditorView(document: $document).navigationBarTitleDisplayMode(.inline)
    .toolbar { ToolbarItemGroup(placement: .keyboard) { FormatButtons() } }
```

```html
<div class="ex-device"><div class="ex-phone" data-density="touch"><div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div><div class="ex-phone-body">
  <div class="ex-ios-nav"><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg>Work</button><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
  <article class="dn-doc"><h1>Home Redesign: Round 2</h1><p>Navigation hierarchy drew the most feedback: five of seven missed Archive.</p><h2>Next</h2><ul><li>Update prototype by Wednesday</li></ul></article>
</div><div class="ex-keyboard-bar" role="toolbar" aria-label="Format"><button class="dn-icon-button" type="button" aria-label="Bold"><b>B</b></button><button class="dn-icon-button" type="button" aria-label="Italic"><i>I</i></button><button class="dn-icon-button" type="button" aria-label="List"><svg class="dn-icon" aria-hidden="true"><use href="#dn-list"/></svg></button><button class="dn-icon-button" type="button" aria-label="Link"><svg class="dn-icon" aria-hidden="true"><use href="#dn-link"/></svg></button><button class="dn-icon-button" type="button" aria-label="Insert"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button></div><div class="ex-keyboard" aria-hidden="true"></div></div></div>
```

## States

| State | Behavior |
| --- | --- |
| New empty doc | Cursor in title ("Title" placeholder); line 1 shows "Type / to insert", clearing on input |
| Saving | "Saving" without spinner; after 2s failure switches to "Not saved, retrying" |
| Concurrent edit | Remote cursors inline; active editor avatars at topbar right |
| Sync conflict | Top [Banner](../../../deernova-style/references/components/banner.md) ("Newer changes on another device" + Compare / Use this version) |
| Read-only | No format bar or insert menu; topbar shows "Read-only" + "Duplicate to edit" |

## Don'ts

- Pinning a Word-style row of formatting icons across the topbar.
- Splitting title into a separate form input above the body, or flashing Save toasts.
- Stretching body prose full-bleed or using tiny serif body text.
- Pinning word count, read time, or bright chrome while typing.

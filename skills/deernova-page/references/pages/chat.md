# AI Chat

Back-and-forth conversation with AI: new chat home, active thread, and side-by-side artifact preview. The thread is the hero; the chrome recedes. See [Composer](../../../deernova-style/references/components/composer.md), [Message](../../../deernova-style/references/components/message.md), [Step Row](../../../deernova-style/references/components/step-row.md), and [Artifact](../../../deernova-style/references/components/artifact.md).

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Sidebar | New chat, search, recent chats grouped by Today / This Week / Earlier (AI-titled, editable), account footer; auto-collapses when preview opens | Desktop yes |
| Toolbar | Sidebar toggle (drawer on narrow), chat menu (rename, share, delete), share button; home shows toggle only | Yes |
| New Chat Home | Greeting, composer, and 3–4 [suggestions](../../../deernova-style/references/components/suggestion.md), centered | New chat |
| Thread | User messages in right bubbles; AI replies on canvas; thinking/tool calls collapsed to one gray line | Yes |
| Composer | Bottom-docked, thread width; attachments, `@`, `/` inside; model + context below; send/stop share one slot | Yes |
| Preview Pane | Opens on right for generated files/pages/images; narrows thread without leaving route | When artifact exists |

- **Center thread up to `content-max`.** Messages indent `space-3` further per side so prose stays clear of composer edges.
- **Keep suggestions concrete.** Show 3–4 real capabilities ("Summarize a document"), never "Ask me anything"; hide after first message; max 3 follow-ups.
- **Follow stream, yield to scroll.** Auto-scroll while streaming; pause on upward scroll with "Jump to bottom"; resume at bottom.
- **Start with the answer.** No filler greetings or emoji subheadings; show copy/regenerate/feedback on hover.
- **Pause inline for approvals.** Pin [approval cards](../../../deernova-style/references/components/approval.md) in-thread before risky actions; collapse to one summary line once resolved.
- Use [AI Task](task.md) for autonomous multi-minute work; show the disclaimer once below the composer ([Composer](../../../deernova-style/references/components/composer.md)).

## Web

Layout CSS and HTML for desktop and mobile browsers; responsive overrides follow below.

```css
.dn-chat { display: grid; grid-template-columns: minmax(0, 1fr) auto; flex: 1; min-height: 0; }
.dn-chat-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-chat-scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-gutter: stable both-edges; padding: var(--space-6) 0; }
.dn-chat-dock { padding-bottom: var(--space-4); }
.dn-chat-scroll .dn-thread { padding-inline: calc(var(--page-margin) + var(--space-3)); }
.dn-chat .dn-preview { width: min(48vw, 560px); }
/* New chat home: composer and metadata fill the centered column */
.dn-home-main > .dn-composer-stack { width: 100%; }
/* Preview document: heading, body, and table aligned with preview header */
.dn-chat-doc { padding: var(--space-6) var(--space-4) var(--space-8); overflow-y: auto; }
.dn-chat-doc > h3 { margin: 0 0 var(--space-3); font: var(--type-title); }
.dn-chat-doc > p { margin: 0 0 var(--space-4); color: var(--ink-secondary); }
.dn-chat-doc > .dn-table { margin-bottom: var(--space-4); }
@media (max-width: 960px) {
  .dn-chat { grid-template-columns: minmax(0, 1fr); }
  .dn-chat .dn-preview { position: fixed; inset: 0 0 0 auto; z-index: var(--z-overlay); width: min(100%, var(--sheet-width-md)); box-shadow: var(--shadow-float); }
}
```

New chat home (grouped sidebar, minimal toolbar, centered composer and suggestions):

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="Sidebar">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg><span class="dn-sidebar-label">New chat</span><span class="dn-sidebar-count">⌘N</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span><span class="dn-sidebar-count">⌘K</span></a>
    </div>
    <div class="dn-sidebar-scroll">
      <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading"><span>Today</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Q3 revenue analysis</span></a></details>
      <details class="dn-sidebar-group" open><summary class="dn-sidebar-heading"><span>This Week</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary><a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Draft email to design team</span></a></details>
    </div>
    <div class="dn-sidebar-footer"><span class="dn-avatar" aria-hidden="true">A</span><span class="dn-sidebar-label">Alex Lin</span><span class="dn-sidebar-count">Pro</span><button class="dn-icon-button" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button></div>
  </nav>
  <div class="dn-app-main">
    <header class="dn-toolbar"><button class="dn-icon-button" type="button" aria-label="Collapse sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button></header>
    <div class="dn-app-content"><div class="dn-home"><div class="dn-home-main">
      <h2 class="dn-home-title">Good afternoon, Alex</h2>
      <div class="dn-composer-stack">
        <div class="dn-composer is-stacked">
          <textarea rows="2" aria-label="Message" placeholder="Describe a task or drop files here"></textarea>
          <div class="dn-composer-toolbar">
            <button class="dn-icon-button" type="button" aria-label="Attach" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
            <button class="dn-icon-button" type="button" aria-label="Tools" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-options"/></svg></button>
            <div class="dn-composer-end"><button class="dn-icon-button" type="button" aria-label="Voice input"><svg class="dn-icon" aria-hidden="true"><use href="#dn-voice"/></svg></button><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
          </div>
        </div>
        <div class="dn-composer-meta"><button class="dn-meta-button" type="button" aria-haspopup="menu"><b>DeepSeek V3</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button></div>
      </div>
      <div class="dn-suggestions" role="group" aria-label="Suggestions">
        <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span>Summarize a document</span></button>
        <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-mail"/></svg><span>Draft an email</span></button>
        <button class="dn-suggestion" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-table"/></svg><span>Organize a table</span></button>
      </div>
    </div></div></div>
  </div>
</div>
```

Active conversation (collapsed tool step, artifact card, preview pane open on right):

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-icon-button" type="button" aria-label="Expand sidebar"><svg class="dn-icon" aria-hidden="true"><use href="#dn-sidebar"/></svg></button>
      <button class="dn-toolbar-title" type="button"><span>Q3 revenue analysis</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-toolbar-actions"><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    </header>
    <div class="dn-chat">
      <div class="dn-chat-main">
        <div class="dn-chat-scroll"><div class="dn-column dn-thread">
          <div class="dn-message-user">Summarize Q3 subscription data, focusing on annual plans</div>
          <details class="dn-activity"><summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Read 3 files<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary></details>
          <div class="dn-message-assistant">
            <p>Annual plan share rose from 31% to 44% following September's pricing update.</p>
            <ul><li>New annual subscriptions grew 62% MoM in September with no drop in monthly plans.</li><li>Refund rate held steady at 1.2%.</li></ul>
            <p>Full breakdown is in the preview on the right.</p>
            <div class="dn-artifact" role="button" tabindex="0" aria-current="true"><span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></span><span class="dn-artifact-text"><span class="dn-artifact-title">Q3 Revenue Analysis</span><span class="dn-artifact-meta">Document, 3 pages</span></span></div>
          </div>
        </div></div>
        <div class="dn-column dn-chat-dock"><div class="dn-composer-stack">
          <div class="dn-composer"><button class="dn-icon-button" type="button" aria-label="Attach" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><textarea rows="1" aria-label="Message" placeholder="Follow up"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div>
          <div class="dn-composer-meta"><button class="dn-meta-button" type="button" aria-haspopup="menu"><b>DeepSeek V3</b><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button><span class="dn-context-ring" role="img" aria-label="30% context used"></span></div>
        </div></div>
      </div>
      <aside class="dn-preview" aria-label="Preview">
        <div class="dn-preview-head"><span class="dn-preview-title">Q3 Revenue Analysis</span><div class="dn-preview-head-end"><button class="dn-icon-button" type="button" aria-label="Download"><svg class="dn-icon" aria-hidden="true"><use href="#dn-download"/></svg></button><button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></div></div>
        <div class="dn-preview-frame dn-chat-doc">
          <h3>Annual share reached 44%</h3>
          <p>Switching September's annual promo to an upfront discount lifted new annual signups by 62%.</p>
          <table class="dn-table">
            <thead><tr><th scope="col">Month</th><th class="is-number" scope="col">Annual share</th><th class="is-number" scope="col">New subs</th></tr></thead>
            <tbody><tr><td>Aug</td><td class="is-number">33%</td><td class="is-number">1,310</td></tr><tr><td>Sep</td><td class="is-number">44%</td><td class="is-number">2,120</td></tr></tbody>
          </table>
        </div>
      </aside>
    </div>
  </div>
</div>
```

### Narrow & Mobile Web

- Below `breakpoint-md`: preview becomes a right-hand [sheet](../../../deernova-style/references/components/sheet.md) over the thread.
- Below `breakpoint-sm`: sidebar collapses to a drawer; composer docks above safe area and keyboard; user bubbles max 80%, replies full width.

## Mac App

Native SwiftUI shell; shared sections, tokens, and copy. See [macOS](../../../deernova-style/references/scenes/macos.md).

- `NavigationSplitView`: Liquid Glass sidebar for chats, `.inspector` for preview (⌥⌘I), toolbar title menu + Share.
- Shortcuts: ⌘N new chat, ⌘K search, ⌘. or Esc stop, ⌘⇧C copy last reply.

```swift
NavigationSplitView {
    List(conversations, selection: $selected) { Text($0.title) }
        .toolbar { Button("New Chat", systemImage: "square.and.pencil", action: newChat) }
} detail: {
    ThreadView(conversation: selected)
        .safeAreaInset(edge: .bottom) { Composer() }
        .navigationTitle(selected?.title ?? "")
        .toolbar { ShareLink(item: shareURL) }
        .inspector(isPresented: $showsPreview) { ArtifactPreview() }
}
```

```html
<div class="ex-mac">
  <nav class="ex-mac-sidebar" aria-label="Chats">
    <div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-new-chat"/></svg><span class="dn-sidebar-label">New chat</span></a>
    <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span></a>
    <p class="dn-sidebar-heading">Today</p>
    <a class="dn-sidebar-item" href="#" aria-current="page"><span class="dn-sidebar-label">Q3 revenue analysis</span></a>
    <p class="dn-sidebar-heading">This Week</p>
    <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Draft email to design team</span></a>
  </nav>
  <div class="ex-mac-main">
    <div class="ex-mac-bar"><span class="ex-mac-title">Q3 revenue analysis</span><button class="dn-glass dn-glass-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
    <div class="ex-mac-body"><div class="dn-thread">
      <div class="dn-message-user">Summarize Q3 subscription data, focusing on annual plans</div>
      <details class="dn-activity"><summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Read 3 files<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary></details>
      <div class="dn-message-assistant"><p>Annual plan share rose from 31% to 44% following September's pricing update.</p><div class="dn-artifact" role="button" tabindex="0" aria-current="true"><span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></span><span class="dn-artifact-text"><span class="dn-artifact-title">Q3 Revenue Analysis</span><span class="dn-artifact-meta">Document, 3 pages</span></span></div></div>
    </div></div>
    <div class="ex-mac-dock"><div class="dn-composer"><button class="dn-icon-button" type="button" aria-label="Attach"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><textarea rows="1" aria-label="Message"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## iPhone App

Native iOS SwiftUI shell; shared sections, tokens, and copy. iPad uses Mac split layout with touch sizing.

- Root chat list (`NavigationStack`) pushes into thread; composer docks above keyboard.
- Preview opens in a full-screen sheet; home suggestions scroll in two rows; long-press replies for copy/regenerate.

```swift
NavigationStack {
    List(conversations) { NavigationLink($0.title, value: $0) }
        .navigationTitle("Chats")
        .toolbar { Button("New Chat", systemImage: "square.and.pencil", action: newChat) }
        .navigationDestination(for: Conversation.self) { conversation in
            ThreadView(conversation: conversation).safeAreaInset(edge: .bottom) { Composer() }.navigationBarTitleDisplayMode(.inline)
        }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-left"/></svg></button><span class="ex-ios-nav-title">Q3 revenue analysis</span><button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button></div>
      <div class="dn-thread">
        <div class="dn-message-user">Summarize Q3 subscription data, focusing on annual plans</div>
        <details class="dn-activity"><summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Read 3 files<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary></details>
        <div class="dn-message-assistant"><p>Annual plan share rose from 31% to 44%.</p><div class="dn-artifact" role="button" tabindex="0"><span class="dn-artifact-icon"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg></span><span class="dn-artifact-text"><span class="dn-artifact-title">Q3 Revenue Analysis</span><span class="dn-artifact-meta">Document, 3 pages</span></span></div></div>
      </div>
    </div>
    <div class="ex-ios-dock"><div class="dn-composer"><button class="dn-icon-button" type="button" aria-label="Attach"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button><textarea rows="1" aria-label="Message"></textarea><button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button></div></div>
  </div>
</div>
```

## States

| State | Behavior |
| --- | --- |
| Streaming | Stream reply in place; send swaps to stop (`Esc` also stops) |
| Stopped | Keep partial output, append gray "Stopped" note with "Continue" |
| Error | Show inline error ("Network disconnected") + "Retry" in reply slot; preserve prompt |
| Context full | Prompt to "Start a new chat with a summary" plus action button |
| Pending approval | Approval card stays inline; sidebar shows indicator dot beside the chat |
| No history | Sidebar shows "New chat" only; no empty-state illustration |

## Don'ts

- Wrap AI replies in chat bubbles or add filler greetings, closings, or emoji subheadings.
- Pin five action pills under every reply or expand tool logs inline by default.
- Use vague suggestions ("Ask me anything") or exceed four suggestions.
- Force scroll-to-bottom while the user reads higher up.
- Navigate away to open previews, losing thread scroll position.
- Repeat "AI may make mistakes" across toolbar, home, and composer.

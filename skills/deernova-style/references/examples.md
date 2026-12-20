# Full-Page Examples

How the first six [Principles](../SKILL.md) look on real pages. Each pairs a typical AI-generated "Don't" with a Deernova "Do" using spec components (`ex-*` classes only frame the specimen).

## Example 1: Notes App Home

Don't:

```html
<div class="ex-page" style="display:grid;grid-template-columns:200px 1fr;background:#f8fafc;color:#0f172a;font:13px/1.5 Inter,system-ui,sans-serif">
  <aside style="display:grid;align-content:start;gap:6px;padding:16px;background:linear-gradient(180deg,#eef2ff,#faf5ff);border-right:1px solid #e2e8f0">
    <div style="display:flex;align-items:center;gap:8px;font-weight:700"><span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff">✦</span>NoteAI<span style="padding:1px 6px;border-radius:99px;background:#ede9fe;color:#7c3aed;font-size:10px">BETA</span></div>
    <button type="button" style="margin:10px 0;padding:8px;border:0;border-radius:10px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;font-weight:600;box-shadow:0 4px 14px #a855f755">✨ New AI Note</button>
    <span style="font-size:10px;font-weight:600;letter-spacing:.08em;color:#94a3b8">NAVIGATION</span>
    <span>🏠 Home</span><span>📝 My Notes</span><span>⭐ Starred</span><span>🤖 AI Assistant <b style="padding:1px 6px;border-radius:99px;background:#dcfce7;color:#16a34a;font-size:10px">NEW</b></span>
  </aside>
  <main style="padding:20px 24px;overflow:hidden">
    <span style="font-size:10px;font-weight:600;letter-spacing:.1em;color:#6366f1">DASHBOARD</span>
    <h2 style="margin:2px 0;font-size:22px;font-weight:800">Welcome back, Lin 👋</h2>
    <p style="margin:0 0 14px;color:#64748b">Another creative day! AI has organized all your notes for you.</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">
      <div style="padding:10px 12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="color:#64748b;font-size:11px">Total Notes</span><br><b style="font-size:18px">128</b> <span style="color:#16a34a;font-size:11px">↑ 12%</span></div>
      <div style="padding:10px 12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="color:#64748b;font-size:11px">This Week</span><br><b style="font-size:18px">14</b> <span style="color:#16a34a;font-size:11px">↑ 8%</span></div>
      <div style="padding:10px 12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="color:#64748b;font-size:11px">AI Summaries</span><br><b style="font-size:18px">36</b></div>
      <div style="padding:10px 12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="color:#64748b;font-size:11px">Time Saved</span><br><b style="font-size:18px">5.2h</b></div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px"><b style="margin-right:auto">📚 Recent Notes</b><span style="padding:4px 8px;border:1px solid #e2e8f0;border-radius:8px">🔍 Search</span><span style="padding:4px 8px;border:1px solid #e2e8f0;border-radius:8px">Filter ▾</span><span style="padding:4px 8px;border:1px solid #e2e8f0;border-radius:8px">Sort ▾</span><span style="padding:4px 8px;border-radius:8px;background:#6366f1;color:#fff">+ New</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
      <div style="padding:12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#e0e7ff">📄</span> <b>Weekly Design Sync</b><p style="margin:6px 0;color:#64748b;font-size:12px">Discussed the homepage redesign direction and next-step owners…</p><span style="padding:1px 6px;border-radius:99px;background:#f3e8ff;color:#9333ea;font-size:10px">AI Draft</span> <span style="color:#6366f1;font-size:12px">View →</span></div>
      <div style="padding:12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#dcfce7">📗</span> <b>Book Notes</b><p style="margin:6px 0;color:#64748b;font-size:12px">Notes on the essence of design and why restraint matters…</p><span style="padding:1px 6px;border-radius:99px;background:#dcfce7;color:#16a34a;font-size:10px">Done</span> <span style="color:#6366f1;font-size:12px">View →</span></div>
      <div style="padding:12px;border-radius:12px;background:#fff;box-shadow:0 2px 8px #0f172a14"><span style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#fef3c7">💡</span> <b>Ideas</b><p style="margin:6px 0;color:#64748b;font-size:12px">Random product thoughts and sketches saved on the go…</p><span style="padding:1px 6px;border-radius:99px;background:#fef3c7;color:#d97706;font-size:10px">Draft</span> <span style="color:#6366f1;font-size:12px">View →</span></div>
    </div>
  </main>
</div>
```

Issues:
- **Write less**: `DASHBOARD` eyebrow, greeting, slogan, `NAVIGATION` label, card summaries, `View →`.
- **Paper, ink, lines**: gradient sidebar/buttons, colored icon tiles, emoji icons, `BETA`/`NEW` badges, card shadows, five colors on one screen.
- **App as tool**: half the screen is greeting + stat cards (`5.2h` fabricated); only 3 notes visible.
- **Controls earn their keep**: duplicate `New` buttons; search/filter/sort over 3 notes.

Do:

```html
<div class="dn-app ex-page">
  <nav class="dn-sidebar" aria-label="Sidebar">
    <div class="dn-sidebar-section">
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg><span class="dn-sidebar-label">Search</span><span class="dn-sidebar-count">⌘K</span></a>
      <a class="dn-sidebar-item" href="#" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-document"/></svg><span class="dn-sidebar-label">All Notes</span><span class="dn-sidebar-count">128</span></a>
      <a class="dn-sidebar-item" href="#"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg><span class="dn-sidebar-label">Starred</span><span class="dn-sidebar-count">24</span></a>
    </div>
    <details class="dn-sidebar-group" open>
      <summary class="dn-sidebar-heading">Folders<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></summary>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Work</span><span class="dn-sidebar-count">64</span></a>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Reading</span><span class="dn-sidebar-count">23</span></a>
      <a class="dn-sidebar-item" href="#"><span class="dn-sidebar-label">Personal</span><span class="dn-sidebar-count">41</span></a>
    </details>
  </nav>
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <h2 class="dn-toolbar-title"><span>All Notes</span></h2>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="New note"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <ul class="dn-list">
        <li class="dn-list-row">Homepage redesign: round 2 feedback<span class="dn-list-value">14:03</span></li>
        <li class="dn-list-row">Weekly design sync notes<span class="dn-list-value">Wed</span></li>
        <li class="dn-list-row">Book notes: Designing Design<span class="dn-list-value">Nov 8</span></li>
        <li class="dn-list-row">Three edits for Acme marketing site<span class="dn-list-value">Nov 6</span></li>
        <li class="dn-list-row">Ideas<span class="dn-list-value">Nov 2</span></li>
        <li class="dn-list-row">Weekend trip notes<span class="dn-list-value">Oct 30</span></li>
      </ul>
    </div>
  </div>
</div>
```

Opens straight into the notes. Counts live in sidebar items; one New button (`⌘N`) in the toolbar; Search (`⌘K`) handles 128 notes.

## Example 2: AI Chat

Don't:

```html
<div class="ex-page" style="display:grid;grid-template-rows:auto 1fr auto;background:#fff;color:#0f172a;font:13px/1.6 Inter,system-ui,sans-serif">
  <header style="display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid #e2e8f0"><span style="display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#06b6d4,#8b5cf6);color:#fff">✨</span><b>AI Assistant</b><span style="padding:1px 6px;border-radius:99px;background:#ecfeff;color:#0891b2;font-size:10px">Powered by GPT</span><span style="margin-left:auto;color:#22c55e;font-size:11px">● Online</span></header>
  <main style="display:grid;align-content:start;gap:10px;padding:14px 20px;overflow:hidden">
    <div style="justify-self:end;padding:8px 12px;border-radius:14px 14px 2px 14px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff">Summarize this week's draft report</div>
    <div style="padding:10px 12px;border:1px solid #c7d2fe;border-radius:12px;background:#eef2ff"><b style="color:#4f46e5">🔧 Calling tool: read_file</b><div style="height:6px;margin:6px 0;border-radius:3px;background:linear-gradient(90deg,#6366f1 80%,#e0e7ff 0)"></div><span style="color:#64748b;font-size:11px">AI is carefully analyzing your file, please wait…</span></div>
    <div style="padding:12px;border-radius:12px;background:#f8fafc;box-shadow:0 1px 4px #0f172a14">🎉 <b>Done! Here is your weekly summary!</b><br>📌 <b>Point 1:</b> Homepage redesign entered round 2<br>📌 <b>Point 2:</b> Fixed 3 production issues<br>📌 <b>Point 3:</b> Settings page starts next week<br><span style="color:#64748b">Hope this helps! Feel free to ask anything else 😊</span></div>
    <div style="display:flex;gap:6px;color:#64748b;font-size:11px"><span style="padding:3px 8px;border:1px solid #e2e8f0;border-radius:99px">📋 Copy</span><span style="padding:3px 8px;border:1px solid #e2e8f0;border-radius:99px">👍 Helpful</span><span style="padding:3px 8px;border:1px solid #e2e8f0;border-radius:99px">👎 Not helpful</span><span style="padding:3px 8px;border:1px solid #e2e8f0;border-radius:99px">🔄 Regenerate</span><span style="padding:3px 8px;border:1px solid #e2e8f0;border-radius:99px">📤 Share</span></div>
  </main>
  <footer style="padding:10px 16px;border-top:1px solid #e2e8f0"><div style="display:flex;gap:8px;padding:8px 10px;border:2px solid #a5b4fc;border-radius:14px"><span style="color:#94a3b8;flex:1">✍️ Type your question here, Enter to send, Shift+Enter for newline…</span><span style="padding:2px 10px;border-radius:8px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff">Send 🚀</span></div><p style="margin:6px 0 0;color:#94a3b8;font-size:10px;text-align:center">⚠️ AI-generated content may be inaccurate. Powered by advanced large language models for intelligent support.</p></footer>
</div>
```

Issues:
- **Write less**: `Online`, `Powered by GPT`, filler opener/closer, input instructions, two-sentence disclaimer.
- **Paper, ink, lines**: gradient avatar/bubble, colored tool card, emoji bullets, progress bar.
- **Controls earn their keep**: five persistent pill buttons per reply; `Send 🚀` wastes space.
- **Stay quiet**: 🎉 celebrates routine completion.

Do:

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-toolbar-title" type="button"><span>Weekly Summary</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-down"/></svg></button>
      <div class="dn-toolbar-actions">
        <button class="dn-icon-button" type="button" aria-label="Share"><svg class="dn-icon" aria-hidden="true"><use href="#dn-share"/></svg></button>
      </div>
    </header>
    <div class="dn-app-content">
      <div class="dn-column dn-thread">
        <div class="dn-message-user">Summarize this week's draft report into three bullets</div>
        <details class="dn-activity">
          <summary><svg class="dn-icon" aria-hidden="true"><use href="#dn-tool"/></svg>Read 1 file<svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg></summary>
        </details>
        <div class="dn-message-assistant">
          <ol>
            <li>Homepage redesign entered round 2; feedback centers on nav depth.</li>
            <li>Fixed 3 production issues; payment timeout fix verified in prod.</li>
            <li>Settings page starts next week, beginning with prototypes.</li>
          </ol>
        </div>
      </div>
    </div>
    <div class="dn-column ex-dock">
      <div class="dn-composer">
        <button class="dn-icon-button" type="button" aria-label="Add" aria-haspopup="menu"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
        <textarea rows="1" aria-label="Message"></textarea>
        <button class="dn-send" type="button" aria-label="Send" disabled><svg class="dn-icon" aria-hidden="true"><use href="#dn-send"/></svg></button>
      </div>
    </div>
  </div>
</div>
```

Direct three-bullet answer without pleasantries. Tool execution collapses to one muted expandable row; message actions appear on hover/focus; disclaimer appears once in the Composer meta row ([Composer](components/composer.md)).

## Example 3: Settings Page

Don't:

```html
<div class="ex-page" style="padding:20px 28px;background:#f8fafc;color:#0f172a;font:13px/1.5 Inter,system-ui,sans-serif;overflow:hidden">
  <div style="text-align:center;margin-bottom:16px"><span style="font-size:10px;font-weight:600;letter-spacing:.1em;color:#6366f1">SETTINGS</span><h2 style="margin:2px 0;font-size:22px;font-weight:800">⚙️ Personalize Your Experience</h2><p style="margin:0;color:#64748b">Manage your account, notifications, and preferences to craft your ideal workspace.</p></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
    <div style="padding:14px;border-radius:14px;background:#fff;box-shadow:0 2px 10px #0f172a14"><span style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff">👤</span><b style="display:block;margin:8px 0 2px">Account Info</b><p style="margin:0 0 10px;color:#64748b;font-size:12px">Manage your profile, avatar, and account security settings.</p><div style="padding:8px;border-radius:8px;background:#f1f5f9;text-align:center;color:#6366f1">Open Settings →</div></div>
    <div style="padding:14px;border-radius:14px;background:#fff;box-shadow:0 2px 10px #0f172a14"><span style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff">🔔</span><b style="display:block;margin:8px 0 2px">Notifications</b><p style="margin:0 0 10px;color:#64748b;font-size:12px">Choose which notification types and cadence you prefer.</p><div style="padding:8px;border-radius:8px;background:#f1f5f9;text-align:center;color:#6366f1">Open Settings →</div></div>
    <div style="padding:14px;border-radius:14px;background:#fff;box-shadow:0 2px 10px #0f172a14"><b>☁️ iCloud Sync</b> <span style="float:right;width:34px;height:20px;border-radius:99px;background:#6366f1"></span><p style="margin:4px 0 0;color:#64748b;font-size:12px">Enable this option to seamlessly sync notes across all your devices.</p></div>
    <div style="padding:14px;border-radius:14px;background:#fff;box-shadow:0 2px 10px #0f172a14"><b>🌐 Language</b> <span style="float:right;color:#94a3b8">Coming soon</span><p style="margin:4px 0 0;color:#64748b;font-size:12px">More language support is in development, stay tuned!</p></div>
  </div>
  <div style="margin-top:14px;text-align:center"><span style="padding:8px 28px;border-radius:99px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;font-weight:600">💾 Save All Settings</span></div>
</div>
```

Issues:
- **Write less**: eyebrow, emoji heading, slogan, redundant card descriptions.
- **Paper, ink, lines**: gradient icon tiles, card shadows, nested gray boxes inside cards.
- **App as tool**: centered marketing hero heading and 44px pill button.
- **Controls earn their keep**: unimplemented `Language` row; redundant `Save All Settings` button alongside instant toggles.

Do:

```html
<div class="dn-app ex-page">
  <div class="dn-app-main">
    <header class="dn-toolbar"><h2 class="dn-toolbar-title"><span>Settings</span></h2></header>
    <div class="dn-app-content ex-narrow">
      <section class="dn-list-section">
        <ul class="dn-list">
          <li class="dn-list-row">Account<span class="dn-list-value">Lin</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
          <li class="dn-list-row">Notifications<svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
          <li class="dn-list-row">Appearance<span class="dn-list-value">System</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
        </ul>
      </section>
      <section class="dn-list-section">
        <ul class="dn-list">
          <li class="dn-list-row"><label for="ex-sync">iCloud Sync</label><input class="dn-switch" id="ex-sync" type="checkbox" role="switch" checked></li>
        </ul>
        <p class="dn-list-footer">When off, new notes stay on this device only.</p>
      </section>
    </div>
  </div>
</div>
```

Grouped hairline lists. Only `iCloud Sync` has a consequence, so only it gets a one-line footer. Switches apply immediately.

## Example 4: Marketing Home

Marketing sites are spacious but equally uncluttered.

Don't:

```html
<div class="ex-page" style="display:grid;align-content:start;justify-items:center;gap:12px;padding:28px;background:radial-gradient(circle at 50% 0,#ede9fe,#fff 60%);color:#0f172a;font:14px/1.6 Inter,system-ui,sans-serif;text-align:center;overflow:hidden">
  <span style="padding:3px 12px;border:1px solid #c4b5fd;border-radius:99px;background:#f5f3ff;color:#7c3aed;font-size:11px">✨ New AI Engine · Try Now →</span>
  <h2 style="margin:0;font-size:34px;line-height:1.15;font-weight:800;background:linear-gradient(90deg,#6366f1,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent">Redefining Your<br>Note Experience</h2>
  <p style="max-width:460px;margin:0;color:#64748b">All-in-one smart note platform that seamlessly connects your ideas, knowledge, and team with advanced AI.</p>
  <div style="display:flex;gap:8px"><span style="padding:9px 18px;border-radius:99px;background:#0f172a;color:#fff">Start Free</span><span style="padding:9px 18px;border:1px solid #e2e8f0;border-radius:99px">Learn More</span><span style="padding:9px 18px;color:#6366f1">Watch Demo ▶</span></div>
  <div style="display:flex;gap:28px;margin-top:6px"><span><b style="font-size:20px">10K+</b><br><small style="color:#64748b">Active Users</small></span><span><b style="font-size:20px">99.9%</b><br><small style="color:#64748b">Uptime</small></span><span><b style="font-size:20px">4.9★</b><br><small style="color:#64748b">Rating</small></span></div>
  <span style="font-size:10px;letter-spacing:.12em;color:#94a3b8">TRUSTED BY GLOBAL TEAMS</span>
  <div style="display:flex;gap:24px;color:#cbd5e1;font-weight:700">ACME · Globex · Initech · Umbrella</div>
</div>
```

Issues:
- **Write less**: top pill, `"Redefining"`, `"All-in-one"`, `"seamlessly"`, fabricated stats and logos.
- **Paper, ink, lines**: radial gradient backdrop, gradient text, purple accents.
- **Controls earn their keep**: three buttons with vague destinations (`Start Free`, `Learn More`).
- **Generic template**: centered title + paragraph + buttons that fit any SaaS product.

Do:

```html
<div class="ex-page ex-site" data-density="comfortable">
  <div class="ex-site-copy">
    <h2 class="ex-site-title">Write it down,<br>watch it become a doc.</h2>
    <p class="ex-site-lede">You draft; it builds structure. When you need it, it's already there.</p>
    <div class="dn-row">
      <button class="dn-button is-primary is-lg" type="button">Download for Mac</button>
      <button class="dn-button is-plain is-lg" type="button">Open in browser</button>
    </div>
  </div>
  <img class="ex-site-art shot-light" src="assets/examples/halftone-light.png" alt="">
  <img class="ex-site-art shot-dark" src="assets/examples/halftone-dark.png" alt="">
</div>
```

Left-aligned serif display headline stating what it does, one sentence, one primary button, and full-bleed product artwork—followed by real product screenshots, never fabricated numbers ([Website & Docs](scenes/web-marketing.md)).

## Every State Has a Design

Real pages also design non-happy paths (using Example 1's note list):

| State | Treatment |
| --- | --- |
| Empty | [Empty State](components/empty-state.md): `"No notes yet"`, one line, `"New note"` |
| Loading | [Skeleton](components/skeleton.md) matching final list row height so layout doesn't jump |
| Error | Inline `"Couldn't load notes"` + `"Retry"`; sidebar and toolbar remain usable |
| No access | `"This folder belongs to Design"` + `"Request access"` |
| Offline | Show cached notes with one top global status banner |
| Long title | Single-line truncation; full title on hover |
| 1,000+ items | Smooth scrolling, grouped by date |

Use realistic sample content—varied title lengths, real dates, believable names (never `"John Doe"` or `"Test Note 1, 2, 3"`).

# Writing

## Write Less

Users scan UI — they don't read it. Every extra line of microcopy hides what matters. This guide covers UI copy (headings, labels, helper text, badges, prompts), not AI replies, articles, or user content.

### Cut Before Writing

1. Define two things first: what the user needs to know (heading) and do (primary action).
2. Express everything else structurally: grouping, order, position, icons, and gray hierarchy.
3. Add copy only where structure cannot carry the meaning, then trim it.
4. Cover each line of small text — if the screen still makes sense, delete it.

### When to Write

Add a single sentence beside the control only when users might hesitate or regret an action:

- **Consequences:** "New notes stay on this device only after turning off."
- **Cost / quota:** "Uses 3 credits."
- **Irreversible actions:** "Deleted items cannot be recovered."
- **Visibility:** "Anyone with the link can view."
- **Non-obvious format rules:** "At least 8 characters."

Skip instructions ("Enter below", "Click to save"), captions repeating the heading, greetings, slogans, and feature hype.

### Before & After

| Don't | Do |
| --- | --- |
| Eyebrow "NOTES", heading "Your Notes", subtitle "Manage all your notes here" | Heading "Notes" |
| Helper "Type your question below and press Enter" above input | Input + send button, no helper text |
| Card with icon, title, 2-line blurb, "AI" badge, "Learn more →" | Title + muted metadata "3d ago" "12 items" separated by gap; whole card clickable |
| "Title: Design Sync" / "Time: Wed 14:00" / "Room: 3F" | "Design Sync", then "Wed 14:00" "3F" separated by gap |
| Description under every settings toggle | Descriptions only where actions have consequences |
| Empty state with illustration, title, 2 paragraphs, 3 buttons, help link | Title, one sentence, one button |
| Fake hero stats: "1,000+ users", "99.9% uptime", "24/7 support" | Omit unless backed by real data |

### Caps

| Slot | Limit |
| --- | --- |
| Section | One heading; no eyebrows or subtitles (a top page header may include one framing sentence) |
| List row / card | One title line + one muted metadata line (max 3 gap-separated items, no `·`); max 2 summary lines only if title isn't enough |
| Helper / footer | One sentence |
| Button | Short verb phrase (1–3 words) |
| Badge | Real status only (Draft, Archived, 3 unread); max one per row |
| Empty state | Heading, one sentence, max two buttons |
| Marketing hero | Heading, one sentence, max two buttons (see [Website & Docs](../scenes/web-marketing.md)) |

### Icons Over Words

- Common actions (search, close, more, copy, send, add, settings, sidebar toggle) can be icon-only with accessible labels and [tooltips](../components/tooltip.md) showing name and shortcut.
- Use text (or icon + text) whenever an icon forces users to guess.
- Use icons for file types, object kinds, and statuses instead of "Type:" labels.
- Never put icons on every heading, card, or menu item; selective icons create distinction.
- Never hide critical info (errors, limits, pricing) inside tooltips.

## Style & Tone

- Address the user as "you". Keep tone plain and direct — no exclamation marks, no emoji.
- Lead with the object or action ("Delete 3 files", not "Selected 3 files will be deleted"; "Last 7 days usage", not "Overview").
- Use concise names or single sentences — never two-part `Title: Subtitle` headings or em-dashes in titles, buttons, or tags.
- Use one term per concept (don't mix "Note", "Doc", and "Item" for the same object).
- Ban fluff: "AI-powered", "all-in-one", "seamless", "empower", "ultimate", "next-gen".
- Start buttons with specific verbs ("Save", "New note", "Delete 3 files"), never "OK", "Learn more", or "Get started". Use past tense for completion ("Saved", "Copied").
- Append `…` to actions opening another step ("Rename…", "Export as…") and in-progress states ("Saving…"); omit on immediate actions.
- Errors state what happened and how to recover ("Connection lost. Retrying automatically when back online.") — no apologies or vagueness (see [Feedback & Notifications](feedback.md)).
- Use Arabic numerals ("3 files", not "three files").
- Omit periods on headings, buttons, and tags; punctuate full sentences.
- Empty states pair current state + next step ("No notes yet" / "Write your first note to sync across your devices.").
- Use realistic sample data — never "Jane Doe", "Test 123", "Lorem ipsum", or invented metrics. Mark unbuilt previews as "Sample".
- Keep product names exact. Use the lowercase serif `deernova.` wordmark (period included) only in Deernova's own site chrome; replace placeholders like Acme when branding another product (see [Brand Integration](brand.md)).

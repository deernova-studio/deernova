---
name: deernova-page
description: Page layouts for Deernova apps and websites: section inventory, order, required vs optional blocks, narrow-screen collapse, and states across AI systems, operations, docs, community, marketing, and common flows. Arranges existing product features only; tokens, sizing, and components defer to deernova-style.
---

# Deernova Page

What goes on each page, in what order, and what stays out.

## Read First

1. **Layout only, never change the product.** Arrange existing features only; default routes, nav order, APIs, business rules, and adding/removing actions are out of scope (list open questions under "Needs Confirmation"; see [deernova-style](../deernova-style/SKILL.md)).
2. **"Required" applies only when the feature exists.** Omit missing features rather than inventing endpoints or stats; preserve existing product controls even if omitted in templates.
3. **Separate rules from examples.** Tables, bolded rules, and Don'ts are rules; Web/Mac/iPhone snippets show one valid layout—adapt to real data and replace placeholders ("Acme", "Mountain Studio", `example.com`) and Deernova brand assets via [Brand Integration](../deernova-style/references/foundations/brand.md).

## Division with deernova-style

- `deernova-style` owns appearance (tokens, type, sizing, components); `deernova-page` owns page structure and section order.
- Set scene and density from `deernova-style` first. Never declare CSS variables here; page CSS defines skeletons only (columns, widths, section gaps) via `deernova-style` tokens.
- Marketing pages ([Home](references/pages/home.md), [Docs](references/pages/docs.md), [Blog](references/pages/blog.md)) share `home.md`'s header/footer and `--font-display` headings.
- Reference icons, loaders, and logos by ID from [deernova-material](../deernova-material/SKILL.md). On conflict, `deernova-style` wins.

## Shared Classes

Copy the source page's CSS when reusing any shared class below:

| Class | Defined in | Purpose |
| --- | --- | --- |
| `dn-rows*` | [List](references/pages/list.md) | Single-column row (title, up to 2 detail lines, trailing meta) |
| `dn-props` | [Detail](references/pages/detail.md) | Key-value property list |
| `dn-editor*`, `dn-doc`, `dn-save-state` | [Document Editor](references/pages/editor.md) | Document column, prose rhythm, save state |
| `dn-entry*`, `dn-feed-compose` | [Feed](references/pages/feed.md) | Feed post item and compose box |
| `dn-site*`, `dn-hero*` | [Home](references/pages/home.md) | Marketing header, wordmark, hero |
| `dn-tile*` | [Cards](references/pages/cards.md) | Thumbnail card grid |
| `dn-kpi*` | [Dashboard](references/pages/dashboard.md) | Key metric blocks |
| `dn-article*` | [Blog](references/pages/blog.md) | Long-form article heading and prose |
| `dn-settings-nav` | [Settings](references/pages/settings.md) | Left category navigation |
| `dn-agent-state` | [AI Task](references/pages/task.md) | Agent execution status icon/loader |
| `dn-ws-path` | [Workspace & Tree](references/pages/workspace.md) | Toolbar breadcrumb path |

## Pages

Each doc covers shared sections, Web, Mac App, and iPhone App (browser-only pages omit native sections). App shells follow [Web App](../deernova-style/references/scenes/web.md); iPad uses Mac layout with touch sizing.

### AI Systems
| Page | When to use |
| --- | --- |
| [AI Chat](references/pages/chat.md) | Back-and-forth AI chat: home, active thread, artifact preview |
| [AI Task](references/pages/task.md) | Autonomous multi-minute work: task list, log, approvals, diffs |
| [Agents](references/pages/agents.md) | Multi-agent directory: status, launch, create, duplicate |
| [Agent Settings](references/pages/agent-settings.md) | Configure instructions, model, knowledge, tools, permissions, schedules, trial |
| [Usage](references/pages/usage.md) | Tokens, chats, tasks, cost, quota bar, daily heatmap, per-agent spend |
| [Knowledge](references/pages/knowledge.md) | Files, folders, and synced sources: sync status, usage, retrieval test |
| [Connections](references/pages/connections.md) | External services, accounts, per-action permission caps, re-auth |

### Workspace & Operations
| Page | When to use |
| --- | --- |
| [List](references/pages/list.md) | Browse and triage notes, mail, tasks, or orders |
| [Detail](references/pages/detail.md) | Full-page view and editing of one record |
| [Form & Wizard](references/pages/wizard.md) | Multi-step creation or intake with draft save and review |
| [Board](references/pages/board.md) | Stage columns with drag-and-drop cards |
| [Calendar](references/pages/calendar.md) | Schedule overview and placing items into open slots |
| [Dashboard](references/pages/dashboard.md) | Key operational, usage, or progress metrics |
| [Settings](references/pages/settings.md) | Account, notification, and appearance preferences |
| [Members & Roles](references/pages/members.md) | Team roster, invites, role changes, removals |
| [Billing & Plans](references/pages/billing.md) | Next charge, payment method, invoices, plan changes |

### Visual & Display
| Page | When to use |
| --- | --- |
| [Cards](references/pages/cards.md) | Thumbnail-first browsing: docs, designs, templates |
| [Gallery & Viewer](references/pages/gallery.md) | Image grid and full-screen viewer |
| [Public Share](references/pages/share.md) | Read-only view opened from a share link |

### Docs & Knowledge
| Page | When to use |
| --- | --- |
| [Workspace & Tree](references/pages/workspace.md) | Document app shell: nested tree, favorites, home |
| [Document Editor](references/pages/editor.md) | Writing a note or document |
| [Blocks](references/pages/blocks.md) | Block insertion, reordering, and block types |
| [Database](references/pages/database.md) | Structured table with table, board, and calendar views |
| [Collaboration & Comments](references/pages/collab.md) | Co-editing presence, cursors, inline comment threads |
| [Version History](references/pages/history.md) | Change log, diff highlights, restore version |
| [Sharing & Permissions](references/pages/sharing.md) | Access panel, invites, inherited permissions, public links |
| [Templates](references/pages/templates.md) | Preview and start from team or built-in templates |

### Community & Social
| Page | When to use |
| --- | --- |
| [Feed](references/pages/feed.md) | Stream of short posts with media and replies |
| [Video Feed](references/pages/video-feed.md) | Full-bleed vertical video stream with overlay comments |
| [Profile](references/pages/profile.md) | Author bio, posts, follow, or edit profile |
| [Notifications](references/pages/notifications.md) | Replies, mentions, reposts, likes, follows |
| [Post Detail](references/pages/post.md) | Parent context, focal post, and reply thread |
| [Messages](references/pages/messages.md) | Direct messaging: threads, bubbles, read receipts, requests |

### Website & Docs
| Page | When to use |
| --- | --- |
| [Home](references/pages/home.md) | Product marketing landing page |
| [Docs](references/pages/docs.md) | Product docs, help center, developer guides |
| [Blog](references/pages/blog.md) | Article index and single post |
| [Changelog](references/pages/changelog.md) | Release notes by version |
| [Pricing](references/pages/pricing.md) | Plans, pricing, and comparison |

### Common
| Page | When to use |
| --- | --- |
| [Sign In & Onboarding](references/pages/sign-in.md) | Sign in, sign up, recovery, first-run workspace |
| [Search Results](references/pages/search.md) | Global search results |
| [Error Pages](references/pages/error.md) | 404, unauthorized, crash, offline, maintenance, outdated |

## Choosing Similar Pages

Pick the primary job; never blend two page patterns.

| Between | Ask | Choose |
| --- | --- | --- |
| [AI Task](references/pages/task.md) vs [Agents](references/pages/agents.md) | Inspecting a run or opening/configuring the agent? | Run → AI Task ([Long-Running Agents](references/pages/task.md#long-running-agents) for scheduled goals); directory → Agents |
| [AI Chat](references/pages/chat.md) vs AI Task | Conversing back and forth, or delegating work? | Converse → AI Chat; delegate → AI Task |
| [Agent Settings](references/pages/agent-settings.md) vs [Settings](references/pages/settings.md) | Configuring one agent or user account? | Agent → Agent Settings; account → Settings |
| [List](references/pages/list.md), [Cards](references/pages/cards.md), or [Board](references/pages/board.md) | Identified by title, thumbnail, or stage? | Title → List; thumbnail → Cards; stages → Board |
| List vs [Detail](references/pages/detail.md) | Rapid triage or deep editing of one record? | Triage → List; deep edit → Detail |
| [Dashboard](references/pages/dashboard.md) vs [Usage](references/pages/usage.md) | Business metrics or AI quota/cost? | Business → Dashboard; AI quota/cost → Usage |

## Workflow

**Section tables are references, not checklists.** Preserve every existing product capability (creation modals, filters, bulk actions) when redesigning.

1. Lock scene and density from `deernova-style`.
2. Read the closest page doc (shared sections first, then target platform) and assemble sections in order.
3. Verify against the page's Don'ts and `deernova-style`'s review checklist.
4. Report page chosen, intentional deviations, and product behaviors needing confirmation; isolate one-off user overrides to that element only.

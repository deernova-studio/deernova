---
name: deernova-style
description: Deernova UI design language: monochrome base with vermilion only for active AI work and indigo for links/citations; opaque paper for content, system Liquid Glass for native controls, opaque planes with 1px lines for Web apps; sans-serif UI, serif for display titles and prose; density-adapted for Web, macOS, iOS, iPadOS, and docs. Use when building or reviewing UI—colors, typography, spacing, radii, strokes, shadows, buttons, inputs, forms, tables, avatars, menus, command palettes, sidebars, toolbars, lists, cards, sheets, tooltips, loaders, empty states, toasts, notifications, AI chat, composers, mentions, tool calls, approvals, questions, artifacts, task lists, or brand integration in CSS, Tailwind, or SwiftUI. Visual appearance only; use deernova-page for layout structure.
---

# Deernova Design Language

Paper-like monochrome UI for focused, calm apps.

Web apps and macOS content areas (`desktop`) follow Claude Desktop's proportions: 288 sidebar, 44 toolbar, centered thread, bottom composer, optional side panel, 15/24 body. Colors, glass rules, and serif accents are Deernova's own.

This skill provides specification and tokens—not a component library. No package install required; implement with your existing stack.

## Scope

This skill governs visual appearance; [deernova-page](../deernova-page/SKILL.md) governs page section layout. Product behavior is out of scope:

- Default landing page, nav/menu items and order, routes, and URLs.
- APIs and data fields required for columns, metrics, or statuses.
- Business rules: permissions, state transitions, notification triggers.
- Action entry points: adding/removing buttons, menu items, shortcuts, or swapping interaction models (e.g., modal vs. inline input).

When these arise, keep current behavior and list them under **Needs Confirmation** in your report. Where spec conflicts with existing product behavior, follow the product.

**One-off exceptions.** When a user requests an explicit exception ("blur the login page", "always show table row actions"):

1. Confirm scope (page, element, state). Default to the single mentioned instance—never alter shared component styles or unrelated pages.
2. Scope the override to a local class or modifier (e.g., `.dn-auth.is-brand`); leave `tokens.css` and shared rules untouched.
3. Report under **Deviations from Spec** (what changed, spec default, why).
4. Verify sibling pages sharing the component via the [Review Checklist](references/review.md).

## Hard Rules

Non-negotiable rules—violating any breaks the system:

1. **One primary button per screen** (`accent` fill); others are secondary, plain, or icon buttons. Label actions with specific verbs—never "OK" or "Confirm".
2. **Monochrome + 3 semantic colors only**: vermilion `brand` only for active AI work; indigo `link` only for links/citations; status colors only for outcomes with icon or text. No gradients, colored icon tiles, or emoji icons. App backgrounds are solid (`canvas`, `surface`)—no grids, dots, noise, or paper textures (reserved for login art and website heroes).
3. **Standard loaders only**: use `dn-loader` from deernova-material for spinners/thinking/search, and [Skeleton](references/components/skeleton.md) for content loading. Never hand-draw spinners or `@keyframes` rotations.
4. **Linear icons from deernova-material only**: no custom inline `<svg>` icon paths or mixed icon libraries.
5. **Single table header**: never repeat column headers per group/page; row height is `table-row-height` (40 desktop), or 56 only with a second subtitle line ([Table](references/components/table.md)).
6. **Token-driven control heights**: desktop buttons 32, inputs 32, list rows 36, with `0` vertical padding. Grow hit targets via transparent hit areas—never inflate visible controls.
7. **Fixed [Avatar & Mark](references/components/avatar.md) sizes**: choose by adjacent line count; never invent 40px or 48px boxes.
8. **Button spacing**: solid buttons sit at least `gap-stack` (8 desktop) from adjacent buttons; icon-to-label gap inside buttons is `gap-inline` (6).
9. **No focus styling**: no focus rings, background changes, or browser outlines on focus.
10. **No card shadows or nested cards**: use one separator per block (hairline, whitespace, or fill—pick one).
11. **No glass/blur in Web apps**: chrome uses opaque planes + 1px lines. Glass is only for SwiftUI system controls and the marketing header.
12. **Sans-serif for UI and AI replies**: serif only for page/empty-state titles and long-form prose; bold (`600`) only for true headings.
13. **No eyebrows, subtitles under block titles, or `·` metadata chains**: never write "Type here…" instructions or turn an app home into a marketing page.
14. **Quiet feedback**: skip "Success" toasts when results are visible; undoable actions execute immediately with an "Undo" toast. Overlays animate both open and close.
15. **Separate densities**: never put marketing sizes in apps or desktop sizes on touch screens.
16. **Fixed slots for external brands**: place logos, brand colors, and mascots strictly per [Brand Integration](references/foundations/brand.md); never redefine vermilion `brand` or copy Deernova's elk/halftone art.

## Principles

1. **Write less.** Communicate through titles, layout, and icons—not helper copy. One title per block, no eyebrow labels, no subtitles under section headings (only a single-line lede under the top page title stating what the page decides). Omit instructions; keep warnings to one sentence next to risky controls (cost, consequences, irreversibility, visibility). Skip filler slogans ("AI-powered", "seamless"); drop redundant labels ("Email:") and keep remaining labels dimmer than values. One title line + max 3 spaced metadata items per row (no `·`); empty states get title, one line, max two buttons. Check: cover small text line-by-line—delete anything whose removal loses no meaning. See [Writing](references/foundations/writing.md).
2. **Paper, ink, hairlines, two spot colors.** Everything on screen is content, a control, or a 1px divider. Cut decorative icon tiles, glows, illustrations, emoji, and background textures. Build hierarchy with size, gray steps, and position. Limit each block to one separator type; never nest cards. Check: point to any element—if removing it loses no information, delete it.
3. **Apps are tools, not landing pages.** Open directly into work (lists, editors, composer)—never hero sections, stat cards, feature promos, or centered landing columns. Check: a 3-second glance should show the user's own work first.
4. **Every control earns its keep.** One primary action per screen; no duplicate triggers; match controls to actual data volume (no search/filter/pagination for 5 items; no select dropdown for 2 options; no tabs for 1 page). Never ship dead controls; prefer native controls. Check: click every control—each does distinct, real work.
5. **Stay quiet.** Let results speak: no confirmation before undoable actions (offer "Undo" afterward), no celebratory animations, no focus-stealing popups during input/reading. See [Feedback & Notifications](references/foundations/feedback.md).
6. **Design every state.** Cover empty, loading, error, unauthorized, offline, truncated long titles, and 1,000+ rows—each with a clear next step and realistic sample data (varied lengths, real dates/names).
7. **Compare against [Full-Page Examples](references/examples.md).** Four Don't/Do pages (notes home, AI chat, settings, marketing home) show these principles in practice.

## Core Rules

1. **Paper for content, system glass for native chrome.** Place text, lists, cards, code, messages, and composers on opaque paper (`canvas` → `surface` → `surface-raised`; `surface-sunken` for code/expanded details). Use native Liquid Glass for SwiftUI navigation/bars; use opaque planes + 1px lines in Web apps (light glass only on marketing headers). Never place paragraphs on glass or stack glass on glass.
2. **Monochrome base, purposeful color.** `accent` tracks `ink` (black-on-white in light, white-on-black in dark; label with `on-accent`, never hardcoded white). Vermilion `brand` marks active AI execution only; indigo `link` marks links and inline citations (artifacts, files, `@` mentions). Status colors (`success`, `warning`, `danger`, `info`) require an accompanying icon or label and never fill buttons or large surfaces. See [Color](references/foundations/color.md).
3. **Hairlines for grouping, shadows for elevation.** Separate sections with 1px `line` (`stroke-line`). Reserve `shadow-float` for menus, dialogs, floating panels, and Composer.
4. **Sans-serif UI, serif accents.** Use system sans (SF Pro / PingFang SC) for UI, AI replies, user messages, and toolbars; monospace (SF Mono) for code and tabular numbers. Use serif (New York; Source Han Serif via `--font-display` on marketing/docs) only for `display`, `title`, and `prose`.
5. **Clean states, zero focus rings.** Hover uses `fill-hover`; pressed/selected uses `fill-selected` (selected items don't darken on hover). Inputs and custom dropdowns (`listbox` below trigger, never native `<select>`) use sunken fill + 1px `line`. Keyboard highlight in menus matches `fill-hover`. Scope hover to `@media (hover: hover)` with no layout shift. See [States](references/foundations/states.md).
6. **Hierarchy via size and gray.** Reserve `600` weight for true headings (`display`, `title`, `headline`). Group headings, chat titles, descriptions, and timestamps stay regular weight using `ink-secondary` / `ink-tertiary`.
7. **Token heights, separate hit targets.** Size visible controls with `button-height-*`, `field-height`, and `row-height` (never inherited line-height); expand hit areas transparently to `hit-min`.
8. **Grouped spacing.** Use multiples of 4px: `gap-stack` inside groups, `gap-group` (≥2×) between groups, `space-4` between content blocks. Group with hairlines and tight gaps, not giant boxes.
9. **Native controls on Apple, shared specs on Web.** Use SwiftUI system controls and sizing for navigation/toolbars/menus/forms/sheets, styling only colors and fonts; apply tokens to custom content views. On Web, follow component specs and [Web App](references/scenes/web.md).
10. **Content-driven alignment.** Vertically center single-line controls; center-align icons to text, baseline-align mixed text sizes. In two-line rows, align plain icons to line 1 and `button-height-md` avatars/marks to the full row; in 3+ line blocks, align both to line 1. Center empty states slightly above middle; center content columns in available space (accounting for inner nav rails). See [Layout & Alignment](references/foundations/layout.md).

## Surfaces

Pick your target surface first—all dimensional tokens scale by surface density.

<!-- tokens:scenes -->
| Surface | Density | Input | How to enable | Reference |
| --- | --- | --- | --- | --- |
| Web App | Desktop (`desktop`) | Pointer | Default in tokens.css | [scenes/web.md](references/scenes/web.md) |
| Web Touch | Touch (`touch`) | Touch | Automatic via `@media (pointer: coarse)` | [scenes/web.md](references/scenes/web.md) |
| macOS | Desktop (`desktop`) | Pointer | Native system sizing for controls; `#if os(macOS)` in `DeernovaTokens.swift` for content views | [scenes/macos.md](references/scenes/macos.md) |
| iOS | Touch (`touch`) | Touch | `#else` branch in `DeernovaTokens.swift` | [scenes/ios.md](references/scenes/ios.md) |
| iPadOS | Touch (`touch`) | Touch & pointer | Same as iOS; see scene guide for split-view layout | [scenes/ipados.md](references/scenes/ipados.md) |
| Website & Docs | Comfortable (`comfortable`) | Pointer | Set `data-density="comfortable"` on root | [scenes/web-marketing.md](references/scenes/web-marketing.md) |
<!-- /tokens -->

Never apply Website & Docs dimensions to apps, dashboards, or editors. See [SwiftUI Shared](references/scenes/swiftui.md) for cross-platform SwiftUI rules.

## What to Read

| Task | Read first |
| --- | --- |
| Any UI work | Hard Rules, Principles ([Full-Page Examples](references/examples.md)), Core Rules, plus `references/scenes/` |
| Redesigning or fixing an ugly page | Start with [deernova-page](../deernova-page/SKILL.md) to verify sections and widths, then apply tokens/components |
| Final polish & sign-off | [Craft](references/foundations/craft.md) and run `scripts/check-ui.mjs` (plus 3-width visual check; see Workflow #5) |
| Multi-component rhythm & gaps | [Composition & Spacing](references/foundations/composition.md) |
| Specific component | [Lookup by Code Name](#lookup-by-code-name) below |
| Specific visual token/style | [Lookup by Style Issue](#lookup-by-style-issue) below |
| Icons, loaders, logos | Sizing/color/placement: [Iconography](references/foundations/iconography.md), [Skeleton](references/components/skeleton.md); catalog/IDs: [deernova-material](../deernova-material/SKILL.md) |
| Third-party logo, brand color, mascot | [Brand Integration](references/foundations/brand.md) |
| Alerts, errors, undo, notifications | [Feedback & Notifications](references/foundations/feedback.md) |
| AI chat, composer, tools, approvals | [AI Interaction](references/foundations/ai.md), then linked components |
| Exact token values | [Design Tokens](references/tokens.md); source data in `assets/tokens.json` |
| Token integration files | `assets/tokens.css`, `assets/tailwind.css`, `assets/DeernovaTokens.swift` |
| Auditing an existing UI | [Review Checklist](references/review.md) |
| Native Liquid Glass reference | `assets/screens/` (light and dark captures) |

### Lookup by Code Name

Match your component, file, or class name (or pick the closest role):

| Code names | Read |
| --- | --- |
| Toolbar, Header, TopBar, AppBar, TitleBar, Panel, Inspector, SplitView | [Toolbar & Inspector](references/components/toolbar.md) |
| Sidebar, SideNav, Nav, Navigation, NavRail | [Sidebar](references/components/sidebar.md) |
| GlassButton, FloatingToolbar, TabBar, FAB | [Glass Controls](references/components/glass-controls.md) |
| Button, IconButton, ButtonGroup, CTA | [Button](references/components/button.md) |
| Input, TextField, TextArea, SearchField, SearchBar | [Text Field](references/components/text-field.md) |
| Checkbox, Radio, RadioGroup, Switch, Toggle, Slider | [Choice Controls](references/components/choice.md) |
| SegmentedControl, ToggleGroup, ViewSwitcher, Tabs | [Segmented Control](references/components/segmented.md) |
| Menu, DropdownMenu, ContextMenu, Select, Combobox, Picker | [Menu & Select](references/components/menu.md) |
| Form, Field, FormItem, Label, Validation, Settings Form | [Form](references/components/form.md) |
| Card, Tile, GridItem | [Card](references/components/card.md) |
| List, ListItem, ListRow, Cell, Settings Group | [List](references/components/list.md) |
| Table, DataTable, DataGrid | [Table](references/components/table.md) |
| Tag, Chip, Pill, StatusLabel, Badge (status text) | [Tag](references/components/tag.md) |
| Avatar, AvatarGroup, UserAvatar, ProfilePicture, Mark, WorkspaceIcon, AgentIcon | [Avatar & Mark](references/components/avatar.md) |
| CodeBlock, Pre, SyntaxHighlighter | [Code Block](references/components/code-block.md) |
| EmptyState, ErrorPage, NotFound, ErrorBoundary, Offline | [Empty State & Errors](references/components/empty-state.md) |
| Modal, Dialog, AlertDialog, Confirm, Sheet, Drawer, Popover | [Sheet, Dialog & Popover](references/components/sheet.md) |
| CommandPalette, Command, QuickOpen, Spotlight, ⌘K | [Command Palette](references/components/command.md) |
| Tooltip, HoverCard, Hint | [Tooltip & Hover Card](references/components/tooltip.md) |
| Toast, Snackbar, Sonner, Banner, Alert, Callout, InlineMessage | [Banner & Toast](references/components/banner.md) |
| Notification, NotificationCenter, Inbox, Bell, Badge (count) | [Notification](references/components/notification.md) |
| Skeleton, Spinner, Loader, Loading, Progress, Shimmer | [Loading & Skeleton](references/components/skeleton.md) |
| Suggestions, StarterPrompts, FollowUps, NewChat | [Suggestions & New Chat](references/components/suggestion.md) |
| Composer, ChatInput, PromptInput, MessageInput, Attachment | [Composer](references/components/composer.md) |
| Mention, SlashCommand, Autocomplete, `@`, `/` | [Mentions & Commands](references/components/mention.md) |
| Message, ChatMessage, Bubble, Thread, Transcript, Citation | [Message](references/components/message.md) |
| ToolCall, ToolUse, Reasoning, Thinking, Step, Activity | [Thinking & Tool Calls](references/components/step-row.md) |
| Approval, PermissionPrompt, DiffReview, PlanReview | [Approval & Confirmation](references/components/approval.md) |
| Question, AskUser, OptionCard, Choices | [Question Card](references/components/question.md) |
| TodoList, TaskList, Plan, Checklist | [Task List](references/components/task-list.md) |
| Artifact, Preview, Canvas, WebView, ImageOutput | [Artifact & Preview](references/components/artifact.md) |

Every component doc follows the same layout: purpose & required props, control selection (if applicable), `## Sizes` (generated table), behavior/states, then `## Web`, `## SwiftUI`, and `## Don'ts`. Read [AI Interaction](references/foundations/ai.md) before any AI component.

### Lookup by Style Issue

| Keywords | Read |
| --- | --- |
| color, theme, dark mode, background, contrast | [Color](references/foundations/color.md) |
| hover, active, pressed, selected, focus, disabled | [States](references/foundations/states.md) |
| font, font-size, line-height, font-weight | [Typography](references/foundations/typography.md) |
| padding, margin, gap, spacing | [Spacing](references/foundations/spacing.md) & [Composition & Spacing](references/foundations/composition.md) |
| layout, align, center, max-width, scroll | [Layout & Alignment](references/foundations/layout.md) |
| border-radius, corner | [Radius](references/foundations/radius.md) |
| border, divider, hairline | [Stroke](references/foundations/stroke.md) |
| shadow, z-index, elevation | [Elevation & Shadow](references/foundations/elevation.md) |
| blur, backdrop-filter, Liquid Glass | [Glass](references/foundations/glass.md) |
| animation, transition, easing, duration | [Motion](references/foundations/motion.md) |
| toast vs. banner vs. dialog | [Feedback & Notifications](references/foundations/feedback.md) |
| AI conversation flow | [AI Interaction](references/foundations/ai.md) |
| icon, SF Symbol, logo | [Iconography](references/foundations/iconography.md) & [deernova-material](../deernova-material/SKILL.md) |
| button copy, titles, errors | [Writing](references/foundations/writing.md) |
| external logo, brand color, mascot, brand font | [Brand Integration](references/foundations/brand.md) |
| aria, keyboard, screen reader, reduce-motion | [Accessibility](references/foundations/accessibility.md) |

## Workflow

1. **Inspect the project.** Identify target surface, min OS version, existing components, and styling system (CSS vars, Tailwind, Asset Catalog).
2. **Verify page structure first.** For page redesigns or new pages, match sections and column widths against [deernova-page](../deernova-page/SKILL.md) before tuning tokens—keep all existing product features intact.
3. **Wire tokens.** Import the matching token file and use semantic names (`ink`, `surface`, `button-height-md`); eliminate raw hex colors and magic numbers.
4. **Implement components.** Follow component specs for all states: default, hover/pressed, selected, disabled, loading, empty, error.
5. **Verify.** Check Principles, both light/dark themes, measured heights against [Quick Reference](#quick-reference), keyboard nav, hit targets, long text/200% zoom, Reduce Motion/Transparency, and [Review Checklist](references/review.md). Passing `scripts/check-ui.mjs` is necessary but not sufficient—also inspect screenshots at ~390, ~1280, and ~2000px against `deernova-page`.
6. **Report.** Summarize changes, unverified items, any [One-off exceptions](#scope), and **Needs Confirmation** product behaviors. Never raise min OS versions, add UI libraries, or touch unrelated pages.

## Quick Reference

Use when measuring rendered output; reference token names in code, not raw numbers.

<!-- tokens:summary -->
| | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs |
| --- | --- | --- | --- |
| Body | 15 / 24 | 17 / 23 | 15 / 24 |
| Long-form prose (serif) | 16 / 26 | 17 / 26 | 17 / 28 |
| Default button (visible height) | 32, radius 6 | 36, pill | 36, pill |
| Small / large button | 28 / 36 | 30 / 46 | 32 / 44 |
| Min hit target | 24 | 44 | 24 |
| Input field | 32 | 44 | 40 |
| List row | 36 | 44 | 40 |
| Card: radius / padding | 12 / 12 × 16 | 12 / 14 × 16 | 12 / 24 × 24 |
| Page margin | 32 | 16 | 32 |
| Sidebar width | 288 | 320 | 260 |
<!-- /tokens -->

All values derive from `assets/tokens.json` into `assets/tokens.css` (`var(--button-height-md)`) and `Deernova.buttonHeightMd`.

## Version & Updates

Installed via `npx @deernova/style` with version/hash tracked in `manifest.json`. Update with `npx @deernova/style@latest update`. Do not edit installed files directly; source lives at `skills/deernova-style/`.

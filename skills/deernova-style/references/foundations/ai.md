# AI Interaction

## Turn Order

AI output grows top-to-bottom after a user message (skip unused blocks):

| Order | Block | Default | Component |
| --- | --- | --- | --- |
| 1 | Thinking | Gray single line ("Thought for 12s"), collapsed | [Step Rows](../components/step-row.md) |
| 2 | Tool calls | Gray summary ("Ran 2 commands, read 3 files"), collapsed | Same |
| 3 | Task list | Bordered card updating in place | [Task List](../components/task-list.md) |
| 4 | Approval / question | Approval ("do it?") or question ("choose how") card | [Approval](../components/approval.md), [AI Questions](../components/question.md) |
| 5 | Response body | Streamed directly on canvas | [Messages](../components/message.md) |
| 6 | Citations | Inline numbered badges + source row | Same |
| 7 | Actions | Copy, regenerate, feedback, branch switcher | Same |

Thinking, tool calls, and approvals may interleave chronologically; one response body appears at the end.

Outputs go in [Artifacts & Previews](../components/artifact.md); loading in [Loading States](../components/skeleton.md); input uses [Suggestions & New Chat](../components/suggestion.md), [Composer](../components/composer.md), and `@`/`/`/`#` [Mentions & Commands](../components/mention.md).

## Principles

- **Process is gray, output is black.** Thinking, tool calls, and status lines use `ink-secondary` (collapsed); responses and approval cards use `ink`.
- **Show active state.** While running, show a status line + elapsed time at the bottom; Composer swaps send for stop.
- **Interrupt anytime.** Keep Stop fixed; stopped replies remain labeled "Stopped". Mid-run inputs queue above Composer.
- **Ask before acting.** File edits, spending, external sends, or irreversible steps show an approval card with exact impact and verb buttons (max one pending). Pause to ask only when only the user can decide; recommended option first.
- **Traceable.** Every step, read file, and citation expands; rejected or failed steps stay inline with reasons.
- **Vermilion means working.** Active loaders and status lines use `brand`, reverting to status color or ink when paused, done, or failed.
- **No hype.** No "✨", "magic", or gradients; responses share the UI sans-serif and ink.

## States

| State | Status Line | Step Icon | Sidebar Thread |
| --- | --- | --- | --- |
| Thinking | `thinking` + "Thinking" / `deep-thinking` + "Deep thinking" | — | `spinner` |
| Tool call | `searching` ("Searching…"), `reading` ("Reading 3 files"), `writing` ("Writing app.tsx"), `working` ("Running command") | `spinner` (`ink`) | `spinner` |
| Waiting approval | `waiting` + "Waiting for approval" (static) | `ink` pause | Solid dot (`ink`) |
| Waiting answer | `waiting` + "Waiting for your answer" (static) | `ink` pause | Solid dot (`ink`) |
| Generating | Hidden; body streams | — | `spinner` |
| Done | Disappears | `success` check | None |
| Stopped | "Stopped" at reply end | `ink-tertiary` square | None |
| Rejected | Collapses to "Rejected writing 3 files" | `ink-tertiary` slash-circle | None |
| Failed | Inline reason + "Retry" | `danger` cross | `danger` dot |

- Status colors appear only on done/failed icons paired with text; waiting uses `ink` (never yellow).
- Curve loaders (except `spinner`) appear only on the bottom status line (max one per screen); use `spinner` elsewhere.
- Background waiting/failures trigger sidebar dots and system notifications ([Notifications](../components/notification.md)).

## Copy

- User is "you", AI is "I" (never "Assistant" or product name). Completed steps use past tense + count ("Read 3 files").
- Approval titles name the action ("Run command", "Write 3 files", "Visit github.com"), not "Permission required".
- Errors give cause + next step ("Network disconnected. Output saved." + "Retry"), never "Something went wrong".
- Show the disclaimer ("AI can make mistakes. Check important info.") once on the left of the Composer info row ([Composer](../components/composer.md)).

## Accessibility

- Set `aria-busy="true"` while streaming (announce once complete); status line uses `role="status"`.
- Approval cards use `aria-live="assertive"` on title without stealing focus; Tab reaches buttons directly.
- Wrap collapsible process blocks in `<details>`.

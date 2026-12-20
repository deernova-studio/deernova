# Feedback & Notifications

**Closest to source, least interruption**—inline over overlay, auto-dismiss over manual close, undo over confirm.

## Choose the Pattern

First match top-to-bottom:

| Situation | Pattern | Example | See |
| --- | --- | --- | --- |
| Succeeded & visible | None | Check task, toggle, rename | — |
| Succeeded & off-screen | Toast (2s) | "Copied", "Saved to Photos" | [Banners & Toasts](../components/banner.md) |
| Reversible delete/archive/move | Execute + Undo toast (6s) | "Deleted 3 notes [Undo]" | Same |
| Irreversible destructive | Confirm: sheet / AI approval | Permanent delete, empty trash | [Sheet](../components/sheet.md), [Approval](../components/approval.md) |
| Invalid field | Inline error below field | "Invalid email format" | [Form](../components/form.md) |
| Section load/save failed | Inline reason + "Retry" | "Couldn't load comments" | [Loading States](../components/skeleton.md) |
| Background failure (no slot) | Persistent error toast | "Move failed: no permission" | [Banners & Toasts](../components/banner.md) |
| Page-wide status | Banner | Read-only, quota low, update ready | Same |
| App-wide connection | Global status bar | "Offline", "Reconnecting…" | [Global Status](#global-status) |
| User away on finish/fail/prompt | Notification (badge / OS) | Task done, waiting approval, @mention | [Notifications](../components/notification.md) |
| Page unreachable | Error page | Not found, no access, server error | [Empty & Error States](../components/empty-state.md) |
| AI step failed | Step fail icon + reply + "Retry" | Exit code 1 | [AI Interaction](ai.md) |

## Rules

- **One at a time:** Max one toast, one sheet, one page banner (new replaces old; keep highest-priority banner). [Global status](#global-status) excludes itself and may pair with one page banner.
- **Success fades, errors stay:** Confirmations auto-dismiss; errors persist until resolved or closed.
- **Severity for errors/warnings only:** `success`, `warning`, `danger` icons; info/progress stay neutral `ink-secondary`. Always pair with text.
- **Never steal focus:** Only confirmation sheets take focus; never interrupt typing.
- **Undo over confirm:** Act and offer Undo for reversible operations.
- **Preserve input:** Keep entered values on error for retry.
- **Update, don't spam:** Repeated failures update existing text/count.

## Duration

| Pattern | Duration | Notes |
| --- | --- | --- |
| Confirmation toast | 2s | No buttons |
| Action / Undo toast | 6s | Pause on hover or focus |
| Error toast | Persistent | Close button; optional "Retry" |
| Banner | Until resolved/closed | Auto-collapses on resolution |
| Global status bar | Until restored | "Reconnected" toast on recovery |
| Notification | Until read | OS controls system banner |

## Writing Errors

- **Under 3 sentences:** What -> Why -> Next ("Move failed. No edit access to 'Designs'—ask the owner to add you.").
- **Factual title:** Name what failed, never "Error" or "Failed".
- **Verb buttons:** "Retry", "Request access", "Copy details"—never "OK".
- **Codes last:** Error/request IDs in `caption`, `ink-tertiary`, monospace, copyable at bottom/"Details", never in title.
- **No blame or apology:** "Email already registered", never "You entered…" or "Sorry…".
- **Hide internals:** No stack traces, internal names, or raw HTTP text ([Writing](writing.md)).

## Global Status

Fixed non-blocking app-wide bar:

- **Placement:** Below top bar (Web/macOS), above Composer (chat), or below nav bar (iOS); neutral banner matching content width.
- **Offline:** "Offline. Changes sync on reconnect." Neutral `ink-secondary` (`warning` only if unsavable).
- **Reconnecting:** Same bar swaps to `spinner` + "Reconnecting…".
- **Restored:** Collapse bar; show "Reconnected" toast if offline > 5s.
- **New version:** Neutral "Update ready" + "Relaunch", dismissible per version.
- Max one global status (offline beats update); sits above any single page banner (max two total).

## Accessibility

- Confirmation/progress/neutral: `role="status"`; error toasts/danger banners: `role="alert"`.
- Toast actions need durable equivalents (⌘Z / Ctrl+Z, inline Retry).
- Pause auto-dismiss on hover/focus; Reduce Motion crossfades only.

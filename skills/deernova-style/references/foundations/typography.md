# Typography

Use system fonts exclusively — never bundle web fonts for UI text. Sans-serif for UI; serif for display accents and long-form prose.

| Role | Latin | Chinese | Usage |
| --- | --- | --- | --- |
| Sans `--font-sans` | SF Pro | PingFang SC | All UI text: buttons, tags, lists, forms, headers, AI replies, user messages |
| Mono `--font-mono` | SF Mono | PingFang SC | Code, commands, file paths, aligned figures |
| Serif `--font-serif` | New York | PingFang SC | Display titles, empty-state titles, website/docs, long-form articles only |

Windows and Android fall back to native system fonts by design; never load web fonts to override them.

## Type Roles

Roles scale across three densities; full values live under "Type Roles" in [Tokens](../tokens.md).

| Role | Family | Usage |
| --- | --- | --- |
| `display` | Serif 600 | Hero, empty-state, and page display titles (max one per screen) |
| `title` | Serif 600 | Article and dialog titles |
| `headline` | Sans 600 | Section, card, banner, and list-row headings |
| `body` | Sans 400 | UI body, AI replies, user messages, lists, forms (15/24 on Desktop) |
| `prose` | Serif 400 | Articles and documentation reading (never AI replies) |
| `callout` | Sans 400 | Helper copy, dialog body, Composer footer metadata |
| `footnote` | Sans 400 | Sidebar group headers, grouped list headers/footers, card summaries |
| `caption` | Sans 400 | Timestamps, counts, tags |
| `code` | Mono 400 | Code blocks, commands, file paths |

- **Web:** Use `font: var(--type-body)` to set weight, size, line-height, and family together; use `--type-body-size` when only size is needed.
- **SwiftUI:** Use `.font(.deernovaBody)`. macOS custom content uses fixed sizes (`.system(size: 15)`), leaving native controls at system defaults; iOS uses Dynamic Type text styles (`.body`, `.headline`) — never hardcode `size:`.
- Controls use dedicated size tokens (`button-font-size-*`, `field-font-size`, `tag-font-size`) in their component docs.

## Weights

Use only `400`, `500`, and `600` (`weight-regular`, `weight-medium`, `weight-semibold`), never `700+`. Establish hierarchy with size and ink tone before weight:

- **600:** `display`, `title`, `headline`, and bold spans inside AI replies.
- **500:** Buttons, tags, form labels, and primary row titles/names in lists, feeds, and table leading columns (sidebar selection uses fill, not bold).
- **400:** Everything else, including sidebar group headers (`footnote` + `ink-tertiary`), thread titles, top-bar titles, captions, and timestamps.
- **Dark-mode `-40` compensation:** Light text on dark surfaces looks heavier, so dark mode shifts weights to `360`/`460`/`560` via tokens. Keep writing `var(--weight-regular)` or `font: var(--type-body)` (or `calc(var(--button-font-weight) + var(--weight-shift))` for component tokens). SF Pro interpolates smoothly; PingFang SC and SwiftUI stay at fixed weights.

## Rules

- Keep UI line height around `1.4–1.6×` (`15/24` body keeps CJK airy).
- Tighten letter-spacing only on `display` (`--type-display-tracking`).
- Use `tabular-nums` / `.monospacedDigit()` for vertically aligned figures (counts, prices, times); use `proportional-nums` for solo numbers centered inside circles or pills (e.g., `1` shifts off-center in tabular mode).
- **Display serif on website & docs headings:** Use `--font-display` (`weight-semibold`: New York for Latin, Noto Serif SC / Source Han Serif SC under SIL OFL for Chinese) on marketing/docs titles, and for Chinese page/dialog titles in apps. Break Chinese headings manually with `<br>` at semantic pauses; apply `text-wrap: balance` to English headings. Self-host a WOFF2 subset under 200 KB (`pyftsubset` with `font-display: swap`; never load Google Fonts), falling back cleanly to PingFang SC. Never use display serif on body copy, buttons, or forms.
- Minimum font size is `12px` (`caption`).

## Don'ts

- Apply serif to buttons, tags, forms, or AI replies.
- Bold group headers or clutter a screen with heavy weights.
- Let buttons or inputs inherit page line-height (use `line-height: 1` and size via `height`).
- Hardcode `size:` on iOS and break Dynamic Type.

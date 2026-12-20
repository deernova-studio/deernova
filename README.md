# Deernova

**English** · [简体中文](README.zh-CN.md)

A monochrome-first design system packaged as skills for AI coding agents — not another component library.

[Website](https://deernova.me) · [中文官网](https://deernova.me/zh/) · [Style Spec](https://deernova.me/guide.html) · [Page Layouts](https://deernova.me/page.html) · [Material](https://deernova.me/material.html) · [MIT License](LICENSE)

<p align="center">
  <img src="docs/preview-compare.png" alt="AI agent workspace built from the same prompt: default AI output vs. Deernova UI skills" width="100%" />
</p>

## Why Deernova

AI-generated interfaces usually share the same tell: purple gradient icon boxes, cards inside cards, fake KPI strips, and noisy "Saved successfully!" toasts.

Deernova goes the other way. It is the open-source design foundation built for [Deernova Studio](https://deernova.me) apps and packaged as agent skills (`@deernova/style` and `@deernova/page` add **zero runtime dependencies** to your project): coding agents read the spec and implement it in your existing stack.

- **Paper, ink, and 1px hairlines** — neutral monochrome base (`canvas` → `surface` → `surface-raised`) without decorative gradients or shadows on cards.
- **Two spot colors with one job each** — **vermilion** appears only while AI is actively working; **indigo** is reserved for links and inline citations.
- **Bring your own brand color** — includes a [Brand Integration guide](skills/deernova-style/references/foundations/brand.md) so teams can swap in their own accent while keeping the quiet monochrome craft.
- **Surface-aware adaptation** — native **Liquid Glass** and system controls on macOS, iOS, and iPadOS (`DeernovaTokens.swift` + SF Symbols mapping); crisp opaque surfaces with `1px` dividers on Web.
- **Purposeful typography & density** — system sans-serif for UI and AI responses, serif only for display titles and long-form prose; desktop density benchmarked against Claude Desktop (Code), touch density for iOS/iPadOS, and comfortable density for websites and docs.
- **Bilingual skills & website (EN / 中文)** — Every skill, token table, and interactive page at [deernova.me](https://deernova.me) ships in both English (default) and Simplified Chinese (`--lang zh` / [deernova.me/zh/](https://deernova.me/zh/)).

## Packages

| Package | What it provides |
| --- | --- |
| [`@deernova/style`](packages/style/README.md) | Core design language skill, semantic tokens (`tokens.json` → `tokens.css`, `tailwind.css`, `DeernovaTokens.swift`), component specs, scene rules, and `check-ui` audit script. |
| [`@deernova/page`](packages/page/README.md) | Page architecture skill: which sections belong on a page, in what order, what to leave out, and how layouts adapt on narrow screens (requires `@deernova/style >= 0.5.0`). |
| [`@deernova/material`](packages/material/README.md) | 90 stroke icons (24×24, mapped to SF Symbols), 7 mathematical-curve AI state loaders, light/dark/mono AI/app/file logos, plus the skill guiding agents on how to use them. |

## Quick Start

Requires Node.js 22+. Works with **Claude Code**, **Codex**, **Cursor**, **Windsurf**, **OpenCode**, **Antigravity**, and any agent that reads `.agents/skills/` or a custom skill folder (`--dir`).

### Install into a project (recommended)

Run inside your repository root so skills are versioned with the project:

```sh
# Install all 3 skills into .agents/skills/ (default — works with Codex, Cursor, Antigravity, OpenCode, etc.)
npx @deernova/style@latest install && npx @deernova/page@latest install && npx @deernova/material@latest install

# Claude Code (.claude/skills/)
npx @deernova/style@latest install --agent claude && npx @deernova/page@latest install --agent claude && npx @deernova/material@latest install --agent claude

# Install Simplified Chinese skills instead of English (default)
npx @deernova/style@latest install --lang zh && npx @deernova/page@latest install --lang zh && npx @deernova/material@latest install --lang zh
```

### Install globally

Install into your user directory so every project can use the skills:

```sh
# Claude Code (~/.claude/skills/)
npx @deernova/style@latest install --global --agent claude
npx @deernova/page@latest install --global --agent claude
npx @deernova/material@latest install --global --agent claude

# Codex ($CODEX_HOME/skills/, defaults to ~/.codex)
npx @deernova/style@latest install --global
npx @deernova/page@latest install --global
npx @deernova/material@latest install --global
```

### Update & verify

```sh
npx @deernova/style@latest update   # pass the same --agent / --global flags used on install
npx @deernova/style@latest doctor   # verify installation integrity, language, and available updates
```

Then ask your agent:

> "Using `deernova-style`, `deernova-page`, and `deernova-material`, build an AI workspace and settings page for this app."

- Use `--lang en|zh` to choose the skill language (defaults to `en`; preserved automatically on `update` and reported by `doctor`).
- Use `--agent agents|codex|claude` to choose the skill directory, `--repo <path>` to target another repo, `--dir <skills-parent>` for a custom folder, or `--global` for user-level installation (`--repo`, `--dir`, and `--global` are mutually exclusive).
- Updates are explicit. Locally modified files are protected unless `--force` is passed (which creates a backup before replacing).
- To import `@deernova/material` icons, loaders, or logos directly in Web apps, install the package: `npm install @deernova/material`.
- Prefer not to use `npx`? Copy `skills/deernova-style/` (and sibling skill folders) directly into your project's skills directory.

<details>
<summary><strong>Preview: Generated Web (Tailwind v4) &amp; Apple (SwiftUI) tokens</strong></summary>

Every numeric and color token is generated from a single source (`skills/deernova-style/assets/tokens.json`):

```css
/* Tailwind v4 — import tokens.css before tailwind.css */
@import "tailwindcss";
@import "./tokens.css";
@import "./tailwind.css";

/* Usage: bg-surface text-ink border-line, text-body, h-control-md rounded-button */
```

```swift
// SwiftUI — drop DeernovaTokens.swift into your macOS / iOS / iPadOS target
VStack(alignment: .leading, spacing: DeernovaSpacing.space3) {
    Text("Patching billing/webhook.ts")
        .foregroundStyle(DeernovaColor.brand) // Vermilion: active AI work only
    Text("billing/webhook.ts")
        .foregroundStyle(DeernovaColor.link)  // Indigo: links & inline citations
}
.background(DeernovaColor.surface)
```

</details>

<details>
<summary><strong>Preview: Automated visual QA (<code>check-ui</code>)</strong></summary>

`@deernova/style` ships a headless Chrome audit script (`skills/deernova-style/scripts/check-ui.mjs`) so agents can verify their own output across desktop and mobile viewports:

```sh
npm run check:ui -- http://localhost:3000
```

It automatically flags common AI-UI defects: raw non-token colors, low text/control contrast, wrong avatar sizes, tight icon-to-label gaps, filled primary buttons crowded next to siblings, misaligned controls, and unexpected horizontal overflow.

</details>

## Repository Structure

| Path | Description |
| --- | --- |
| `skills/deernova-style/` | Source of truth for the design language (`SKILL.md`, `references/`, `assets/tokens.json`, generated CSS/Tailwind/SwiftUI tokens, `check-ui.mjs`, and reference screenshots). |
| `skills/deernova-page/` | Page layout skill (`SKILL.md` and per-page specs under `references/pages/`). Defers all tokens and components to `deernova-style`. |
| `skills/deernova-material/` | Asset usage skill referencing icons, loaders, and logos from `@deernova/material`. |
| `skills-zh/` | Simplified Chinese Markdown mirrors of all three skills (shares tokens, assets, and scripts with `skills/`). |
| `packages/style/` | `@deernova/style` npm package and shared skill installer CLI. |
| `packages/page/` | `@deernova/page` npm package. |
| `packages/material/` | `@deernova/material` npm package (24×24 SVG icons, mathematical-curve loaders, light/dark/mono brand & file logos, and skill). |
| `apps/website/` | [deernova.me](https://deernova.me) bilingual website and live interactive specification pages (`guide.html`, `page.html`, `material.html`). |
| `art/` | Source artwork and offline baking scripts (homepage elk walk frames and reference screen sources). |
| `scripts/` & `tests/` | Token generators, site/skill build scripts, visual verification checks, and automated test suite. |
| `CONTRIBUTING.md` | Guide for adding icons/logos, updating tokens, and running local checks. |
| `LICENSE` | MIT License for Deernova's original specs, skills, loaders, and site code. |

## Local Development

Requires Node.js 22.12.0+.

```sh
npm install
npm run dev          # Vite dev server at http://localhost:4173 (includes /lab.html component & page specimen views)
npm run preview      # Build and preview the static website
npm run tokens       # Regenerate tokens.css, tailwind.css, DeernovaTokens.swift, and spec tables from tokens.json
npm run screens      # Re-render light/dark reference screenshots via headless Chrome
npm run check:ui -- <file-or-url>  # Run headless UI craft checks across desktop & mobile viewports
npm run build        # Build website (dist/) and npm package skill payloads
npm test             # Build and run the full test suite
```

- Edit design prose in `skills/` (English) and `skills-zh/` (Simplified Chinese); edit numeric/color tokens only in `skills/deernova-style/assets/tokens.json` and run `npm run tokens` to sync generated outputs across both languages (tests verify they stay in sync).
- Size tokens use density-based values (`desktop`, `touch`, `comfortable`) rather than platform-named keys.
- See [CONTRIBUTING.md](CONTRIBUTING.md) for adding icons/logos or opening PRs, and [ARCHITECTURE.md](ARCHITECTURE.md) for deeper internal architecture notes.

## Acknowledgments

Deernova builds on the craft and generosity of the open-source design and developer community:

- **[math-curve-loaders](https://github.com/Paidax01/math-curve-loaders)** — Inspired the idea of single-stroke animations tracing mathematical curves in `@deernova/material/loaders` (Deernova's curve parameters, tapered-stroke rendering, and implementation were written independently).
- **[Lucide](https://github.com/lucide-icons/lucide)** (ISC, [`LICENSE-LUCIDE`](packages/material/LICENSE-LUCIDE)) — Geometric reference for several directional icons (`chevron-*`, `expand`, `collapse`).
- **[LobeHub Icons](https://github.com/lobehub/lobe-icons)** (MIT, [`LICENSE-LOBEHUB`](packages/material/LICENSE-LOBEHUB)) — Default source for AI model/product logos and selected app logos in `@deernova/material`.
- **[Simple Icons](https://github.com/simple-icons/simple-icons)** (CC0) — Monochrome app logos and brand colors.
- **[SVG Logos](https://github.com/gilbarbara/logos)** (`@iconify-json/logos`, CC0) — Multicolor app logos.
- **[Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC)** (SIL OFL) — Display serif font subset used on the website.
- **Design references** — Desktop layout skeleton and spacing density are benchmarked against **Claude Desktop (Code)**; native Apple interaction layers and icon naming align with **Apple Human Interface Guidelines** (Liquid Glass & SF Symbols).

## License

Deernova's original specifications, skills, loaders, file-type icons, and website code are released under the [MIT License](LICENSE). Third-party icons, logos, and fonts retain their respective licenses and trademarks (see [`packages/material/README.md`](packages/material/README.md#sources--licenses)).

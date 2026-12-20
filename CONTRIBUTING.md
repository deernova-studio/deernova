# Contributing to Deernova

Thank you for your interest in contributing to Deernova.

## Local Setup

Requires **Node.js 22.12.0+**.

```sh
npm install
npm run dev      # Vite dev server at http://localhost:4173 (includes /lab.html)
npm test         # Build website + packages and run the full test suite
```

## Great First Contributions

### 1. Add an Icon (`@deernova/material/icons`)
1. Add a 24×24 stroke SVG under `packages/material/icons/src/` matching the shared grid (`1.75` stroke width, round caps/joins, no fill, top-right corner chamfer on rectangular frames).
2. Add an entry (with English and Chinese labels, `sf` symbol mapping, and `source`) to `packages/material/icons/icons.json`.
3. Regenerate outputs and verify:
   ```sh
   npm run icons
   npm run tokens
   npm test
   ```

### 2. Add a Brand or File-Type Logo (`@deernova/material/logos`)
1. Add an entry to `packages/material/logos/logos.json` under `ai`, `app`, or `file` (include `nameEn` / `forEn` when different from `name` / `for`).
2. Regenerate SVGs, skill tables, and verify contrast in both themes:
   ```sh
   npm run logos
   npm run tokens
   npm test
   ```

### 3. Edit Design Tokens or Skill Rules
- **Numeric / color tokens**: Edit `skills/deernova-style/assets/tokens.json` only, then run `npm run tokens`. Never hand-edit generated files (`tokens.css`, `tailwind.css`, `DeernovaTokens.swift`, `tokens.md`).
- **Skill prose**: Keep `skills/` (English) and `skills-zh/` (Simplified Chinese) in sync. Keep rules concise and verifiable.
- **UI craft check**: Run `npm run check:ui -- <file-or-url>` if you modify visual specimens or website templates.

## Pull Request Guidelines
- Keep PRs focused on one change (e.g. one icon batch, one token fix, or one spec clarification).
- Do not commit large temporary recordings or generated `dist/` / `releases/` artifacts.
- Ensure `npm test` passes cleanly before opening a PR.

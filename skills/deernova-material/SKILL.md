---
name: deernova-material
description: Deernova assets in @deernova/material: stroke icons (@deernova/material/icons, paired with SF Symbols), AI loaders (@deernova/material/loaders for thinking, searching, reading, writing, tool use, and spinner), and logos (@deernova/material/logos for AI, apps, and file types in light, dark, and monochrome SVGs). Use when placing or adding icons, loaders, or logos; sizes, colors, and slots defer to deernova-style.
---

# Deernova Material

Prebuilt UI assets: icons, loaders, and logos. This skill covers catalogs, package imports, and adding entries; sizes, colors, and placement belong to `deernova-style`.

## Division with deernova-style

- `deernova-style` owns sizing (`icon-size-*`), colors, loading states, and component slots; `deernova-material` owns asset lists, npm imports, and adding new assets.
- Install both. Size/stroke tokens and `.dn-icon` live in `deernova-style` (`tokens.css`, [Iconography](../deernova-style/references/foundations/iconography.md)); define no CSS tokens here. Conflicts resolve to `deernova-style`.

## Assets

| Asset | Import | Reference |
| --- | --- | --- |
| Icons | `@deernova/material/icons` | [Icons](references/icons.md): catalog, SF Symbols, Web/SwiftUI |
| Loaders | `@deernova/material/loaders` | [Loaders](references/loaders.md): 7 curves, `stop()`, Web/SwiftUI |
| Logos | `@deernova/material/logos/<set>/<id>.svg` | [Logos](references/logos.md): AI/app/file sets, variants, IDs |

`npx @deernova/material install` installs the skill; `npm install @deernova/material` installs assets. For single-file HTML, inline used SVGs. SwiftUI uses SF Symbols, package curve formulas, and Asset Catalog SVGs.

## Rules

1. **Package-only.** Never mix external icon sets, hand-draw paths, write custom spinners, or scrape logos; add missing items via README first.
2. **One meaning per asset.** Delete = `trash`, close = `close`; match each AI loader to the active operation.
3. **Inherit `currentColor`.** Icons, loaders, and monochrome logos follow text color; reserve color logos for instant brand recognition.
4. **No decoration.** Never add colored tiles, glows, circles, filler assets, or emoji/sparkles for AI.

## Workflow

1. Check target: Web installs `@deernova/material`; SwiftUI uses SF Symbols.
2. Copy exact IDs from the reference catalogs.
3. Apply `icon-size-*`, colors, and placement from `deernova-style`.
4. Verify catalog IDs, icon-only labels, logo alt text, light/dark themes, and reduced motion.

## Don'ts

- Mix icon libraries, hand-draw SVG paths, or use emoji.
- Use non-`spinner` curves in buttons, lists, or page loads, or remove an AI loader without calling `stop()`.
- Load monochrome logos via `<img>` (`currentColor` renders black), or alter logo shapes/colors.

## Version & Updates

`manifest.json` tracks version/hashes; update via `npx @deernova/material@latest update`. Do not edit installed files directly; source lives at `skills/deernova-material/`.

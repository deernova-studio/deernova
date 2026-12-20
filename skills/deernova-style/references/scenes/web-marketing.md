# Website & Docs

Reading-focused marketing sites, product landing pages, and documentation use **comfortable** density (`comfortable`): larger type and breathing room, minimal navigation controls, still monochrome with hairlines and serif display headings.

Never use these dimensions inside apps—see [Web App](web.md).

## Enabling

Set `data-density="comfortable"` on `<html>` (or on a localized docs container inside an app).

## Typography & Grid

- Display, section, and article headings use `--font-display` (New York / subsetted Source Han Serif SC; [Typography](../foundations/typography.md)). Only one scaled `clamp()` hero title per page.
- **Left-aligned asymmetric hero**: copy left, product art bleeding to the right edge—never a centered column of title + subtitle + buttons.
- Open with the product's signature visual (its own illustration, mascot, or real UI screenshot). Swap Deernova's halftone/elk for the target product's brand ([Brand Integration](../foundations/brand.md)). No abstract gradients, glows, 3D icons, or tilted mockups.
- Body uses `type-body`, long articles `type-prose`, max width `content-max`.
- Section gap `gap-group` (48); hero vertical padding `space-16`.
- Single 12-column grid (`grid-gutter`), `page-margin` edges, `wide-max` container ([Layout & Alignment](../foundations/layout.md)).

## Copy

Apply [Writing](../foundations/writing.md) plus marketing-specific limits:

- **Hero**: title (≤ 2 lines), lede (≤ 2 lines), one primary button + one plain button. No top pill badges, micro-notes under CTAs, avatar walls, or feature checklists.
- **Sections**: one heading, one paragraph (≤ 3 lines), one visual or button. Omit eyebrows unless needed for section labels (`"Pricing"`, `"Changelog"`—never `"01 / Features"`).
- **Be concrete**: say what the product does, never `"Redefine"` or `"Next-gen"`.
- **Never fabricate** user counts, uptime, ratings, or customer logos; omit blocks lacking real data.

## Controls

- Pill buttons (`button-radius`), 44px large height. Hero pairs one solid primary button with one `is-plain` button—never two adjacent solid pills.
- Marketing header is a light glass bar floating over the hero; docs headers are edge-anchored with a hairline. Both hold only the wordmark, a few links, and theme toggle; icon hit targets are `glass-button-size` (36 desktop, 44 touch) with a smaller hover pill.
- Docs pages may add a left TOC (`sidebar-width`), marking active items with `fill-selected`, collapsing below `breakpoint-md`.

## Motion

Brand heroes (like the walking elk) may animate narratively when pausable, unobtrusive, and static under Reduce Motion. Use scroll/typing effects sparingly—at most once per page.

Illustrations default to monochrome. Color appears only as a temporary user-triggered accent that fades back to monochrome (e.g., clicking the elk); header, text, buttons, and links always stay monochrome.

## Don'ts

- Centered stacked heroes (title + sentence + two pills above a screenshot).
- Copying 44px pills or display scales into app UIs.
- Gradients, always-on colored art, heavy shadows, or colored headers/buttons.
- Putting developer/agent install commands in the hero—place them at the page end or on a resource page.

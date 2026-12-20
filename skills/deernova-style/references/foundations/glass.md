# Glass

Content lives on opaque paper; controls follow platform: system Liquid Glass on native, opaque surfaces + 1px lines on Web apps.

## Why Split by Platform

- **SwiftUI (macOS, iOS, iPadOS):** OS 26+ system navigation provides Liquid Glass, scroll-edge effects, and Reduce Transparency automatically—never cover it with solid fills.
- **Web App:** Browsers lack system glass; faked blurs hurt performance and look cheap. Use opaque surfaces (`canvas` header, `surface` sidebar) + `stroke-line` dividers (matching Claude Desktop).
- **Marketing & Docs:** Sticky headers may use light glass (`glass-fill`, `glass-blur`) over scrolling content—only on site pages, never in apps.

## SwiftUI: Where to Use Glass

- Standard nav bars, toolbars, tab bars, and sidebars (automatic).
- Floating action buttons and toolbars (group adjacent glass controls to morph together).
- Sheets, menus, and popovers (automatic).
- Primary action uses prominent tinted glass (`accent` fill, `on-accent` icon); secondary uses regular glass.

## Where Not to Use Glass

Cards, list rows, messages, inputs, Composer, code blocks, task lists, long-form reading, and anywhere in Web apps.

## Rules

- Never stack glass on glass; put only icons and short labels on glass (no paragraphs or lists).
- At most one prominent glass button per screen.
- Let content scroll beneath toolbars to keep scroll-edge effects; never add solid fills to system toolbars or sidebars.
- Under Reduce Transparency, swap glass for opaque `surface-raised` (automatic for system glass; manual for custom translucency).

## Implementation

- **SwiftUI:** `.buttonStyle(.glass)`, `.glassProminent`, `GlassEffectContainer`, `.glassEffect()` — [SwiftUI Shared](../scenes/swiftui.md), [Glass Controls](../components/glass-controls.md).
- **Web App:** No glass — [Toolbar & Side Panels](../components/toolbar.md), [Sidebar](../components/sidebar.md).
- **Marketing Header:** [Marketing & Docs](../scenes/web-marketing.md).

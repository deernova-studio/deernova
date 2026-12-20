# Glass Controls

Floating Liquid Glass action layers above content: SwiftUI toolbar groups, tab bars, floating action buttons, and Website & Docs headers. See [Glass](../foundations/glass.md).

**No glass in Web Apps**: use opaque surfaces and hairlines ([Toolbar & Inspector](toolbar.md)).

**When to use**: persistent content-browsing actions (create, search, switch tabs, share). Never place content itself on glass.

**Provide**: icon, accessible label, and action per button; plus active state for tab bars.

## Sizes

<!-- tokens:glass-controls -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `glass-button-size` | 34 | 44 | 36 | Glass button size: macOS 26 toolbar buttons are ~34 (system-rendered; reference for alignment), also used by website header icon buttons; grouped buttons are 8px smaller. Web app toolbars skip glass and use `button-height-md`. |
<!-- /tokens -->

- **Single button**: circular `glass-button-size`, `icon-size-lg` icon. On macOS 26, system toolbar buttons (~34) align with traffic lights (see [macOS](../scenes/macos.md)).
- **Pill group**: 3px padding, inner buttons 8px smaller than standalone (`glass-button-size - 8`), 2px gap; separate distinct groups by `space-3`.
- **Selected**: icon shifts from `ink-secondary` to `ink` with `fill-selected` fill.
- **Solid prominent glass** (`accent` fill, `on-accent` icon): at most once per screen for the primary action (e.g. Create).

## Web

Website & Docs only—approximates glass with translucent fill + backdrop blur for headers. Never use in Web Apps.

```css
.dn-glass {
  border: var(--stroke-line) solid var(--glass-stroke);
  border-radius: var(--radius-full);
  background: var(--glass-fill);
  box-shadow: var(--shadow-glass);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
}
@media (prefers-reduced-transparency: reduce) {
  .dn-glass { background: var(--surface-raised); -webkit-backdrop-filter: none; backdrop-filter: none; }
}

.dn-glass-button {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--glass-button-size);
  height: var(--glass-button-size);
  padding: 0;
  border-radius: var(--radius-full);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}
.dn-glass-button .dn-icon { width: var(--icon-size-lg); height: var(--icon-size-lg); }
.dn-glass-button.is-prominent { border-color: transparent; background: var(--accent); color: var(--on-accent); }
.dn-glass-button::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--hit-min));
  height: max(100%, var(--hit-min));
  transform: translate(-50%, -50%);
}

.dn-glass-group { display: inline-flex; align-items: center; gap: 2px; padding: 3px; }
.dn-glass-group .dn-glass-button {
  width: calc(var(--glass-button-size) - 8px);
  height: calc(var(--glass-button-size) - 8px);
  border: 0;
  background: transparent;
  box-shadow: none;
  color: var(--ink-secondary);
}
.dn-glass-group .dn-glass-button[aria-current="page"], .dn-glass-group .dn-glass-button[aria-pressed="true"] { background: var(--fill-selected); color: var(--ink); }
.dn-glass-group .dn-glass-button .dn-icon { width: var(--icon-size-md); height: var(--icon-size-md); }
```

```html
<div class="dn-glass-demo">
  <div class="dn-row">
    <nav class="dn-glass dn-glass-group" aria-label="Views">
      <button class="dn-glass-button" type="button" aria-label="Notes" aria-current="page"><svg class="dn-icon" aria-hidden="true"><use href="#dn-file"/></svg></button>
      <button class="dn-glass-button" type="button" aria-label="Favorites"><svg class="dn-icon" aria-hidden="true"><use href="#dn-star"/></svg></button>
      <button class="dn-glass-button" type="button" aria-label="Settings"><svg class="dn-icon" aria-hidden="true"><use href="#dn-settings"/></svg></button>
    </nav>
    <button class="dn-glass dn-glass-button" type="button" aria-label="Search"><svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg></button>
    <button class="dn-glass dn-glass-button is-prominent" type="button" aria-label="New"><svg class="dn-icon" aria-hidden="true"><use href="#dn-plus"/></svg></button>
  </div>
</div>
```

## SwiftUI

```swift
// Standard tab bars and toolbars render as Liquid Glass automatically
TabView {
    Tab("Notes", systemImage: "doc.text") { NotesView() }
    Tab("Favorites", systemImage: "star") { FavoritesView() }
    Tab(role: .search) { SearchView() }      // Search detaches as a circular glass button
}
.tabBarMinimizeBehavior(.onScrollDown)
.tint(.brandAccent)

// Custom floating buttons fused inside one GlassEffectContainer
GlassEffectContainer(spacing: 12) {
    HStack(spacing: 12) {
        Button("Search", systemImage: "magnifyingglass") { search() }
            .buttonStyle(.glass)
        Button("New", systemImage: "plus") { create() }
            .buttonStyle(.glassProminent)
    }
    .labelStyle(.iconOnly)
}

// Custom shape glass
Image(systemName: "mic")
    .frame(width: Deernova.glassButtonSize, height: Deernova.glassButtonSize)
    .glassEffect(.regular.interactive(), in: .circle)
```

## Don'ts

- Place paragraphs or lists on glass, or layer glass over glass.
- Add an opaque background behind toolbars that blocks scroll-edge refraction.
- Render two prominent solid-glass buttons on the same screen.

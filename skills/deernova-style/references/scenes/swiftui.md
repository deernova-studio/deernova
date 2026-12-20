# SwiftUI Shared

Shared SwiftUI patterns across [macOS](macos.md), [iOS](ios.md), and [iPadOS](ipados.md).

## OS Versions

Designed for iOS 26 / iPadOS 26 / macOS 26, where Liquid Glass APIs (`.glassEffect()`, `GlassEffectContainer`, `.buttonStyle(.glass)`) ship.

- Check deployment target first—never raise minimum OS versions just for this spec.
- Below 26, system bars automatically use the OS's native material; gate custom floating glass buttons with `if #available(iOS 26, macOS 26, *)`, falling back to `.background(.regularMaterial, in: .capsule)`.
- Compile and preview against your project SDK on simulator or device.

## Wiring Tokens

Add `assets/DeernovaTokens.swift` (generated from `tokens.json`) to your App target:

- **Colors**: `.canvas`, `.surface`, `.ink`, `.inkSecondary`, `.line`, `.brandAccent` (avoids colliding with system `accentColor`), `.success`, etc.—automatically light/dark aware, no Asset Catalog needed.
- **Dimensions**: `Deernova.buttonHeightMd`, `Deernova.cardRadius`, `Deernova.composerMinHeight`, `Deernova.pageMargin` (`desktop` on macOS custom content, `touch` on iOS/iPadOS).
- **Typography**: `.deernovaBody`, `.deernovaTitle`, `.deernovaProse` (fixed sizes on macOS, Dynamic Type styles on iOS).

If using Asset Catalog color sets instead, define Any/Dark pairs from [Design Tokens](../tokens.md) (skip Web-only `glass-fill` and `glass-stroke`).

Apply `.tint(.brandAccent)` at the app root so system controls follow light/dark monochrome; tint switches `.success` separately:

```swift
WindowGroup {
    RootView()
        .tint(.brandAccent)
}

Toggle("iCloud Sync", isOn: $sync)
    .tint(.success)
```

Set page backgrounds with `.background(.canvas)`; call `.scrollContentBackground(.hidden)` on system `List` first so canvas shows through.

## Typography

| Role | macOS | iOS / iPadOS |
| --- | --- | --- |
| `display` | `.system(size: 26, weight: .semibold, design: .serif)` | `.system(.largeTitle, design: .serif).weight(.semibold)` |
| `title` | `.system(size: 18, weight: .semibold, design: .serif)` | `.system(.title3, design: .serif).weight(.semibold)` |
| `headline` | `.system(size: 15, weight: .semibold)` | `.headline` |
| `body` (UI & AI replies) | `.system(size: 15)` + `.lineSpacing(6)` | `.body` |
| `prose` (long-form) | `.system(size: 16, design: .serif)` | `.system(.body, design: .serif)` + `.lineSpacing(6)` |
| `callout` / `footnote` / `caption` | `.system(size: 14)` / `13` / `12` | `.callout` / `.footnote` / `.caption` |
| `code` | `.system(size: 13, design: .monospaced)` | `.system(.footnote, design: .monospaced)` |

Keep system `List`, `Form`, and native button typography untouched. Add `.monospacedDigit()` on counts, prices, and timestamps; Chinese falls back automatically to PingFang SC.

## Hit Targets

Keep visible height at `Deernova.buttonHeightMd`, then add transparent `.padding()` + `.contentShape(.rect)` **after** `.buttonStyle()` to reach `Deernova.hitMin` ([Button](../components/button.md)).

For icon-only buttons, use `Button("Search", systemImage: "magnifyingglass").labelStyle(.iconOnly)` so the string becomes the accessibility label.

## Hairlines

Stroke custom borders (cards, Composer, task lists) with 1pt `Deernova.strokeLine`:

```swift
RoundedRectangle(cornerRadius: Deernova.cardRadius)
    .strokeBorder(.line, lineWidth: Deernova.strokeLine)
```

Leave system `Divider()` and `List` separators untouched.

## Glass

- Use native `NavigationStack`, `NavigationSplitView`, `TabView`, `.toolbar`, and `.inspector` with no custom background so system glass renders natively.
- Floating buttons: `.buttonStyle(.glass)`; single primary action: `.buttonStyle(.glassProminent).tint(.brandAccent)`.
- Group adjacent glass controls inside `GlassEffectContainer` so they morph together.
- Custom glass shapes: `.glassEffect(.regular, in: .capsule)`; add `.interactive()` on iOS/iPadOS.
- Minimize iOS tab bar on scroll with `.tabBarMinimizeBehavior(.onScrollDown)`; use `Tab(role: .search)`.
- Extend Mac hero media under the sidebar with `.backgroundExtensionEffect()`.
- Keep nested corners concentric with `ConcentricRectangle()`.

## Motion

- Default `.spring(response: 0.35, dampingFraction: 0.85)`; instant feedback `.easeOut(duration: Deernova.durationInstant)`; expansions/switches `Deernova.durationBase`. Let system handle sheets and navigation.
- Read `@Environment(\.accessibilityReduceMotion)` and fall back to `.opacity` transitions when enabled.

## Accessibility

- `@Environment(\.accessibilityReduceTransparency)`: swap custom translucency to solid `.surfaceRaised` (system glass adapts automatically).
- `@Environment(\.dynamicTypeSize)`: above `.accessibility1`, stack horizontal rows vertically (`ViewThatFits` or `AnyLayout`).
- Pair status colors with icons and text.

## Verification

- Preview every new view in both light and `.preferredColorScheme(.dark)`.
- Check iOS at largest Dynamic Type for truncation.
- Verify icon-only labels with VoiceOver / Accessibility Inspector.
- Test with Reduce Transparency and Reduce Motion enabled in System Settings.

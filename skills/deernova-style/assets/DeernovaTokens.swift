// Generated from tokens.json by `npm run tokens`. Do not edit by hand.
//
// Deernova SwiftUI design tokens. Add this file to your App target — no Asset Catalog required.
// Colors adapt to Light/Dark appearance; sizes use desktop density on macOS and touch density on iOS/iPadOS.
// On macOS, use native system controls for sidebars, toolbars, and menus; use these tokens for custom content areas.

import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

extension Color {
    fileprivate init(deernovaLight light: UInt32, _ lightAlpha: Double, dark: UInt32, _ darkAlpha: Double) {
        func components(_ hex: UInt32) -> (Double, Double, Double) {
            (Double((hex >> 16) & 0xFF) / 255, Double((hex >> 8) & 0xFF) / 255, Double(hex & 0xFF) / 255)
        }
        #if canImport(UIKit)
        self.init(uiColor: UIColor { traits in
            let (hex, alpha) = traits.userInterfaceStyle == .dark ? (dark, darkAlpha) : (light, lightAlpha)
            let (r, g, b) = components(hex)
            return UIColor(red: r, green: g, blue: b, alpha: alpha)
        })
        #elseif canImport(AppKit)
        self.init(nsColor: NSColor(name: nil) { appearance in
            let isDark = appearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua
            let (hex, alpha) = isDark ? (dark, darkAlpha) : (light, lightAlpha)
            let (r, g, b) = components(hex)
            return NSColor(srgbRed: r, green: g, blue: b, alpha: alpha)
        })
        #endif
    }
}

/// Semantic colors. `accent` is named `brandAccent` to avoid colliding with SwiftUI's `accentColor`.
public enum DeernovaColor {
    /// Window background, web app content area, grouped list backdrop. Lowest paper surface.
    public static let canvas = Color(deernovaLight: 0xF2F2F2, 1, dark: 0x171717, 1)
    /// Cards and sidebars (one step lighter than canvas).
    public static let surface = Color(deernovaLight: 0xFAFAFA, 1, dark: 0x1C1C1C, 1)
    /// Composer, user message bubbles, grouped lists, popovers. Brightest paper surface.
    public static let surfaceRaised = Color(deernovaLight: 0xFFFFFF, 1, dark: 0x252525, 1)
    /// Text fields, code blocks, expanded step details. Recessed paper surface.
    public static let surfaceSunken = Color(deernovaLight: 0xEBEBEB, 1, dark: 0x111111, 1)
    /// Body text and headings; at least 13:1 contrast on all four paper surfaces.
    public static let ink = Color(deernovaLight: 0x171717, 1, dark: 0xEDEDED, 1)
    /// Secondary copy, descriptions, list values, unselected icons; at least 6:1 contrast on all four paper surfaces.
    public static let inkSecondary = Color(deernovaLight: 0x525252, 1, dark: 0xA3A3A3, 1)
    /// Placeholders, timestamps, counts, section headers; at least 4.5:1 contrast on all four paper surfaces.
    public static let inkTertiary = Color(deernovaLight: 0x666666, 1, dark: 0x8C8C8C, 1)
    /// Dividers, card strokes, subtle borders on text fields and Composer, button outlines.
    public static let line = Color(deernovaLight: 0xE3E3E3, 1, dark: 0x2F2F2F, 1)
    /// Custom controls needing clear boundaries, grabbers, link underlines. At least 3:1 on canvas, surface, and surface-raised; inputs use subtle `line`, not this.
    public static let lineControl = Color(deernovaLight: 0x8A8A8A, 1, dark: 0x737373, 1)
    public static let brandAccent = ink
    /// Soft emphasis fill: list icon backing. Pair with `ink` text; never use as an input focus ring.
    public static let accentSoft = Color(deernovaLight: 0xE8E8E8, 1, dark: 0x2F2F2F, 1)
    /// Text and icons on `accent` fill: white in light theme, black in dark theme.
    public static let onAccent = Color(deernovaLight: 0xFFFFFF, 1, dark: 0x171717, 1)
    /// Vermilion, like a seal on paper: reserved solely for "AI is working." Streaming, running tasks, thinking, loaders, and the Deernova mark. Use only for icons, motion, and single-line status text; never for buttons or large fills.
    public static let brand = Color(deernovaLight: 0xAB3E26, 1, dark: 0xEC8A6C, 1)
    /// Soft vermilion tint, used sparingly: highlight backing for the paragraph AI is actively writing. Pair with `brand` or `ink` text.
    public static let brandSoft = Color(deernovaLight: 0xFAE6DF, 1, dark: 0x3A221B, 1)
    /// Indigo, like an editor's blue pen: interactive targets. Link text and citations (artifacts, files, @mentions). Never for button fills, selected rows, or focus rings (focus has no visual style).
    public static let link = Color(deernovaLight: 0x2D5AA0, 1, dark: 0x8DB0EA, 1)
    /// Soft tint for inline chips: artifacts, files, and @mentions in body copy. Pair with `link` text.
    public static let linkSoft = Color(deernovaLight: 0xE2E9F5, 1, dark: 0x1D2739, 1)
    /// Success, completed, synced. Used as text on paper surfaces and `success-soft`. Unused on web switches (see switch); used as track tint when native switches keep the system knob.
    public static let success = Color(deernovaLight: 0x1F6B66, 1, dark: 0x6CC3B4, 1)
    /// Soft success background (tags, banners).
    public static let successSoft = Color(deernovaLight: 0xDDEEEC, 1, dark: 0x183230, 1)
    /// Non-blocking caution: quota running low, slow network.
    public static let warning = Color(deernovaLight: 0x8A5A0B, 1, dark: 0xE2B054, 1)
    /// Soft warning background.
    public static let warningSoft = Color(deernovaLight: 0xF5EAD3, 1, dark: 0x3A2E17, 1)
    /// Errors, failures, destructive actions. Always pair with an icon or text.
    public static let danger = Color(deernovaLight: 0xB0283F, 1, dark: 0xF07A8A, 1)
    /// Soft error background and destructive button fill.
    public static let dangerSoft = Color(deernovaLight: 0xF7E1E4, 1, dark: 0x3D2027, 1)
    /// Neutral notice.
    public static let info = Color(deernovaLight: 0x2C5F86, 1, dark: 0x82B4DC, 1)
    /// Soft info background.
    public static let infoSoft = Color(deernovaLight: 0xE1EBF3, 1, dark: 0x1D2C3A, 1)
    /// Hover fill, layered over any paper surface (list rows, ghost buttons, sidebar items).
    public static let fillHover = Color(deernovaLight: 0x000000, 0.039, dark: 0xFFFFFF, 0.059)
    /// Selected fill: active sidebar item, segmented control track, secondary buttons, neutral tag backing. Clearly stronger than hover to anchor current location.
    public static let fillSelected = Color(deernovaLight: 0x000000, 0.09, dark: 0xFFFFFF, 0.149)
    /// Switch knob when off; white in both themes. When on, web knob switches to `on-accent` against the ink track.
    public static let knob = Color(deernovaLight: 0xFFFFFF, 1, dark: 0xFFFFFF, 1)
    /// Backdrop scrim dimming content behind sheets and modals.
    public static let scrim = Color(deernovaLight: 0x000000, 0.322, dark: 0x000000, 0.502)
}

/// Enables `.foregroundStyle(.inkSecondary)`, `.background(.surface, in: ...)`, etc.
public extension ShapeStyle where Self == Color {
    static var canvas: Color { DeernovaColor.canvas }
    static var surface: Color { DeernovaColor.surface }
    static var surfaceRaised: Color { DeernovaColor.surfaceRaised }
    static var surfaceSunken: Color { DeernovaColor.surfaceSunken }
    static var ink: Color { DeernovaColor.ink }
    static var inkSecondary: Color { DeernovaColor.inkSecondary }
    static var inkTertiary: Color { DeernovaColor.inkTertiary }
    static var line: Color { DeernovaColor.line }
    static var lineControl: Color { DeernovaColor.lineControl }
    static var brandAccent: Color { DeernovaColor.brandAccent }
    static var accentSoft: Color { DeernovaColor.accentSoft }
    static var onAccent: Color { DeernovaColor.onAccent }
    static var brand: Color { DeernovaColor.brand }
    static var brandSoft: Color { DeernovaColor.brandSoft }
    static var link: Color { DeernovaColor.link }
    static var linkSoft: Color { DeernovaColor.linkSoft }
    static var success: Color { DeernovaColor.success }
    static var successSoft: Color { DeernovaColor.successSoft }
    static var warning: Color { DeernovaColor.warning }
    static var warningSoft: Color { DeernovaColor.warningSoft }
    static var danger: Color { DeernovaColor.danger }
    static var dangerSoft: Color { DeernovaColor.dangerSoft }
    static var info: Color { DeernovaColor.info }
    static var infoSoft: Color { DeernovaColor.infoSoft }
    static var fillHover: Color { DeernovaColor.fillHover }
    static var fillSelected: Color { DeernovaColor.fillSelected }
    static var knob: Color { DeernovaColor.knob }
    static var scrim: Color { DeernovaColor.scrim }
}

/// Sizes, spacing, radii, and motion durations.
public enum Deernova {
    /// Control to its helper or error text; heading to a one-line description.
    public static let space1: CGFloat = 4
    /// Label to control, heading to its content, vertical banner padding.
    public static let space2: CGFloat = 8
    /// Horizontal banner padding; section title to its first field.
    public static let space3: CGFloat = 12
    /// Between blocks in a thread (replies, tool rows, cards) and above an action row.
    public static let space4: CGFloat = 16
    /// Above group headings in lists, between side-pane sections, and the toast inset.
    public static let space5: CGFloat = 20
    /// Before each new chat turn, and below the new-thread greeting.
    public static let space6: CGFloat = 24
    /// Page top padding below the top bar.
    public static let space8: CGFloat = 32
    /// Onboarding and hero whitespace.
    public static let space10: CGFloat = 40
    /// Section spacing on Website & Docs.
    public static let space12: CGFloat = 48
    /// Vertical hero padding on Website & Docs.
    public static let space16: CGFloat = 64
    /// Tags, checkboxes, small buttons.
    public static let radiusXs: CGFloat = 4
    /// Desktop buttons, text fields, toolbar icon buttons.
    public static let radiusSm: CGFloat = 6
    /// Selected sidebar rows, code blocks, popup menus.
    public static let radiusMd: CGFloat = 8
    /// Cards, user message bubbles, grouped lists, task lists.
    public static let radiusLg: CGFloat = 12
    /// Bottom sheets, single-line touch Composer.
    public static let radiusXl: CGFloat = 24
    /// Pills and circles: touch buttons, glass buttons, status dots.
    public static let radiusFull: CGFloat = 999
    /// Hairlines for dividers, cards, fields, Composer, sidebars, and headers. Use 1pt for custom borders in SwiftUI; keep native dividers as system default.
    public static let strokeLine: CGFloat = 1
    /// Stroke for custom controls needing explicit edges, paired with `line-control`; inputs and selects use `stroke-line` with subtle `line` and no dark active border.
    public static let strokeControl: CGFloat = 1
    /// Immediate feedback (hover, press, selection); tooltip enter/exit; menu and popover exit.
    public static let durationInstant: Double = 0.12
    /// Menu, popover, and toast entrance; expand/collapse; sheet and drawer exit.
    public static let durationBase: Double = 0.2
    /// Sheet, bottom sheet, and drawer entrance; page-level transitions.
    public static let durationSlow: Double = 0.32
    /// Press-down backing scale; must feel immediate.
    public static let durationPress: Double = 0.06
    /// Release spring-back for backing layer, paired with `ease-release`.
    public static let durationRelease: Double = 0.45
    /// Scale factor for the backing layer on press. Label and icon stay still; apply to buttons, icon buttons, send buttons, and clickable cards—never list, sidebar, or menu rows.
    public static let pressScale: CGFloat = 0.975
    /// Disabled controls. Keep in place; never hide.
    public static let opacityDisabled: Double = 0.35
    /// Hover and press state for solid (`accent`-filled) buttons.
    public static let opacitySolidHover: Double = 0.88
    /// Max width for chat columns and long-form reading.
    public static let contentMax: CGFloat = 680
    /// Max width for forms and settings content.
    public static let formMax: CGFloat = 640
    /// Max width for tables, boards, and website content.
    public static let wideMax: CGFloat = 1120
    /// Max width for file attachment chips; middle-truncate overflowing filenames.
    public static let composerAttachmentMaxWidth: CGFloat = 240
    /// Width of `@`, `/`, `#` suggestion popover; matches Composer width on narrow screens.
    public static let suggestWidth: CGFloat = 360
    /// Max toast width; overflowing text truncates.
    public static let toastMaxWidth: CGFloat = 420
    /// Maximum menu width; overflowing text truncates with ellipsis.
    public static let menuMaxWidth: CGFloat = 320
    /// Width of the top grabber bar on bottom sheets.
    public static let sheetGrabberWidth: CGFloat = 36
    /// Grabber bar height.
    public static let sheetGrabberHeight: CGFloat = 5
    /// Offset between tooltip and trigger control.
    public static let tooltipOffset: CGFloat = 8
    /// Max tooltip width; wraps up to two lines.
    public static let tooltipMaxWidth: CGFloat = 240
    /// Line-number gutter width in diff views.
    public static let diffGutterWidth: CGFloat = 40
    /// Max height for command and argument blocks in approval cards; scrolls internally.
    public static let approvalCodeMaxHeight: CGFloat = 160
    /// Max height for tool details (preview or JSON); scrolls inside the block.
    public static let toolDetailMaxHeight: CGFloat = 320
    /// Diameter of unread and status indicator dots.
    public static let badgeDotSize: CGFloat = 8
    /// Notification center popover width.
    public static let notificationPanelWidth: CGFloat = 360
    /// Max height for notification center popover; list scrolls internally.
    public static let notificationPanelMaxHeight: CGFloat = 480
    /// Slider track height.
    public static let sliderTrackHeight: CGFloat = 4
    /// Label column width in horizontal-label forms.
    public static let formLabelWidth: CGFloat = 160
    /// Command palette width.
    public static let commandWidth: CGFloat = 560
    /// Progress bar height.
    public static let progressHeight: CGFloat = 4
    /// Max width for starter suggestion buttons.
    public static let suggestionMaxWidth: CGFloat = 260

    // Density-scaled sizes: desktop on macOS (custom content areas), touch on iOS and iPadOS.
    #if os(macOS)
    public static let gapInline: CGFloat = 6
    public static let gapTight: CGFloat = 2
    public static let gapStack: CGFloat = 8
    public static let gapField: CGFloat = 16
    public static let gapGroup: CGFloat = 24
    public static let pageMargin: CGFloat = 32
    public static let hitMin: CGFloat = 24
    public static let sidebarWidth: CGFloat = 288
    public static let sidebarWidthMin: CGFloat = 200
    public static let sidebarWidthMax: CGFloat = 400
    public static let paneWidth: CGFloat = 320
    public static let toolbarHeight: CGFloat = 44
    public static let gridGutter: CGFloat = 24
    public static let buttonHeightSm: CGFloat = 28
    public static let buttonHeightMd: CGFloat = 32
    public static let buttonHeightLg: CGFloat = 36
    public static let buttonPaddingXSm: CGFloat = 8
    public static let buttonPaddingXMd: CGFloat = 12
    public static let buttonPaddingXLg: CGFloat = 16
    public static let buttonFontSizeSm: CGFloat = 12
    public static let buttonFontSizeMd: CGFloat = 14
    public static let buttonFontSizeLg: CGFloat = 14
    public static let buttonFontWeight: Int = 500
    public static let buttonRadius: CGFloat = 6
    public static let buttonRadiusSm: CGFloat = 4
    public static let toolbarTitleSize: CGFloat = 15
    public static let panelTabHeight: CGFloat = 28
    public static let glassButtonSize: CGFloat = 34
    public static let segmentedHeight: CGFloat = 28
    public static let segmentedPadding: CGFloat = 2
    public static let segmentedPaddingX: CGFloat = 12
    public static let segmentedFontSize: CGFloat = 13
    public static let segmentedRadius: CGFloat = 6
    public static let fieldHeight: CGFloat = 32
    public static let fieldPaddingX: CGFloat = 10
    public static let fieldFontSize: CGFloat = 14
    public static let fieldRadius: CGFloat = 6
    public static let fieldActionSize: CGFloat = 20
    public static let composerRadius: CGFloat = 14
    public static let composerMinHeight: CGFloat = 44
    public static let composerThumbSize: CGFloat = 48
    public static let mentionHeight: CGFloat = 20
    public static let mentionPaddingX: CGFloat = 4
    public static let mentionRadius: CGFloat = 4
    public static let rowHeight: CGFloat = 36
    public static let rowPaddingX: CGFloat = 10
    public static let rowRadius: CGFloat = 8
    public static let rowGap: CGFloat = 2
    public static let rowIconSize: CGFloat = 20
    public static let switchWidth: CGFloat = 36
    public static let switchHeight: CGFloat = 20
    public static let cardPaddingX: CGFloat = 16
    public static let cardPaddingY: CGFloat = 12
    public static let cardRadius: CGFloat = 12
    public static let cardGap: CGFloat = 12
    public static let tagHeight: CGFloat = 20
    public static let tagPaddingX: CGFloat = 6
    public static let tagFontSize: CGFloat = 12
    public static let tagRadius: CGFloat = 4
    public static let codeHeaderHeight: CGFloat = 32
    public static let taskRowHeight: CGFloat = 28
    public static let taskGlyphSize: CGFloat = 16
    public static let emptyTitleSize: CGFloat = 24
    public static let emptyIconSize: CGFloat = 32
    public static let toastHeight: CGFloat = 36
    public static let bannerRadius: CGFloat = 10
    public static let menuItemHeight: CGFloat = 28
    public static let menuItemPaddingX: CGFloat = 8
    public static let menuFontSize: CGFloat = 14
    public static let menuPadding: CGFloat = 4
    public static let menuRadius: CGFloat = 8
    public static let menuOffset: CGFloat = 4
    public static let menuMinWidth: CGFloat = 160
    public static let sheetWidthSm: CGFloat = 360
    public static let sheetWidthMd: CGFloat = 480
    public static let sheetWidthLg: CGFloat = 720
    public static let sheetPadding: CGFloat = 20
    public static let sheetMargin: CGFloat = 32
    public static let sheetRadius: CGFloat = 12
    public static let popoverPadding: CGFloat = 12
    public static let tooltipHeight: CGFloat = 24
    public static let tooltipPaddingX: CGFloat = 8
    public static let tooltipFontSize: CGFloat = 12
    public static let tooltipRadius: CGFloat = 6
    public static let messageFontSize: CGFloat = 15
    public static let messageActionSize: CGFloat = 24
    public static let citeHeight: CGFloat = 16
    public static let diffLineHeight: CGFloat = 20
    public static let toolKeyWidth: CGFloat = 88
    public static let questionOptionHeight: CGFloat = 36
    public static let badgeSize: CGFloat = 16
    public static let checkSize: CGFloat = 16
    public static let sliderThumbSize: CGFloat = 16
    public static let tableRowHeight: CGFloat = 40
    public static let tableCellPaddingX: CGFloat = 12
    public static let commandInputHeight: CGFloat = 48
    public static let skeletonLineHeight: CGFloat = 12
    public static let artifactCardHeight: CGFloat = 56
    public static let artifactIconSize: CGFloat = 36
    public static let iconSizeSm: CGFloat = 14
    public static let iconSizeMd: CGFloat = 16
    public static let iconSizeLg: CGFloat = 20
    #else
    public static let gapInline: CGFloat = 6
    public static let gapTight: CGFloat = 8
    public static let gapStack: CGFloat = 8
    public static let gapField: CGFloat = 20
    public static let gapGroup: CGFloat = 20
    public static let pageMargin: CGFloat = 16
    public static let hitMin: CGFloat = 44
    public static let sidebarWidth: CGFloat = 320
    public static let sidebarWidthMin: CGFloat = 260
    public static let sidebarWidthMax: CGFloat = 400
    public static let paneWidth: CGFloat = 360
    public static let toolbarHeight: CGFloat = 44
    public static let gridGutter: CGFloat = 16
    public static let buttonHeightSm: CGFloat = 30
    public static let buttonHeightMd: CGFloat = 36
    public static let buttonHeightLg: CGFloat = 46
    public static let buttonPaddingXSm: CGFloat = 12
    public static let buttonPaddingXMd: CGFloat = 16
    public static let buttonPaddingXLg: CGFloat = 20
    public static let buttonFontSizeSm: CGFloat = 13
    public static let buttonFontSizeMd: CGFloat = 15
    public static let buttonFontSizeLg: CGFloat = 16
    public static let buttonFontWeight: Int = 600
    public static let buttonRadius: CGFloat = 999
    public static let buttonRadiusSm: CGFloat = 999
    public static let toolbarTitleSize: CGFloat = 17
    public static let panelTabHeight: CGFloat = 36
    public static let glassButtonSize: CGFloat = 44
    public static let segmentedHeight: CGFloat = 28
    public static let segmentedPadding: CGFloat = 2
    public static let segmentedPaddingX: CGFloat = 16
    public static let segmentedFontSize: CGFloat = 14
    public static let segmentedRadius: CGFloat = 999
    public static let fieldHeight: CGFloat = 44
    public static let fieldPaddingX: CGFloat = 12
    public static let fieldFontSize: CGFloat = 17
    public static let fieldRadius: CGFloat = 8
    public static let fieldActionSize: CGFloat = 32
    public static let composerRadius: CGFloat = 24
    public static let composerMinHeight: CGFloat = 44
    public static let composerThumbSize: CGFloat = 56
    public static let mentionHeight: CGFloat = 24
    public static let mentionPaddingX: CGFloat = 6
    public static let mentionRadius: CGFloat = 6
    public static let rowHeight: CGFloat = 44
    public static let rowPaddingX: CGFloat = 16
    public static let rowRadius: CGFloat = 10
    public static let rowGap: CGFloat = 0
    public static let rowIconSize: CGFloat = 28
    public static let switchWidth: CGFloat = 51
    public static let switchHeight: CGFloat = 31
    public static let cardPaddingX: CGFloat = 16
    public static let cardPaddingY: CGFloat = 14
    public static let cardRadius: CGFloat = 12
    public static let cardGap: CGFloat = 12
    public static let tagHeight: CGFloat = 22
    public static let tagPaddingX: CGFloat = 8
    public static let tagFontSize: CGFloat = 12
    public static let tagRadius: CGFloat = 999
    public static let codeHeaderHeight: CGFloat = 36
    public static let taskRowHeight: CGFloat = 44
    public static let taskGlyphSize: CGFloat = 20
    public static let emptyTitleSize: CGFloat = 20
    public static let emptyIconSize: CGFloat = 36
    public static let toastHeight: CGFloat = 40
    public static let bannerRadius: CGFloat = 12
    public static let menuItemHeight: CGFloat = 44
    public static let menuItemPaddingX: CGFloat = 10
    public static let menuFontSize: CGFloat = 17
    public static let menuPadding: CGFloat = 6
    public static let menuRadius: CGFloat = 12
    public static let menuOffset: CGFloat = 8
    public static let menuMinWidth: CGFloat = 220
    public static let sheetWidthSm: CGFloat = 360
    public static let sheetWidthMd: CGFloat = 540
    public static let sheetWidthLg: CGFloat = 720
    public static let sheetPadding: CGFloat = 20
    public static let sheetMargin: CGFloat = 8
    public static let sheetRadius: CGFloat = 24
    public static let popoverPadding: CGFloat = 16
    public static let tooltipHeight: CGFloat = 28
    public static let tooltipPaddingX: CGFloat = 10
    public static let tooltipFontSize: CGFloat = 13
    public static let tooltipRadius: CGFloat = 8
    public static let messageFontSize: CGFloat = 15
    public static let messageActionSize: CGFloat = 32
    public static let citeHeight: CGFloat = 18
    public static let diffLineHeight: CGFloat = 22
    public static let toolKeyWidth: CGFloat = 96
    public static let questionOptionHeight: CGFloat = 48
    public static let badgeSize: CGFloat = 18
    public static let checkSize: CGFloat = 22
    public static let sliderThumbSize: CGFloat = 24
    public static let tableRowHeight: CGFloat = 44
    public static let tableCellPaddingX: CGFloat = 16
    public static let commandInputHeight: CGFloat = 52
    public static let skeletonLineHeight: CGFloat = 14
    public static let artifactCardHeight: CGFloat = 64
    public static let artifactIconSize: CGFloat = 40
    public static let iconSizeSm: CGFloat = 17
    public static let iconSizeMd: CGFloat = 20
    public static let iconSizeLg: CGFloat = 24
    #endif
}

/// Typography roles. Uses Dynamic Type text styles on iOS.
public extension Font {
    /// Empty states, onboarding, primary page titles (serif). At most one per screen.
    static var deernovaDisplay: Font {
        #if os(macOS)
        .system(size: 26, weight: .semibold, design: .serif)
        #else
        .system(.largeTitle, design: .serif).weight(.semibold)
        #endif
    }
    /// Article titles, sheet titles (serif).
    static var deernovaTitle: Font {
        #if os(macOS)
        .system(size: 20, weight: .semibold, design: .serif)
        #else
        .system(.title3, design: .serif).weight(.semibold)
        #endif
    }
    /// Section headers, card titles, banner titles, list row titles.
    static var deernovaHeadline: Font {
        #if os(macOS)
        .system(size: 15, weight: .semibold)
        #else
        .headline
        #endif
    }
    /// UI body copy, AI replies, user messages, lists, forms.
    static var deernovaBody: Font {
        #if os(macOS)
        .system(size: 15)
        #else
        .body
        #endif
    }
    /// Long-form reading such as articles and docs (serif). Not used for AI replies.
    static var deernovaProse: Font {
        #if os(macOS)
        .system(size: 16, design: .serif)
        #else
        .system(.body, design: .serif)
        #endif
    }
    /// Helper text, sheet body copy, and model, permission, or context metadata in the Composer footer.
    static var deernovaCallout: Font {
        #if os(macOS)
        .system(size: 14)
        #else
        .callout
        #endif
    }
    /// Sidebar section headers, grouped list headers/footers, card summaries.
    static var deernovaFootnote: Font {
        #if os(macOS)
        .system(size: 13)
        #else
        .footnote
        #endif
    }
    /// Timestamps, counts, tags. Smallest text in the interface.
    static var deernovaCaption: Font {
        #if os(macOS)
        .system(size: 12)
        #else
        .caption
        #endif
    }
    /// Code blocks, commands, file paths, tabular aligned data.
    static var deernovaCode: Font {
        #if os(macOS)
        .system(size: 13, design: .monospaced)
        #else
        .system(.footnote, design: .monospaced)
        #endif
    }
}

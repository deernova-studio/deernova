# Code Blocks

Code, commands, or structured data with a header label and Copy action.

**Inputs**: code string, language, optional filename (replaces language).

## Sizes

<!-- tokens:code-block -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `code-header-height` | 32 | 36 | 36 | Code block header height. |
<!-- /tokens -->

- `surface-sunken`, `line` border, `radius-md`; `code-header-height` header (`caption` monospace `ink-tertiary` label + small plain Copy button toggling "Copied" for 1.5s at fixed width).
- `type-code`, `space-2` × `space-3` padding, horizontal scroll (`no-wrap`).
- Monochrome syntax (`>= 4.5:1`): bold `ink` keywords, `ink-secondary` strings, italic `ink-tertiary` comments.

## Web

```css
.dn-code { overflow: hidden; min-width: 0; border: var(--stroke-line) solid var(--line); border-radius: var(--radius-md); background: var(--surface-sunken); }
.dn-code-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--code-header-height);
  padding: 0 var(--space-1) 0 var(--space-3);
  border-bottom: var(--stroke-line) solid var(--line);
  color: var(--ink-tertiary);
  font: var(--weight-regular) var(--type-caption-size)/1 var(--font-mono);
}
.dn-code-header .dn-button { flex: none; margin-left: auto; }
/* Truncate long language names or file paths without pushing off Copy */
.dn-code-lang { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-code pre { margin: 0; padding: var(--space-2) var(--space-3); overflow-x: auto; color: var(--ink); font: var(--type-code); }
.dn-code code { font: inherit; }
.dn-code .tk-keyword { color: var(--ink); font-weight: var(--weight-semibold); }
.dn-code .tk-string { color: var(--ink-secondary); }
.dn-code .tk-comment { color: var(--ink-tertiary); font-style: italic; }
```

```html
<div class="dn-code">
  <div class="dn-code-header"><span class="dn-code-lang">swift</span><button class="dn-button is-plain is-sm" type="button"><svg class="dn-icon" aria-hidden="true"><use href="#dn-copy"/></svg>Copy</button></div>
  <pre><code><span class="tk-comment">// Count notes completed this week</span>
<span class="tk-keyword">let</span> done = notes.filter { $0.completedAt &gt;= start }
<span class="tk-keyword">print</span>(<span class="tk-string">"Completed \(done.count) this week"</span>)</code></pre>
</div>
```

## SwiftUI

```swift
VStack(alignment: .leading, spacing: 0) {
    HStack {
        Text(language).font(.caption.monospaced()).foregroundStyle(.inkTertiary)
        Spacer()
        Button(copied ? "Copied" : "Copy", systemImage: copied ? "checkmark" : "doc.on.doc") { copy() }
            .buttonStyle(.borderless).controlSize(.small)
    }
    .padding(.horizontal, Deernova.space3).frame(height: Deernova.codeHeaderHeight)
    Divider()
    ScrollView(.horizontal) {
        Text(highlighted)                 // Style with monochrome AttributedString
            .font(.deernovaCode)
            .textSelection(.enabled)
            .padding(.vertical, Deernova.space2).padding(.horizontal, Deernova.space3)
    }
}
.background(.surfaceSunken, in: .rect(cornerRadius: Deernova.radiusMd))
.overlay(RoundedRectangle(cornerRadius: Deernova.radiusMd).strokeBorder(.line, lineWidth: 1 / displayScale))
```

## Don'ts

- Use colorful syntax themes, drop shadows, or line wrapping.

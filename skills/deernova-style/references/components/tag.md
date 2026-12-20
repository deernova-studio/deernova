# Tag

Compact 1–4 word labels for status or category, placed beside titles or inside metadata.

**Provide**: text, tone (neutral / accent / success / warning / danger / info), and a dot for status tags.

## Sizes

<!-- tokens:tag -->
| Token | Desktop<br>Web App, macOS content area | Touch<br>iOS, iPadOS, Web Touch | Comfortable<br>Website & Docs | Usage |
| --- | --- | --- | --- | --- |
| `tag-height` | 20 | 22 | 24 | Tag height. |
| `tag-padding-x` | 6 | 8 | 10 | Horizontal tag padding. |
| `tag-font-size` | 12 | 12 | 12 | Tag font size. |
| `tag-radius` | 4 | Pill | Pill | Tag corner radius. |
<!-- /tokens -->

- Neutral: `fill-selected` background, `ink-secondary` text.
- Accent: `accent` background, `on-accent` text — reserved for sparse highlights like "New" or "Pro".
- Semantic tones: `-soft` background with matching tone text and dot (e.g., `success-soft` + `success`).
- Status tags always include a 5px dot and self-explanatory text; never rely on color alone.

## Web

```css
.dn-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  height: var(--tag-height);
  padding: 0 var(--tag-padding-x);
  border-radius: var(--tag-radius);
  background: var(--fill-selected);
  color: var(--ink-secondary);
  font: var(--weight-medium) var(--tag-font-size)/1 var(--font-sans);
  white-space: nowrap;
}
.dn-tag.is-accent { background: var(--accent); color: var(--on-accent); }
.dn-tag.is-success { background: var(--success-soft); color: var(--success); }
.dn-tag.is-warning { background: var(--warning-soft); color: var(--warning); }
.dn-tag.is-danger { background: var(--danger-soft); color: var(--danger); }
.dn-tag.is-info { background: var(--info-soft); color: var(--info); }
.dn-tag > .dn-dot { flex: none; width: 5px; height: 5px; border-radius: var(--radius-full); background: currentColor; }
```

```html
<div class="dn-row">
  <span class="dn-tag">Draft</span>
  <span class="dn-tag is-accent">New</span>
  <span class="dn-tag is-success"><span class="dn-dot"></span>Synced</span>
  <span class="dn-tag is-warning"><span class="dn-dot"></span>Expiring soon</span>
  <span class="dn-tag is-danger"><span class="dn-dot"></span>Sync failed</span>
  <span class="dn-tag is-info">Beta</span>
</div>
```

## SwiftUI

```swift
struct Tag: View {
    var text: LocalizedStringKey
    var tone: Color = .inkSecondary
    var background: Color = .fillSelected
    var showsDot = false

    var body: some View {
        HStack(spacing: Deernova.space1) {
            if showsDot { Circle().frame(width: 5, height: 5) }
            Text(text)
        }
        .font(.system(size: Deernova.tagFontSize, weight: .medium))
        .foregroundStyle(tone)
        .padding(.horizontal, Deernova.tagPaddingX)
        .frame(height: Deernova.tagHeight)
        .background(background, in: .rect(cornerRadius: min(Deernova.tagRadius, Deernova.tagHeight / 2)))
    }
}

Tag(text: "Synced", tone: .success, background: .successSoft, showsDot: true)
```

## Don'ts

- Use tags as interactive buttons.
- Stack more than three tags in one row.
- Overuse accent tags, which compete visually with primary buttons.

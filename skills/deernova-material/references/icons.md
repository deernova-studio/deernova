# Icons

`@deernova/material/icons`: 24×24 grid, 1.75 stroke, round caps/joins, no fill, `currentColor`. Sizing and colors live in [Iconography](../../deernova-style/references/foundations/iconography.md).

## Which Set

- **Web:** `@deernova/material/icons` only.
- **Native:** SF Symbols from the catalog below; export "Custom symbol" SVGs to Asset Catalog (text fallback until exported).
- `thinking` matches the settled `thinking` loader ([Loaders](loaders.md)).

## Naming & Selection

- One meaning per icon: `trash`, `close`, `chevron-down`.
- Fixed status icons: `success`, `warning`, `error`, `info` (filled SF Symbols on native; stroke on Web).
- `waiting` for confirmation prompts (never a loader); `skipped` for skipped steps.
- Stop: `stop` cancels current reply (Composer); `stop-circle` ends session/task/agent; `pause` can resume.
- Never use stars/wands/sparkles for AI; use the AI group below.

## Icon List

<!-- tokens:icons -->
**Navigation**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `sidebar` | Toggle sidebar | `sidebar.left` |
| `new-chat` | New chat | `square.and.pencil` |
| `search` | Search | `magnifyingglass` |
| `home` | Home | `house` |
| `folder` | Folder | `folder` |
| `history` | History | `clock.arrow.circlepath` |
| `settings` | Settings | `gearshape` |
| `more` | More | `ellipsis` |
| `back` | Back | `chevron.backward` |
| `close` | Close | `xmark` |

**Direction & Expand**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `chevron-down` | Down | `chevron.down` |
| `chevron-right` | Right | `chevron.right` |
| `chevron-up` | Up | `chevron.up` |
| `expand` | Expand | `arrow.up.left.and.arrow.down.right` |
| `collapse` | Collapse | `arrow.down.right.and.arrow.up.left` |
| `external` | Open in new window | `arrow.up.right.square` |
| `chevron-left` | Left | `chevron.left` |
| `arrow-down` | Down arrow | `arrow.down` |
| `arrow-right` | Right arrow | `arrow.right` |

**Actions**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `plus` | Add | `plus` |
| `copy` | Copy | `doc.on.doc` |
| `check` | Done | `checkmark` |
| `edit` | Edit | `pencil` |
| `trash` | Delete | `trash` |
| `undo` | Undo | `arrow.uturn.backward` |
| `download` | Download | `arrow.down.to.line` |
| `upload` | Upload | `arrow.up.to.line` |
| `share` | Share | `square.and.arrow.up` |
| `link` | Link | `link` |
| `pin` | Pin | `pin` |
| `filter` | Filter | `line.3.horizontal.decrease` |
| `eye` | Show | `eye` |
| `eye-off` | Hide | `eye.slash` |
| `minus` | Minus | `minus` |
| `options` | Options | `slider.horizontal.3` |
| `star` | Favorite | `star` |

**Content & Files**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `file` | File | `doc` |
| `document` | Document | `doc.text` |
| `image` | Image | `photo` |
| `code` | Code | `chevron.left.forwardslash.chevron.right` |
| `table` | Table | `tablecells` |
| `attach` | Attachment | `paperclip` |
| `web` | Web | `globe` |
| `terminal` | Terminal | `apple.terminal` |
| `list` | List | `list.bullet` |
| `chat` | Chat | `bubble.left` |
| `mail` | Mail | `envelope` |
| `changes` | Changes | `plus.forwardslash.minus` |

**AI**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `thinking` | Thinking | Custom symbol |
| `tool` | Tool call | `wrench.adjustable` |
| `delegate` | Delegate | Custom symbol |
| `model` | Model | `cube` |
| `context` | Context | Custom symbol |
| `permission` | Permission | `checkmark.shield` |
| `artifact` | Artifact | `macwindow` |
| `mention` | @ Mention | `at` |
| `command` | / Command | Custom symbol |
| `voice` | Voice | `mic` |
| `send` | Send | `arrow.up` |
| `stop` | Stop generating | `stop` |
| `stop-circle` | End session | `stop.circle` |
| `regenerate` | Regenerate | `arrow.clockwise` |
| `branch` | Branch | `arrow.triangle.branch` |
| `question` | Ask | `questionmark.circle` |

**Feedback & Status**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `success` | Success | `checkmark.circle.fill` |
| `warning` | Warning | `exclamationmark.triangle.fill` |
| `error` | Error | `xmark.circle.fill` |
| `info` | Info | `info.circle.fill` |
| `waiting` | Waiting for confirmation | `pause.circle` |
| `skipped` | Skipped | `nosign` |
| `bell` | Notifications | `bell` |
| `thumbs-up` | Thumbs up | `hand.thumbsup` |
| `thumbs-down` | Thumbs down | `hand.thumbsdown` |
| `user` | User | `person` |
| `pause` | Pause | `pause` |
| `cloud` | Sync | `icloud` |

**Social & Media**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `heart` | Like | `heart` |
| `repost` | Repost | `arrow.2.squarepath` |
| `bookmark` | Bookmark | `bookmark` |
| `play` | Play | `play` |
| `volume` | Sound on | `speaker.wave.2` |
| `mute` | Mute | `speaker.slash` |

**Work**

| Name | Purpose | SF Symbols |
| --- | --- | --- |
| `calendar` | Calendar | `calendar` |
| `board` | Board | `square.split.3x1` |
| `team` | Members | `person.2` |
| `card` | Payment method | `creditcard` |
| `receipt` | Invoice | `doc.text` |
| `grip` | Drag | `line.3.horizontal` |
| `comment` | Comment | `text.bubble` |
| `template` | Template | `rectangle.3.group` |
<!-- /tokens -->

## Web

```sh
npm install @deernova/material
```

Inline `@deernova/material/icons/sprite.svg` once and reference `#dn-<name>`:

```html
<svg class="dn-icon" aria-hidden="true"><use href="#dn-search"/></svg>
```

Or use `svg()` (pass `label` only for icon-only buttons):

```js
import { svg } from '@deernova/material/icons';
button.innerHTML = svg('send', { label: 'Send' });
```

Single SVGs: `@deernova/material/icons/svg/<name>.svg`. Single-file HTML: inline used `<symbol>`s. `.dn-icon` sets size/stroke; omit `width` and `stroke`.

## SwiftUI

```swift
Image(systemName: "magnifyingglass")                    // With label
Button("Search", systemImage: "magnifyingglass") { }    // Icon-only
    .labelStyle(.iconOnly)
```

Copy SF Symbol names verbatim; export custom symbols to Asset Catalog as `Image("thinking")`.

## Adding Icons

See `@deernova/material` README: 24×24 grid, basic shapes, no color/stroke attributes, register in `icons.json`.

## Don'ts

- Mix icon libraries, hand-draw paths, or use emoji.
- Hardcode SVG color, size, or stroke.
- Add colored backing tiles or circles.

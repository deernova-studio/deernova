# Loaders

`@deernova/material/loaders`: tapered `currentColor` stroke along a mathematical curve over a faint track (24×24, 1.75 stroke, matching [Icons](icons.md)). Placement and sizing live in [Skeleton](../../deernova-style/references/components/skeleton.md).

## Seven Loaders

| Name | Meaning | Curve | Cycle | Settled |
| --- | --- | --- | --- | --- |
| `thinking` | Thinking | 3-petal rose `r = cos 3θ` (`\|cos 3θ\|^0.6`) | 5.2s | `thinking` icon |
| `deep-thinking` | Deep thinking | 5-petal rose `r = cos 5θ` | 7.6s | `thinking` icon + time |
| `searching` | Web/code/KB search | Archimedean spiral (out 2 turns, back) | 3.6s | Step result |
| `reading` | Reading files/pages | 3-line scan | 3.2s | Step result |
| `writing` | Writing/artifacts | 3 cursive trochoid loops, rewind | 3.6s | Step result |
| `working` | Tools/scripts/services | `∞` (1:2 Lissajous) | 3.0s | Step result |
| `spinner` | Buttons/lists/reconnect | Circle | 0.9s | Disappears |

## Rules

- **Curves = AI work.** Non-`spinner` curves appear only in the active status row (max 1/screen); buttons, lists, sidebars, and page loads use `spinner`.
- **Static when waiting.** Show `waiting` icon—never a loader—for user confirmation.
- **Settle via `stop()`.** Call `stop()` (or add `done` on `<dn-loader>`) to fill over 240ms into the icon.
- **Accessible status.** Hide loader; put status text in `role="status"`.
- **Reduced motion:** Curves render static; `spinner` slows to 2.4s/rev (built in).

## Web

```sh
npm install @deernova/material
```

Register once via `defineLoaderElement()`, then add `done` to settle:

```js
import { defineLoaderElement } from '@deernova/material/loaders';
defineLoaderElement();
```

```html
<div class="dn-running" role="status"><dn-loader name="thinking"></dn-loader>Thinking</div>
```

Manual control via `createLoader`:

```js
import { createLoader } from '@deernova/material/loaders';

const loader = createLoader(slot, 'thinking');
loader.stop();                    // Settle into thinking icon
loader.stop({ settle: false });   // Stop immediately
loader.destroy();                 // Remove
```

Default `icon-size-md` (override with `--loader-size`). `requestAnimationFrame` pauses when hidden.

## SwiftUI

Use `ProgressView()` for standard loads. For AI curves, draw in `TimelineView(.animation)` + `Canvas` (static full path when reduced motion is on) against `curvePath(name)` and `strokeAt(name, head)`.

## Don'ts

- Hand-write spinners, or show two curve loaders on screen.
- Use non-`spinner` curves in buttons, lists, or page loads.
- Animate while awaiting user confirmation.
- Tint loaders directly (`brand` color comes from `deernova-style`).

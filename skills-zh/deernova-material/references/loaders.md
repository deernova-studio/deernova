# 加载动效

`@deernova/material/loaders`：渐细 `currentColor` 笔触沿曲线运动（24×24、1.75，同[图标](icons.md)）。位置尺寸见[加载状态](../../deernova-style/references/components/skeleton.md)。

## 七种动效

| 名字 | 表示 | 曲线 | 周期 | 停下后 |
| --- | --- | --- | --- | --- |
| `thinking` | 思考 | 三瓣玫瑰线 r = cos 3θ（\|cos 3θ\|^0.6） | 5.2s | `thinking` 图标 |
| `deep-thinking` | 深度思考 | 五瓣玫瑰线 r = cos 5θ | 7.6s | `thinking` + 耗时 |
| `searching` | 搜索 | 阿基米德螺线（两圈收回） | 3.6s | 步骤结果 |
| `reading` | 读文件/网页 | 三行往返 | 3.2s | 步骤结果 |
| `writing` | 写入/产物 | 三圈摆线后倒回 | 3.6s | 步骤结果 |
| `working` | 工具/服务 | ∞（1:2 利萨如） | 3s | 步骤结果 |
| `spinner` | 通用加载 | 圆 | 0.9s | 消失 |

## 规则

- **曲线只表 AI 工作。** 除 `spinner` 外仅用于状态行（同屏最多 1 个）；其余加载用 `spinner`。
- **等待不动。** 等确认用静态 `waiting` 图标。
- **用 `stop()` 停下。** 结束调 `stop()`（或 `<dn-loader done>`），240ms 补满停在图标。
- **读屏读文字。** 动效隐藏，状态放 `role="status"` 内。
- **减弱动态：** 曲线静止，`spinner` 放慢至 2.4s（内置）。

## Web

```sh
npm install @deernova/material
```

调用一次 `defineLoaderElement()`，加 `done` 停下：

```js
import { defineLoaderElement } from '@deernova/material/loaders';
defineLoaderElement();
```

```html
<div class="dn-running" role="status"><dn-loader name="thinking"></dn-loader>正在思考</div>
```

手动控制用 `createLoader`：

```js
import { createLoader } from '@deernova/material/loaders';

const loader = createLoader(slot, 'thinking');
loader.stop();                    // 补满停在 thinking 图标
loader.stop({ settle: false });   // 直接停
loader.destroy();                 // 移除
```

默认 `icon-size-md`（可用 `--loader-size` 改）。隐藏页面暂停 `requestAnimationFrame`。

## SwiftUI

通用用 `ProgressView()`；曲线用 `TimelineView(.animation)` + `Canvas`（减弱动态画全路径），对照 `curvePath(name)` 与 `strokeAt(name, head)`。

## 不要

- 自写转圈，或同屏两个曲线动效。
- 按钮/列表/页面加载用 `spinner` 外曲线。
- 等确认时放动效。
- 直接涂色（状态行 `brand` 由 style 控制）。

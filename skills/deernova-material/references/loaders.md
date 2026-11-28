# 加载动效

`@deernova/material/loaders`：一笔单色的线沿着数学曲线走，尾巴逐渐变细，后面是很淡的完整曲线。网格和描边与[图标](icons.md)相同（24×24、1.75），颜色跟随文字。在界面上什么时候显示加载状态、放在哪里、多大，见 style 的[加载状态](../../deernova-style/references/components/skeleton.md)。

## 七种动效

| 名字 | 表示 | 曲线 | 一圈 | 停下后 |
| --- | --- | --- | --- | --- |
| `thinking` | AI 正在思考 | 三瓣玫瑰线 r = cos 3θ，花瓣加宽（\|cos 3θ\|^0.6） | 5.2 秒 | 落成 `thinking` 图标，就是「已思考 12 秒」前面那个图标 |
| `deep-thinking` | AI 在深度思考模式下思考 | 五瓣玫瑰线 r = cos 5θ | 7.6 秒 | 换成 `thinking` 图标和「已深度思考 2 分钟」 |
| `searching` | AI 正在联网搜索、在代码库或知识库里查找 | 阿基米德螺线，向外两圈再收回 | 3.6 秒 | 换成步骤结果 |
| `reading` | AI 正在读取文件、网页或附件 | 三行来回 | 3.2 秒 | 换成步骤结果 |
| `writing` | AI 正在写入或修改文件、生成产物 | 三个相连的草写圈（摆线），写完倒回 | 3.6 秒 | 换成步骤结果 |
| `working` | AI 正在运行其他工具：命令、脚本、外部服务 | ∞（1:2 利萨如曲线） | 3 秒 | 换成步骤结果 |
| `spinner` | 其他所有加载：按钮里、正在进行的步骤和任务、侧边栏会话、远程搜索、重新连接 | 圆 | 0.9 秒 | 消失 |

## 规则

- **曲线只表示 AI 在工作。** 除 `spinner` 以外的曲线只出现在对话末尾的运行状态行，同一屏最多一个；按钮、列表、侧边栏和普通页面加载都用 `spinner`。
- **等待用户时不动。** 等待确认、等待回答时不放动效，显示 `waiting` 图标。
- **停下要用 `stop()`。** 思考结束时调用 `stop()`（或给 `<dn-loader>` 加 `done` 属性），线在 240ms 内补满曲线、粗细变均匀，停在图标上；不要直接删掉动效再放一个图标。
- **读屏读文字，不读动效。** 动效对读屏隐藏，状态写在旁边的文字里（「正在思考」），放在 `role="status"` 的容器中。
- **减弱动态效果**：曲线类动效直接显示静止的完整曲线，`spinner` 放慢到 2.4 秒一圈。包里已经处理。

## Web

```sh
npm install @deernova/material
```

自定义元素：项目里调用一次 `defineLoaderElement()`，之后直接写标签，加上 `done` 属性时停下：

```js
import { defineLoaderElement } from '@deernova/material/loaders';
defineLoaderElement();
```

```html
<div class="dn-running" role="status"><dn-loader name="thinking"></dn-loader>正在思考</div>
```

需要手动控制时用 `createLoader`，它返回 `stop()` 和 `destroy()`：

```js
import { createLoader } from '@deernova/material/loaders';

const loader = createLoader(slot, 'thinking');
loader.stop();                    // 思考结束：补满曲线，停在 thinking 图标上
loader.stop({ settle: false });   // 不要过渡，直接停
loader.destroy();                 // 移除
```

尺寸默认 `icon-size-md`，用 `--loader-size` 改；对应的 CSS 在 style 的加载状态里。页面不可见时浏览器会暂停 `requestAnimationFrame`，不耗电。

## SwiftUI

普通加载用系统的 `ProgressView()`。曲线动效没有系统对应，用 `TimelineView(.animation)` 加 `Canvas`，按上表的曲线和周期画：一段沿曲线前进的线，尾部逐渐变细，后面是很淡的完整曲线。包里的 `curvePath(name)` 返回完整曲线的 SVG 路径，`strokeAt(name, head)` 返回某一时刻的线段，可以拿来对照。减弱动态效果时画静止的完整曲线。

## 不要

- 自己写转圈或进度动画；同一屏放两个曲线动效。
- 在按钮、列表或页面加载里用 `spinner` 以外的曲线。
- 等待用户确认时还放着动效。
- 把动效涂成彩色；运行状态行里的朱砂 `brand` 由 style 决定，动效本身只继承文字颜色。

# 无障碍

## 对比度

- 文字 token 在指定纸面 >= 4.5:1，双主题已验算（`npm test`）。
- 描边控件边界 >= 3:1；普通输入框靠标签、底色与输入识别，不加深色框。
- 按纸面配对校验，勿假定全达标。

## 只给读屏的文字

操作列表头、纯图标补充说明用 `.sr-only` 隐藏：

```css
.sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
```

## 点击区域

命中区 >= `hit-min`（桌面 24，触控 44），透明补足，**不加大可见控件**：

- **Web**：`position: relative` + `::before` 撑到 `max(100%, var(--hit-min))`，禁给有底色元素加 padding（[按钮](../components/button.md)）。
- **SwiftUI**：`.buttonStyle()` 后加 `.padding()` + `.contentShape(.rect)`。
- 相邻命中区不重叠。

## 字号与缩放

- iOS 支持最大动态字体不截断：允许换行，或用 `ViewThatFits` 转竖排。
- Web 200% 缩放时长中英文与空数据不溢出、不重叠。

## 其他

- 纯图标按钮须有标签；[tooltip](../components/tooltip.md) 聚焦显示、Esc 关闭、悬停不消失。
- 颜色信息必配图标或文字。
- 键盘走通：Tab 顺畅、Esc 关弹层、聚焦滚入视野、聚焦无焦点环与外观变化（[交互状态](states.md)）、方向键选中项铺 `fill-hover`、悬停操作 Tab 可见。
- 「减弱动态效果」仅淡入淡出；「降低透明度」玻璃换实色纸面。

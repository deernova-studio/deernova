---
name: deernova-material
description: Deernova 素材包 @deernova/material：线性图标（@deernova/material/icons，对应 SF Symbols）、AI 加载动效（@deernova/material/loaders：思考、搜索、读取、写入、工具与通用加载）及 logo（@deernova/material/logos：AI、应用、文件类型，含浅色、深色与单色 SVG）。放置或新增图标、加载动效与 logo 时使用；尺寸、颜色和位置以 deernova-style 为准。
---

# Deernova 素材

界面上的图标、加载动效和 logo。本 skill 管名单、引用与新增；尺寸、颜色与摆放以 `deernova-style` 为准。

## 和 deernova-style 的分工

- style 管尺寸（`icon-size-*`）、颜色、加载时机与组件槽位；material 管名单、npm 包、引用写法与增补。
- 两者同装。尺寸描边变量和 `.dn-icon` 在 style 的 `tokens.css` 与[图标](../deernova-style/references/foundations/iconography.md)里，这里不定义新变量；冲突以 style 为准。

## 素材

| 素材 | 引用 | 读 |
| --- | --- | --- |
| 图标 | `@deernova/material/icons` | [图标](references/icons.md)：名单、SF Symbols、Web/SwiftUI |
| 加载动效 | `@deernova/material/loaders` | [加载动效](references/loaders.md)：七种曲线、`stop()`、Web/SwiftUI |
| Logo | `@deernova/material/logos/<套>/<id>.svg` | [Logo](references/logos.md)：AI/应用/文件套、版本、全部 id |

`npx @deernova/material install` 装 skill，`npm install @deernova/material` 装素材；单文件 HTML 内联所需 SVG；SwiftUI 用 SF Symbols、曲线公式与 Asset Catalog。

## 总则

1. **只用包里的。** 不混用其他图标库、不手画路径、不自写转圈、不另找 logo；缺项按 README 加进包里。
2. **一意一图。** 删除 = `trash`、关闭 = `close`；AI 动作匹配对应加载动效。
3. **跟随文字色。** 图标、动效、单色 logo 用 `currentColor`；彩色 logo 仅用于一眼认出品牌。
4. **不当装饰。** 不加底块、光晕或圆框，不填空白；不用 emoji、星星或魔法棒表示 AI。

## 工作流程

1. 看项目：Web 装 `@deernova/material`，SwiftUI 用 SF Symbols。
2. 按参考名单照抄 id。
3. 按 style 设 `icon-size-*` 与文字色。
4. 查名单、纯图标标签、logo 替代文字、浅/深色主题及减弱动态效果。

## 不要

- 混用图标库、手画 SVG 路径或用 emoji。
- 按钮/列表/页面加载用 `spinner` 以外曲线；思考结束不调 `stop()` 直接删动效。
- 用 `<img>` 引单色 logo（会变黑），或改 logo 比例与颜色。

## 版本与更新

`manifest.json` 记版本与哈希；运行 `npx @deernova/material@latest update` 更新。勿直接修改安装文件，源文件在 `skills-zh/deernova-material/`。

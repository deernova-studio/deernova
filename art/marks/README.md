# 产品图标原图

这里是确认过的原图，不进网站构建。网站只用缩小后的版本：图标在页面上最大约 28px，256px 已经够用，原图有将近 1MB。

| 原图 | 网站用的文件 | 用在 |
| --- | --- | --- |
| `deernova-style-icon.png`（1254×1254） | `apps/website/assets/deernova-style-icon.webp`（256px） | 各页顶栏和产品菜单里的 Style、Page、Material 图标，页面里把亮度转成遮罩 |
| `handy-pick-icon.png`（1024×1024） | `apps/website/assets/handy-pick-icon.webp`（256px） | 产品菜单里的 HandyPick 图标 |
| `deernova-studio-icon.png`（460×460） | `apps/website/assets/deernova-studio-icon.png`（180px） | 添加到 iPhone 主屏幕时的图标 |

原图改了以后重新生成：

```bash
cwebp -q 90 -resize 256 256 art/marks/deernova-style-icon.png -o apps/website/assets/deernova-style-icon.webp
cwebp -q 90 -resize 256 256 art/marks/handy-pick-icon.png -o apps/website/assets/handy-pick-icon.webp
sips -s format png -Z 180 art/marks/deernova-studio-icon.png --out apps/website/assets/deernova-studio-icon.png
```

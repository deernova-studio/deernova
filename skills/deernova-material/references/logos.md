# Logo

`@deernova/material/logos`：AI 模型与 AI 产品一套，常用应用与公司一套，文件类型一套。品牌 logo 是各公司的商标，只用来指代对应的产品；文件类型是 Deernova 自己画的，表示文件的格式。

## 什么时候用

用在需要指出「这是哪家的产品」的地方：

- 模型选择器、模型设置里的每个模型；
- 工具与连接、导入来源、分享目标里的第三方应用；
- 用第三方账号登录的按钮；
- 官网上「支持的模型」「可以连接的应用」；
- 附件、文件列表、产物卡片和审批里的文件：用文件类型，见下面的[文件类型](#文件类型)。

不用 logo 的地方：表示一个功能（用[图标](icons.md)）、装饰和填空、Deernova 自己（用自己的字标）。

## 用哪个文件

每个 logo 有三个 SVG，在 `logos/<套>/` 下，套是 `ai`、`app` 或 `file`：

| 文件 | 用在 |
| --- | --- |
| `<id>.svg` | 单色，`fill="currentColor"`，颜色跟随文字。**默认用它**：模型选择器、设置页、列表、菜单里都用单色 |
| `<id>-light.svg` | 浅色背景。有彩色版、并且在浅色纸面上看得清时是彩色，否则是墨色（#171717）单色 |
| `<id>-dark.svg` | 深色背景。规则同上，单色是 #ededed |

彩色版只给需要一眼认出品牌的地方：官网的支持列表、第三方登录按钮（对方的品牌规范要求时）。同一组里要么全用单色，要么全用彩色，不混排。

## 文件类型

`logos/file/` 里的文件类型 logo 是一张右上角裁掉一角的纸（和 `file` 图标同一个外形），上面写着格式：彩色版是格式颜色的色块加白字，单色版直接写在纸上。

- **按扩展名选。** 名单里「指代」一栏写了每个对应哪些扩展名，比如 `.pptx` 用 `ppt`、`.yaml` 用 `json`、`.py` 用 `code`；名单里没有的格式用 `file`，不要自己拼字母。
- **最小 `icon-size-md`。** 字母在更小的尺寸上看不清；按钮、标签这类 `icon-size-sm` 的位置继续用 `file`、`image` 图标。
- **单色还是彩色。** 附件条、文件列表、审批里的文件行默认用单色，和旁边的图标一致；产物卡片、文件网格这类要一眼分清格式的地方用彩色。同一组里不混排。
- **不代表应用。** `ppt` 表示一个演示文稿文件，不表示 PowerPoint 这个应用；要指代应用本身时用 `app` 套里的 logo。
- 文件名旁边已经写了扩展名时，logo 对读屏隐藏；只有 logo 时，替代文字写格式（「PDF 文件」）。

## 尺寸和摆放

- 和同一位置的图标一样大：列表行、菜单项、侧边栏里 `icon-size-md`，按钮里 `icon-size-sm`；连接详情页、卡片的标题旁 `icon-size-lg`。
- 放在图标的位置上，和文字按中线对齐，见 style 的[图标](../../deernova-style/references/foundations/iconography.md)。
- 不加底块、圆框或阴影。本身就是圆角方块的应用图标保持原样。
- 单色版继承文字颜色，和旁边的图标一样是 `ink-secondary`，选中时 `ink`。

## 无障碍

每个 SVG 都带 `<title>`，就是 logo 的名字。旁边已经写了名字时，logo 对读屏隐藏（`aria-hidden="true"` 或 `alt=""`）；只有 logo 时，替代文字写名字（「Claude」），不写「Claude 的 logo」。

## Web

```sh
npm install @deernova/material
```

单色版要跟随文字颜色，就不能用 `<img>`（`<img>` 里的 `currentColor` 是黑色）。把 SVG 内联进页面，或者用 CSS 遮罩：

```css
.dn-logo {
  display: inline-block;
  flex: none;
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  background: currentColor;
  mask: var(--logo) center / contain no-repeat;
}
```

```html
<span class="dn-logo" style="--logo: url(node_modules/@deernova/material/logos/ai/claude.svg)" aria-hidden="true"></span>Claude
```

彩色版按主题换文件，用 `<picture>`：

```html
<picture>
  <source srcset="node_modules/@deernova/material/logos/app/google-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="node_modules/@deernova/material/logos/app/google-light.svg" alt="Google" width="24" height="24">
</picture>
```

应用里能手动切换主题时，按根元素的主题属性换文件，不只看系统设置。

## SwiftUI

把 SVG 放进 Asset Catalog，勾上 Preserve Vector Data：

- 单色版单独一个 image set，Render As 选 Template Image，用 `.foregroundStyle(.secondary)` 着色，和 SF Symbol 一样跟随颜色。
- 彩色版把 `-light.svg` 和 `-dark.svg` 放进同一个 image set 的 Any 和 Dark 两个外观里，系统按主题切换。

```swift
Label { Text("Claude") } icon: { Image("claude").resizable().scaledToFit().frame(width: Deernova.iconSizeMd, height: Deernova.iconSizeMd) }
```

## Logo 名单

`id` 就是文件名。「指代」一栏写了这个 logo 还代表哪些产品；比如模型选择器里的 GPT 和 ChatGPT 都用 `openai`。

<!-- tokens:logos -->
### AI logo（`logos/ai/`）

**海外模型与公司**

| id | 名字 | 指代 |
| --- | --- | --- |
| `openai` | OpenAI | GPT、ChatGPT、o 系列 |
| `anthropic` | Anthropic |  |
| `claude` | Claude |  |
| `gemini` | Gemini |  |
| `gemma` | Gemma |  |
| `deepmind` | Google DeepMind |  |
| `grok` | Grok |  |
| `xai` | xAI |  |
| `copilot` | Microsoft Copilot |  |
| `mistral` | Mistral AI |  |
| `cohere` | Cohere | Command |
| `perplexity` | Perplexity |  |
| `nvidia` | NVIDIA | Nemotron |
| `huggingface` | Hugging Face |  |

**国内模型与公司**

| id | 名字 | 指代 |
| --- | --- | --- |
| `deepseek` | DeepSeek |  |
| `qwen` | 通义千问 | Qwen |
| `alibabacloud` | 阿里云 |  |
| `bailian` | 阿里云百炼 |  |
| `modelscope` | 魔搭 ModelScope |  |
| `kimi` | Kimi |  |
| `moonshot` | 月之暗面 |  |
| `zhipu` | 智谱 |  |
| `chatglm` | ChatGLM | GLM |
| `qingyan` | 智谱清言 |  |
| `doubao` | 豆包 |  |
| `volcengine` | 火山引擎 |  |
| `hunyuan` | 腾讯混元 |  |
| `yuanbao` | 腾讯元宝 |  |
| `wenxin` | 文心 | ERNIE |
| `spark` | 讯飞星火 |  |
| `minimax` | MiniMax |  |
| `stepfun` | 阶跃星辰 | Step |
| `baichuan` | 百川智能 |  |
| `yi` | 零一万物 | Yi |
| `internlm` | 书生 | InternLM |
| `sensenova` | 商汤日日新 |  |
| `tiangong` | 天工 |  |
| `xiaomimimo` | 小米 MiMo |  |

**图像、视频与声音**

| id | 名字 | 指代 |
| --- | --- | --- |
| `sora` | Sora |  |
| `dalle` | DALL·E |  |
| `midjourney` | Midjourney |  |
| `flux` | FLUX |  |
| `stability` | Stability AI |  |
| `ideogram` | Ideogram |  |
| `runway` | Runway |  |
| `pika` | Pika |  |
| `kling` | 可灵 |  |
| `jimeng` | 即梦 |  |
| `hailuo` | 海螺 |  |
| `vidu` | Vidu |  |
| `suno` | Suno |  |
| `elevenlabs` | ElevenLabs |  |

**编程与智能体**

| id | 名字 | 指代 |
| --- | --- | --- |
| `claude-code` | Claude Code |  |
| `codex` | Codex |  |
| `gemini-cli` | Gemini CLI |  |
| `cursor` | Cursor |  |
| `windsurf` | Windsurf |  |
| `github-copilot` | GitHub Copilot |  |
| `cline` | Cline |  |
| `trae` | Trae |  |
| `qoder` | Qoder |  |
| `kiro` | Kiro |  |
| `v0` | v0 |  |
| `lovable` | Lovable |  |
| `devin` | Devin |  |
| `manus` | Manus |  |
| `dify` | Dify |  |
| `coze` | 扣子 | Coze |
| `n8n` | n8n |  |
| `langchain` | LangChain |  |
| `llamaindex` | LlamaIndex |  |
| `mcp` | MCP | Model Context Protocol |

**平台与本地运行**

| id | 名字 | 指代 |
| --- | --- | --- |
| `openrouter` | OpenRouter |  |
| `siliconcloud` | 硅基流动 | SiliconCloud |
| `groq` | Groq |  |
| `together` | Together AI |  |
| `fireworks` | Fireworks AI |  |
| `replicate` | Replicate |  |
| `cloudflare` | Cloudflare |  |
| `aws` | AWS |  |
| `bedrock` | Amazon Bedrock |  |
| `azure` | Azure |  |
| `vertexai` | Vertex AI |  |
| `ollama` | Ollama |  |
| `lmstudio` | LM Studio |  |
| `openwebui` | Open WebUI |  |
| `cherrystudio` | Cherry Studio |  |

### App logo（`logos/app/`）

**海外常用应用**

| id | 名字 | 指代 |
| --- | --- | --- |
| `google` | Google |  |
| `gmail` | Gmail |  |
| `chrome` | Chrome |  |
| `google-drive` | Google Drive |  |
| `google-maps` | Google Maps |  |
| `youtube` | YouTube |  |
| `apple` | Apple |  |
| `app-store` | App Store |  |
| `safari` | Safari |  |
| `icloud` | iCloud |  |
| `microsoft` | Microsoft |  |
| `meta` | Meta |  |
| `facebook` | Facebook |  |
| `instagram` | Instagram |  |
| `whatsapp` | WhatsApp |  |
| `messenger` | Messenger |  |
| `threads` | Threads |  |
| `x` | X | Twitter |
| `telegram` | Telegram |  |
| `discord` | Discord |  |
| `reddit` | Reddit |  |
| `pinterest` | Pinterest |  |
| `tiktok` | TikTok | 抖音 |
| `snapchat` | Snapchat |  |
| `spotify` | Spotify |  |
| `netflix` | Netflix |  |
| `twitch` | Twitch |  |
| `paypal` | PayPal |  |
| `airbnb` | Airbnb |  |
| `uber` | Uber |  |
| `wikipedia` | Wikipedia |  |
| `firefox` | Firefox |  |
| `medium` | Medium |  |
| `amazon` | Amazon |  |
| `linkedin` | LinkedIn |  |
| `canva` | Canva | Canva 可画 |

**办公与开发**

| id | 名字 | 指代 |
| --- | --- | --- |
| `slack` | Slack |  |
| `zoom` | Zoom |  |
| `microsoft-teams` | Microsoft Teams |  |
| `vscode` | Visual Studio Code |  |
| `notion` | Notion |  |
| `figma` | Figma |  |
| `github` | GitHub |  |
| `gitlab` | GitLab |  |
| `linear` | Linear |  |
| `jira` | Jira |  |
| `trello` | Trello |  |
| `obsidian` | Obsidian |  |
| `evernote` | Evernote |  |
| `dropbox` | Dropbox |  |
| `docker` | Docker |  |
| `vercel` | Vercel |  |
| `xcode` | Xcode |  |
| `dingtalk` | 钉钉 | DingTalk |
| `feishu` | 飞书 | Lark |
| `wecom` | 企业微信 | WeCom |
| `tencent-meeting` | 腾讯会议 |  |

**国内常用应用**

| id | 名字 | 指代 |
| --- | --- | --- |
| `wechat` | 微信 | WeChat |
| `qq` | QQ |  |
| `alipay` | 支付宝 | Alipay |
| `taobao` | 淘宝 |  |
| `tmall` | 天猫 |  |
| `jd` | 京东 |  |
| `pinduoduo` | 拼多多 |  |
| `meituan` | 美团 |  |
| `taobao-shangou` | 淘宝闪购 | 饿了么 |
| `didi` | 滴滴 |  |
| `amap` | 高德地图 |  |
| `kuaishou` | 快手 |  |
| `xiaohongshu` | 小红书 |  |
| `weibo` | 微博 |  |
| `zhihu` | 知乎 |  |
| `bilibili` | 哔哩哔哩 |  |
| `douban` | 豆瓣 |  |
| `iqiyi` | 爱奇艺 |  |
| `youku` | 优酷 |  |
| `tencent-video` | 腾讯视频 |  |
| `qq-music` | QQ 音乐 |  |
| `netease-cloud-music` | 网易云音乐 |  |
| `weread` | 微信读书 |  |
| `capcut` | 剪映 | CapCut |
| `trip` | Trip.com |  |
| `baidu` | 百度 |  |
| `tencent` | 腾讯 |  |
| `bytedance` | 字节跳动 |  |
| `xiaomi` | 小米 |  |
| `huawei` | 华为 |  |
| `oppo` | OPPO |  |
| `vivo` | vivo |  |

### 文件类型（`logos/file/`）

**办公文档**

| id | 名字 | 指代 |
| --- | --- | --- |
| `ppt` | PPT | PowerPoint 演示文稿：.ppt、.pptx |
| `doc` | DOC | Word 文档：.doc、.docx |
| `xls` | XLS | Excel 表格：.xls、.xlsx |
| `pdf` | PDF | PDF 文件：.pdf |
| `key` | KEY | Keynote 演示文稿：.key |
| `pages` | PAGES | Pages 文稿：.pages |
| `numbers` | NUM | Numbers 表格：.numbers |

**文本与数据**

| id | 名字 | 指代 |
| --- | --- | --- |
| `txt` | TXT | 纯文本：.txt |
| `md` | MD | Markdown：.md |
| `csv` | CSV | 表格数据：.csv、.tsv |
| `json` | JSON | 结构化数据：.json、.yaml |
| `html` | HTML | 网页：.html |
| `code` | 代码 | 代码文件：.js、.py、.swift 等 |

**图片与音视频**

| id | 名字 | 指代 |
| --- | --- | --- |
| `image` | 图片 | 图片：.png、.jpg、.gif、.svg 等 |
| `video` | 视频 | 视频：.mp4、.mov 等 |
| `audio` | 音频 | 音频：.mp3、.wav、.m4a 等 |

**压缩包与其他**

| id | 名字 | 指代 |
| --- | --- | --- |
| `zip` | ZIP | 压缩包：.zip、.rar、.7z |
| `file` | 文件 | 其他格式，或者认不出的格式 |
<!-- /tokens -->

## 加 logo

缺 logo 时加进包里再用，步骤见 `@deernova/material` 的 README：在 `logos.json` 里登记，优先从开源图标集取矢量，没有时从 PNG 描成矢量，然后运行 `npm run logos`。文件类型不用找图：登记扩展名字母（最多五个）和格式颜色，脚本会画出来。

## 不要

- 改形状、比例或颜色，加描边、阴影或底块；把横版字标压进方形位置。
- 用 `<img>` 引用单色版，还指望它跟随文字颜色。
- 同一个列表里单色和彩色混排。
- 拿 logo 表示它指代的产品以外的东西，或者当作装饰。
- 自己拼文件类型的字母或换颜色；用文件类型 logo 表示应用。

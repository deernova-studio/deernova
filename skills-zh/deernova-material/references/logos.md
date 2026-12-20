# Logo

`@deernova/material/logos`：AI、应用、文件类型三套 SVG。品牌标只指代对应产品；文件类型为 Deernova 自绘格式标记。

## 什么时候用

用于标明产品或格式：模型选择器/设置、第三方连接/导入/分享与 OAuth 登录按钮、官网「支持模型/应用」列表，以及附件/文件列表/产物卡片/审批文件（见[文件类型](#文件类型)）。

不用于功能操作（用[图标](icons.md)）、装饰或指代 Deernova（用字标）。

## 用哪个文件

每项在 `logos/<套>/`（`ai`、`app`、`file`）有三份 SVG：

| 文件 | 用在 |
| --- | --- |
| `<id>.svg` | 单色 `currentColor`。**默认**：选择器、设置、列表、菜单 |
| `<id>-light.svg` | 浅底：对比够则彩色，否则 `#171717` |
| `<id>-dark.svg` | 深底：对比够则彩色，否则 `#ededed` |

彩色版仅用于需一眼认出品牌处（官网支持列表、品牌要求的登录按钮）；同组不混排。

## 文件类型

`logos/file/` 为切角纸张（同 `file` 图标），彩色版色块加白字，单色版印纸面。

- **按扩展名选：** 对照「指代」（`.pptx`→`ppt`、`.yaml`→`json`、`.py`→`code`），未列出用 `file`。
- **最小 `icon-size-md`：** 更小尺寸用 `file`/`image` 图标。
- **单色与彩色：** 附件条/列表/审批用单色，产物卡片/文件网格用彩色，同组不混排。
- **不代表应用：** 指代应用用 `app` 套。
- 已有扩展名文字时对读屏隐藏；独立显示写格式（「PDF 文件」）。

## 尺寸和摆放

- 同槽位尺寸：`icon-size-md`（列表/菜单/侧栏）、`icon-size-sm`（按钮）、`icon-size-lg`（详情/卡片标题）。
- 与文字中线对齐（[图标](../../deernova-style/references/foundations/iconography.md)）。
- 不加底块、圆框或阴影（圆角方块应用图标保持原样）。
- 单色继承文字色（`ink-secondary`，选中 `ink`）。

## 无障碍

SVG 含 `<title>`。旁有名称时隐藏（`aria-hidden="true"`/`alt=""`）；独立显示只写名称（「Claude」）。

## Web

```sh
npm install @deernova/material
```

单色需继承文字色，不可用 `<img>`（会变黑），用内联 SVG 或 CSS 遮罩：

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

彩色版用 `<picture>` 按主题切换（可手动切主题时按根元素属性切换）：

```html
<picture>
  <source srcset="node_modules/@deernova/material/logos/app/google-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="node_modules/@deernova/material/logos/app/google-light.svg" alt="Google" width="24" height="24">
</picture>
```

## SwiftUI

入 Asset Catalog 并勾 Preserve Vector Data：
- 单色：Render As 选 Template Image，`.foregroundStyle(.secondary)` 着色。
- 彩色：`-light.svg` 放 Any、`-dark.svg` 放 Dark。

```swift
Label { Text("Claude") } icon: { Image("claude").resizable().scaledToFit().frame(width: Deernova.iconSizeMd, height: Deernova.iconSizeMd) }
```

## Logo 名单

`id` 即文件名；「指代」列别名（如 GPT/ChatGPT → `openai`）。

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

见 `@deernova/material` README：在 `logos.json` 登记，优先开源矢量或 PNG 描矢量，跑 `npm run logos`。文件类型只填最多 5 个字母和格式色。

## 不要

- 改形状、比例、颜色，加描边、阴影、底块，或把横版字标塞进方形槽。
- 用 `<img>` 引单色版，或同一列表混排单色与彩色。
- 指代产品以外对象或当装饰。
- 自拼文件类型字母、改色或用于代表应用。

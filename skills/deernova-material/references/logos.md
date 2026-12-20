# Logos

`@deernova/material/logos`: three SVG sets — AI models/products, apps/companies, and file types. Brand marks represent only their products; file-type marks are Deernova originals for formats.

## When to Use

Use when identifying products or formats: model pickers/settings, third-party integrations/imports/shares, OAuth buttons, "Supported models/apps" lists, and attachments/file lists/artifact cards/approvals ([File Types](#file-types)).

Never use logos for UI actions ([Icons](icons.md)), decoration, or Deernova (use its wordmark).

## Which File

Each entry ships three SVGs in `logos/<set>/` (`ai`, `app`, `file`):

| File | Usage |
| --- | --- |
| `<id>.svg` | Monochrome (`currentColor`). **Default** for pickers, settings, lists, menus |
| `<id>-light.svg` | Light paper: brand color if legible, else `#171717` |
| `<id>-dark.svg` | Dark paper: brand color if legible, else `#ededed` |

Reserve color for immediate brand recognition (marketing lists, required OAuth buttons). Never mix monochrome and color in one group.

## File Types

`logos/file/` badges match the dog-eared `file` shape (color fill + white text, or monochrome outline).

- **By extension:** match the "Represents" column (`.pptx`→`ppt`, `.yaml`→`json`, `.py`→`code`); fallback `file`.
- **Min `icon-size-md`:** use `file`/`image` icons at `icon-size-sm`.
- **Mono vs. color:** monochrome in attachment bars/lists/approvals; color in artifact cards/file grids (never mixed).
- **Format, not app:** use `app` logos for apps like PowerPoint.
- Hide (`aria-hidden="true"`) when extension is shown; else alt text names format ("PDF file").

## Size & Placement

- Match slot icons: `icon-size-md` (lists/menus/sidebars), `icon-size-sm` (buttons), `icon-size-lg` (details/card headers).
- Align vertically to text midline ([Iconography](../../deernova-style/references/foundations/iconography.md)).
- No backing tiles, circles, or shadows (keep rounded-square app icons as-is).
- Monochrome inherits text color (`ink-secondary`, or `ink` when selected).

## Accessibility

SVGs carry `<title>`. Hide (`aria-hidden="true"` / `alt=""`) beside visible names; standalone alt text is the name only ("Claude").

## Web

```sh
npm install @deernova/material
```

Monochrome requires inline SVG or CSS `mask` (`<img>` turns `currentColor` black):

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

Switch color variants via `<picture>` (or root theme attribute for manual toggles):

```html
<picture>
  <source srcset="node_modules/@deernova/material/logos/app/google-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="node_modules/@deernova/material/logos/app/google-light.svg" alt="Google" width="24" height="24">
</picture>
```

## SwiftUI

Add to Asset Catalog with **Preserve Vector Data**:
- Monochrome: Render As **Template Image**, tint with `.foregroundStyle(.secondary)`.
- Color: `-light.svg` in **Any**, `-dark.svg` in **Dark** of one image set.

```swift
Label { Text("Claude") } icon: { Image("claude").resizable().scaledToFit().frame(width: Deernova.iconSizeMd, height: Deernova.iconSizeMd) }
```

## Logo List

`id` is the filename; "Represents" lists aliases (e.g., GPT/ChatGPT → `openai`).

<!-- tokens:logos -->
### AI logos (`logos/ai/`)

**Global models & labs**

| id | Name | Represents |
| --- | --- | --- |
| `openai` | OpenAI | GPT, ChatGPT, o-series |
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

**Chinese models & labs**

| id | Name | Represents |
| --- | --- | --- |
| `deepseek` | DeepSeek |  |
| `qwen` | Qwen | Qwen |
| `alibabacloud` | Alibaba Cloud |  |
| `bailian` | Alibaba Cloud Bailian |  |
| `modelscope` | ModelScope |  |
| `kimi` | Kimi |  |
| `moonshot` | Moonshot AI |  |
| `zhipu` | Zhipu AI |  |
| `chatglm` | ChatGLM | GLM |
| `qingyan` | Zhipu Qingyan |  |
| `doubao` | Doubao |  |
| `volcengine` | Volcengine |  |
| `hunyuan` | Tencent Hunyuan |  |
| `yuanbao` | Tencent Yuanbao |  |
| `wenxin` | ERNIE | ERNIE |
| `spark` | iFlytek Spark |  |
| `minimax` | MiniMax |  |
| `stepfun` | StepFun | Step |
| `baichuan` | Baichuan |  |
| `yi` | 01.AI | Yi |
| `internlm` | InternLM | InternLM |
| `sensenova` | SenseNova |  |
| `tiangong` | Tiangong / Skywork |  |
| `xiaomimimo` | Xiaomi MiMo |  |

**Image, video & audio**

| id | Name | Represents |
| --- | --- | --- |
| `sora` | Sora |  |
| `dalle` | DALL·E |  |
| `midjourney` | Midjourney |  |
| `flux` | FLUX |  |
| `stability` | Stability AI |  |
| `ideogram` | Ideogram |  |
| `runway` | Runway |  |
| `pika` | Pika |  |
| `kling` | Kling |  |
| `jimeng` | Jimeng / Dreamina |  |
| `hailuo` | Hailuo AI |  |
| `vidu` | Vidu |  |
| `suno` | Suno |  |
| `elevenlabs` | ElevenLabs |  |

**Coding & agents**

| id | Name | Represents |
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
| `coze` | Coze | Coze |
| `n8n` | n8n |  |
| `langchain` | LangChain |  |
| `llamaindex` | LlamaIndex |  |
| `mcp` | MCP | Model Context Protocol |

**Platforms & local runtimes**

| id | Name | Represents |
| --- | --- | --- |
| `openrouter` | OpenRouter |  |
| `siliconcloud` | SiliconFlow | SiliconCloud |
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

### App logos (`logos/app/`)

**Global apps**

| id | Name | Represents |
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
| `tiktok` | TikTok | Douyin |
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
| `canva` | Canva | Canva China |

**Work & developer tools**

| id | Name | Represents |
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
| `dingtalk` | DingTalk | DingTalk |
| `feishu` | Feishu / Lark | Lark |
| `wecom` | WeCom | WeCom |
| `tencent-meeting` | Tencent Meeting |  |

**Chinese apps**

| id | Name | Represents |
| --- | --- | --- |
| `wechat` | WeChat | WeChat |
| `qq` | QQ |  |
| `alipay` | Alipay | Alipay |
| `taobao` | Taobao |  |
| `tmall` | Tmall |  |
| `jd` | JD.com |  |
| `pinduoduo` | Pinduoduo |  |
| `meituan` | Meituan |  |
| `taobao-shangou` | Taobao Shangou | Ele.me |
| `didi` | DiDi |  |
| `amap` | Amap |  |
| `kuaishou` | Kuaishou |  |
| `xiaohongshu` | Xiaohongshu / RedNote |  |
| `weibo` | Weibo |  |
| `zhihu` | Zhihu |  |
| `bilibili` | Bilibili |  |
| `douban` | Douban |  |
| `iqiyi` | iQIYI |  |
| `youku` | Youku |  |
| `tencent-video` | Tencent Video |  |
| `qq-music` | QQ Music |  |
| `netease-cloud-music` | NetEase Cloud Music |  |
| `weread` | WeRead |  |
| `capcut` | CapCut | CapCut |
| `trip` | Trip.com |  |
| `baidu` | Baidu |  |
| `tencent` | Tencent |  |
| `bytedance` | ByteDance |  |
| `xiaomi` | Xiaomi |  |
| `huawei` | Huawei |  |
| `oppo` | OPPO |  |
| `vivo` | vivo |  |

### File types (`logos/file/`)

**Office documents**

| id | Name | Represents |
| --- | --- | --- |
| `ppt` | PPT | PowerPoint presentation: .ppt, .pptx |
| `doc` | DOC | Word document: .doc, .docx |
| `xls` | XLS | Excel spreadsheet: .xls, .xlsx |
| `pdf` | PDF | PDF document: .pdf |
| `key` | KEY | Keynote presentation: .key |
| `pages` | PAGES | Pages document: .pages |
| `numbers` | NUM | Numbers spreadsheet: .numbers |

**Text & data**

| id | Name | Represents |
| --- | --- | --- |
| `txt` | TXT | Plain text: .txt |
| `md` | MD | Markdown: .md |
| `csv` | CSV | Tabular data: .csv, .tsv |
| `json` | JSON | Structured data: .json, .yaml |
| `html` | HTML | Web page: .html |
| `code` | Code | Source code: .js, .py, .swift, etc. |

**Images, video & audio**

| id | Name | Represents |
| --- | --- | --- |
| `image` | Image | Images: .png, .jpg, .gif, .svg, etc. |
| `video` | Video | Videos: .mp4, .mov, etc. |
| `audio` | Audio | Audio: .mp3, .wav, .m4a, etc. |

**Archives & other**

| id | Name | Represents |
| --- | --- | --- |
| `zip` | ZIP | Archive: .zip, .rar, .7z |
| `file` | File | Other or unrecognized formats |
<!-- /tokens -->

## Adding Logos

See `@deernova/material` README: register in `logos.json`, use open-source vectors or trace PNG, then run `npm run logos`. File types only need up to 5 letters and a color.

## Don'ts

- Alter shapes/proportions/colors, add strokes/shadows/tiles, or cram horizontal wordmarks into square slots.
- Use `<img>` for monochrome logos or mix mono/color in one list.
- Use logos outside their product or as decoration.
- Hand-letter file badges, recolor them, or represent apps with them.

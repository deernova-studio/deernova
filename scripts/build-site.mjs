import { cp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, isMain, read, write } from './lib/files.mjs';
import { SKILL_DIR } from './lib/design.mjs';
import { referenceCss, renderGuide, renderPageGuide } from './lib/guide.mjs';
import { readIcons, spriteSvg } from './icons.mjs';
import { LOGOS_DIR, readLogoManifest } from './logos.mjs';
import { renderMaterialGuide } from './lib/material.mjs';
import { renderLab, renderNativeLab, renderPageLab } from './lib/lab.mjs';
import { staleTokenOutputs } from './tokens.mjs';

const SITE = 'apps/website';
const SITE_ORIGIN = 'https://deernova.me';
const OG_IMAGE_URL = `${SITE_ORIGIN}/assets/og-image.png`;
// Skill files the website serves as downloads, next to tokens.css.
export const SHARED_ASSETS = ['tokens.css', 'tokens.json', 'tailwind.css', 'DeernovaTokens.swift'];
// Template page basenames; each renders to English at root and Chinese under zh/.
export const PAGES = ['index', 'guide', 'page', 'material'];
export const SITE_FILES = [...PAGES.map(page => `${page}.html`), ...PAGES.map(page => `zh/${page}.html`)];

function siteCopy(lang, page) {
  const zh = lang === 'zh';
  const langSwitchHref = zh
    ? (page === 'index' ? '../' : `../${page}.html`)
    : (page === 'index' ? 'zh/' : `zh/${page}.html`);

  return zh ? {
    htmlLang: 'zh-CN',
    assetPrefix: '../',
    langSwitchHref,
    langSwitchLabel: 'EN',
    langSwitchAria: 'Switch to English',
    langSwitchTooltip: 'English',
    skipToMain: '跳到正文',
    homeAria: 'Deernova 首页',
    homeLink: '首页',
    quickNavAria: '快捷导航',
    githubAria: 'GitHub 组织（新标签页）',
    githubTooltip: 'GitHub 组织',
    githubNewTabAria: 'GitHub（新标签页）',
    themeAria: '切换外观',
    themeTooltip: '切换外观',
    tocLabel: '目录',
    filingAria: '网站备案',
    filingLinkAria: '京ICP备2026076994号-1，在新标签页打开工信部备案查询',
    indexDesc: 'Deernova UI：一套以黑、白、灰为底、只用两种专色点题的界面设计语言，写给 agent 读。',
    guideDesc: 'Deernova 的界面设计规范：颜色、字体、间距、圆角、线条、阴影，以及按场景（macOS、iOS、iPadOS、Web 应用、官网）取值的组件。',
    pageDesc: 'Deernova 的页面布局：一种页面由哪些区块组成、按什么顺序排、哪些不放、窄屏怎么变。',
    materialDesc: 'Deernova 的素材：线性图标、AI 状态的加载动效，以及 AI 模型、公司和工具的 logo（浅色、深色、单色 SVG）。',
    productsAria: 'Deernova 产品',
    hpDescTitle: '复制、粘贴、截图与图片取字，查看源码与下载',
    hpDesc: '复制、截图与图片取字',
    hpSr: '源码与下载（新标签页）',
    styleDescTitle: 'Web 与 Apple 平台的界面规范和设计变量',
    styleDesc: '界面规范与设计变量',
    pageDescTitle: '一页由哪些区块组成、按什么顺序排',
    pageMenuDesc: '页面区块与布局',
    matDescTitle: '线性图标、AI 加载动效，以及 AI 模型和工具的 logo',
    matMenuDesc: '图标、动效与 logo',
    meadowAria: '为风景上色',
    meadowDesc: '麋鹿在风景中缓缓行走。点击麋鹿，颜色向整幅画面扩散，停留片刻后恢复黑白；点击周围可触发风、落叶等场景效果。聚焦画面后也可按空格或回车上色。减弱动态效果时，画面保持静止，再次激活恢复黑白。',
    retryLabel: '重试',
    platformAria: '看哪一端',
    platformAll: '全部',
    platformWeb: '网页',
    platformMac: 'Mac 应用',
    platformIos: 'iPhone 应用'
  } : {
    htmlLang: 'en',
    assetPrefix: '',
    langSwitchHref,
    langSwitchLabel: '中',
    langSwitchAria: '切换到简体中文',
    langSwitchTooltip: '简体中文',
    skipToMain: 'Skip to content',
    homeAria: 'Deernova home',
    homeLink: 'Home',
    quickNavAria: 'Quick navigation',
    githubAria: 'GitHub organization (opens in new tab)',
    githubTooltip: 'GitHub',
    githubNewTabAria: 'GitHub (opens in new tab)',
    themeAria: 'Switch appearance',
    themeTooltip: 'Appearance',
    tocLabel: 'Contents',
    filingAria: 'ICP filing',
    filingLinkAria: 'ICP filing number, opens MIIT portal in new tab',
    indexDesc: 'Deernova UI: a monochrome-first design system with two purposeful spot colors, written as skills for AI coding agents.',
    guideDesc: 'Deernova Style specification: colors, typography, spacing, radii, strokes, shadows, and density-adapted components for Web, macOS, iOS, and iPadOS.',
    pageDesc: 'Deernova Page layouts: which sections belong on a page, in what order, what to omit, and how layouts adapt on narrow screens.',
    materialDesc: 'Deernova Material: 90 stroke icons, mathematical-curve AI state loaders, and light/dark/monochrome SVG logos.',
    productsAria: 'Deernova products',
    hpDescTitle: 'Copy, paste, screenshots, and local OCR for macOS — view source & download',
    hpDesc: 'Copy, capture & on-device OCR',
    hpSr: 'Source and download (new tab)',
    styleDescTitle: 'UI specification and design tokens for Web and Apple platforms',
    styleDesc: 'Design spec & tokens',
    pageDescTitle: 'Page sections, order, and responsive behavior',
    pageMenuDesc: 'Page architecture & layouts',
    matDescTitle: 'Stroke icons, AI state loaders, and brand/file logos',
    matMenuDesc: 'Icons, loaders & logos',
    meadowAria: 'Color the landscape',
    meadowDesc: 'An elk walks across nine landscapes. Click the elk to spread color across the scene before it fades back to monochrome; click around it for wind, leaves, snow, or stars. Press Space or Enter when focused.',
    retryLabel: 'Retry',
    platformAria: 'Filter platform',
    platformAll: 'All',
    platformWeb: 'Web',
    platformMac: 'Mac App',
    platformIos: 'iPhone App'
  };
}

function socialMeta(lang, page, copy) {
  const zh = lang === 'zh';
  const path = page === 'index' ? (zh ? '/zh/' : '/') : (zh ? `/zh/${page}.html` : `/${page}.html`);
  const url = `${SITE_ORIGIN}${path}`;
  const titles = zh ? {
    index: 'Deernova UI — 写给 AI 编程工具的纸墨界面设计语言',
    guide: 'Deernova Style — 界面设计规范与设计变量',
    page: 'Deernova Page — 页面布局与区块结构规范',
    material: 'Deernova Material — 线性图标、AI 加载动效与 SVG Logo',
  } : {
    index: 'Deernova UI — Paper-and-ink UI skills for AI coding agents',
    guide: 'Deernova Style — Design tokens & UI spec for AI agents',
    page: 'Deernova Page — Page layouts & architecture for AI agents',
    material: 'Deernova Material — Stroke icons, AI loaders & SVG logos',
  };
  const descKey = { index: 'indexDesc', guide: 'guideDesc', page: 'pageDesc', material: 'materialDesc' }[page];
  const title = titles[page] || 'Deernova UI';
  const desc = copy[descKey] || copy.indexDesc;
  const alt = zh
    ? '默认 AI 生成界面与使用 Deernova 设计规范生成的纸墨极简界面对比图。'
    : 'Default AI-generated interface compared side-by-side with a calm monochrome paper-and-ink UI built using Deernova skills.';
  const locale = zh ? 'zh_CN' : 'en_US';
  return [
    `  <link rel="canonical" href="${url}">`,
    `  <meta property="og:type" content="website">`,
    `  <meta property="og:site_name" content="Deernova">`,
    `  <meta property="og:locale" content="${locale}">`,
    `  <meta property="og:url" content="${url}">`,
    `  <meta property="og:title" content="${title}">`,
    `  <meta property="og:description" content="${desc}">`,
    `  <meta property="og:image" content="${OG_IMAGE_URL}">`,
    `  <meta property="og:image:type" content="image/png">`,
    `  <meta property="og:image:width" content="1280">`,
    `  <meta property="og:image:height" content="640">`,
    `  <meta property="og:image:alt" content="${alt}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <meta name="twitter:site" content="@ruixingshi">`,
    `  <meta name="twitter:title" content="${title}">`,
    `  <meta name="twitter:description" content="${desc}">`,
    `  <meta name="twitter:image" content="${OG_IMAGE_URL}">`,
    `  <meta name="twitter:image:alt" content="${alt}">`,
  ].join('\n');
}

// The dev server and static build share the same renderer. Each {{placeholder}} is filled only when a page uses it.
export async function renderSiteHtml(html, { root = ROOT, lang = 'en', page = 'index' } = {}) {
  if (!/\{\{\w+\}\}/.test(html)) return html;
  const { version } = JSON.parse(await read(join(root, 'package.json')));
  const assetPrefix = lang === 'zh' ? '../' : '';
  const has = key => html.includes(`{{${key}}}`);
  const icons = has('iconSprite') ? (await readIcons(root)).icons : [];
  const copy = siteCopy(lang, page);
  const values = { ...copy, socialMeta: socialMeta(lang, page, copy) };
  if (has('docs')) Object.assign(values, await renderGuide(root, { lang, assetPrefix }));
  if (has('pageDocs') || has('pageMark')) Object.assign(values, await renderPageGuide(root, { lang, assetPrefix }));
  if (has('materialDocs') || has('materialMark')) Object.assign(values, await renderMaterialGuide(root, { lang, assetPrefix }));
  // lab.html is a dev-server page for reviewing modules; it is not in PAGES, so it is never published.
  if (has('labDocs')) Object.assign(values, await renderLab(root));
  if (has('labPageCases') || has('labPageNav')) Object.assign(values, await renderPageLab(root));
  if (has('labNativeCases')) Object.assign(values, await renderNativeLab(root));
  if (has('pageCss') && !values.pageCss) values.pageCss = (await renderPageGuide(root, { lang, assetPrefix })).pageCss;
  if (has('referenceCss') && !values.referenceCss) values.referenceCss = await referenceCss(root, lang);
  if (has('iconSprite')) values.iconSprite = spriteSvg(icons);
  if (has('loaderScript')) values.loaderScript = await read(join(root, 'packages/material/loaders/index.mjs'));
  for (const [key, value] of Object.entries(values)) html = html.replaceAll(`{{${key}}}`, () => value);
  // The guide's own content can mention the version, so it is filled in last.
  return html.replaceAll('{{version}}', version);
}

export async function buildSite({ root = ROOT, out = join(root, 'dist') } = {}) {
  const stale = await staleTokenOutputs(root);
  if (stale.length) throw Error(`Out of date, run npm run tokens: ${stale.join(', ')}`);
  const { version } = JSON.parse(await read(join(root, 'package.json')));
  await rm(out, { recursive: true, force: true });
  for (const directory of ['styles', 'scripts', 'assets']) await cp(join(root, SITE, directory), join(out, directory), { recursive: true });
  for (const file of SHARED_ASSETS) await cp(join(root, SKILL_DIR, 'assets', file), join(out, 'assets', file));
  await cp(join(root, SKILL_DIR, 'assets/screens'), join(out, 'assets/screens'), { recursive: true });
  for (const { id: set } of (await readLogoManifest(root)).sets) await cp(join(root, LOGOS_DIR, set), join(out, 'assets/logos', set), { recursive: true });
  for (const page of PAGES) {
    const template = await read(join(root, SITE, `${page}.html`));
    await write(join(out, `${page}.html`), await renderSiteHtml(template, { root, lang: 'en', page }));
    await write(join(out, 'zh', `${page}.html`), await renderSiteHtml(template, { root, lang: 'zh', page }));
  }
  return { version, pages: SITE_FILES };
}

if (isMain(import.meta.url)) {
  const site = await buildSite();
  console.log(`Built website ${site.version} into dist/ (${site.pages.length} pages).`);
}

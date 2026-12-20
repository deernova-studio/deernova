import { join } from 'node:path';
import { normalizePath } from 'vite';
import { PAGES, renderSiteHtml } from './build-site.mjs';
import { SKILL_DIR, readTokens, renderTokensCss } from './lib/design.mjs';
import { PAGE_SKILL_DIR } from './lib/guide.mjs';
import { ROOT, read } from './lib/files.mjs';

function rewriteDevAssets(rendered, { skill, logos }) {
  return rendered
    .replaceAll('href="assets/tokens.css"', `href="/@fs/${skill}/assets/tokens.css"`)
    .replaceAll('href="../assets/tokens.css"', `href="/@fs/${skill}/assets/tokens.css"`)
    .replace(/href="(?:\.\.\/)?assets\/(tokens\.json|tailwind\.css|DeernovaTokens\.swift)"/g, `href="/@fs/${skill}/assets/$1"`)
    .replace(/(?:src)="(?:\.\.\/)?assets\/screens\//g, `src="/@fs/${skill}/assets/screens/`)
    .replace(/(?:src)="(?:\.\.\/)?assets\/logos\//g, `src="/@fs/${logos}/`)
    .replace(/(style="[^"]*)url\((?:\.\.\/)?assets\/logos\//g, `$1url(/@fs/${logos}/`);
}

// Serve shared design assets from their source, without copying or writing to dist.
export function websitePlugin({ root = ROOT } = {}) {
  const skill = normalizePath(join(root, SKILL_DIR));
  const skillZh = normalizePath(join(root, 'skills-zh/deernova-style'));
  const pageSkill = normalizePath(join(root, PAGE_SKILL_DIR));
  const pageSkillZh = normalizePath(join(root, 'skills-zh/deernova-page'));
  const materialSkill = normalizePath(join(root, 'skills/deernova-material'));
  const materialSkillZh = normalizePath(join(root, 'skills-zh/deernova-material'));
  const pagePackage = normalizePath(join(root, 'packages/page/package.json'));
  const logos = normalizePath(join(root, 'packages/material/logos'));
  const lab = normalizePath(join(root, 'lab'));
  const tokensCss = `${skill}/assets/tokens.css`;
  const tokensJson = `${skill}/assets/tokens.json`;
  const assets = normalizePath(join(root, 'apps/website/assets'));
  const packageFile = normalizePath(join(root, 'package.json'));

  return {
    name: 'deernova-website',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add([skill, skillZh, pageSkill, pageSkillZh, materialSkill, materialSkillZh, packageFile, pagePackage, logos, lab]);
      // Serve /zh/ and /zh/{index,guide,page,material}.html dynamically from the shared templates.
      server.middlewares.use(async (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        const match = cleanUrl.match(/^\/zh\/(?:(index|guide|page|material)\.html)?$/);
        if (!match) return next();
        const page = match[1] || 'index';
        if (!PAGES.includes(page)) return next();
        try {
          const template = await read(join(root, 'apps/website', `${page}.html`));
          const html = await server.transformIndexHtml(`/${page}.html`, template, cleanUrl);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (err) {
          next(err);
        }
      });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const urlPath = (ctx?.originalUrl || ctx?.path || '/').split('?')[0];
        const lang = urlPath.startsWith('/zh/') ? 'zh' : 'en';
        const match = urlPath.match(/\/(index|guide|page|material)\.html$/);
        const page = match ? match[1] : 'index';
        const rendered = await renderSiteHtml(html, { root, lang, page });
        return rewriteDevAssets(rendered, { skill, logos });
      }
    },
    async load(id) {
      if (normalizePath(id.split('?')[0]) === tokensCss) return renderTokensCss(await readTokens(root));
    },
    handleHotUpdate({ file, server, timestamp }) {
      const path = normalizePath(file);
      if (path === tokensJson) {
        for (const mod of server.moduleGraph.getModulesByFile(tokensCss) || []) {
          server.moduleGraph.invalidateModule(mod, new Set(), timestamp, true);
        }
        server.ws.send({ type: 'full-reload', path: '*' });
        return [];
      }
      if ((path.startsWith(`${skill}/`) || path.startsWith(`${skillZh}/`)) && path.endsWith('.md')) {
        server.ws.send({ type: 'full-reload', path: '*' });
        return [];
      }
      if (((path.startsWith(`${pageSkill}/`) || path.startsWith(`${pageSkillZh}/`)) && path.endsWith('.md')) || path === pagePackage) {
        server.ws.send({ type: 'full-reload', path: '/page.html' });
        server.ws.send({ type: 'full-reload', path: '/zh/page.html' });
        server.ws.send({ type: 'full-reload', path: '/lab-page.html' });
        server.ws.send({ type: 'full-reload', path: '/lab-native.html' });
        return [];
      }
      if (path.startsWith(`${materialSkill}/`) || path.startsWith(`${materialSkillZh}/`) || path.startsWith(`${logos}/`)) {
        server.ws.send({ type: 'full-reload', path: '/material.html' });
        server.ws.send({ type: 'full-reload', path: '/zh/material.html' });
        return [];
      }
      if (path.startsWith(`${lab}/`)) {
        server.ws.send({ type: 'full-reload', path: '/lab.html' });
        server.ws.send({ type: 'full-reload', path: '/lab-page.html' });
        return [];
      }
      if (path === packageFile || path.startsWith(`${assets}/`) || path.startsWith(`${skill}/assets/screens/`)) {
        server.ws.send({ type: 'full-reload', path: '*' });
        return [];
      }
    }
  };
}

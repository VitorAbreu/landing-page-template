// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const base = '/landing-page-template';
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(projectRoot, 'public');

/** Browsers/tools often request these at `/` even when the site lives under `base`. */
const rootPublicAssets = {
  '/robots.txt': { file: 'robots.txt', type: 'text/plain; charset=utf-8' },
  '/favicon.ico': { file: 'favicon.ico', type: 'image/x-icon' },
  '/site.webmanifest': { file: 'site.webmanifest', type: 'application/manifest+json' },
};

/**
 * Serves well-known public files at both `/file` and `${base}/file` in dev/preview.
 * Avoids Astro's "Request URLs for public/ assets must also include your base" error
 * when tools probe `/robots.txt` at the origin root.
 *
 * @param {string} siteBase
 * @returns {import('vite').Plugin}
 */
function serveRootPublicAssets(siteBase) {
  const prefix = siteBase.endsWith('/') ? siteBase.slice(0, -1) : siteBase;
  const routes = new Map(
    Object.entries(rootPublicAssets).flatMap(([urlPath, meta]) => [
      [urlPath, meta],
      [`${prefix}${urlPath}`, meta],
    ]),
  );

  /** @param {import('vite').Connect.Server} middlewares */
  const prepend = (middlewares) => {
    middlewares.use((req, res, next) => {
      const pathname = req.url?.split('?', 1)[0];
      const asset = pathname ? routes.get(pathname) : undefined;
      if (!asset) {
        next();
        return;
      }

      const filePath = path.join(publicDir, asset.file);
      if (!fs.existsSync(filePath)) {
        next();
        return;
      }

      res.setHeader('Content-Type', asset.type);
      res.statusCode = 200;
      fs.createReadStream(filePath).pipe(res);
    });

    // Ensure we run before Astro's router logs the missing-base error.
    const stack = /** @type {{ route: string, handle: Function }[]} */ (middlewares.stack);
    stack.unshift(/** @type {{ route: string, handle: Function }} */ (stack.pop()));
  };

  return {
    name: 'serve-root-public-assets',
    configureServer(server) {
      return () => {
        // Astro's post-hook unshifts baseMiddleware after other plugins.
        // Defer so we end up ahead of it and can serve root /robots.txt.
        setImmediate(() => prepend(server.middlewares));
      };
    },
    configurePreviewServer(server) {
      return () => {
        setImmediate(() => prepend(server.middlewares));
      };
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://vitorabreu.github.io',
  base,
  integrations: [react(), sitemap()],

  vite: {
    plugins: [tailwindcss(), serveRootPublicAssets(base)],
  },
});

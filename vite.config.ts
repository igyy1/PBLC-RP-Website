import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const base = process.env.BASE_PATH ?? '/';

/** Makes `npm run preview` answer like a static host: folder pages are found, unknown addresses get 404.html. */
const staticHost = (): Plugin => ({
  name: 'static-host-preview',
  configurePreviewServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const [url, query] = (req.url ?? '/').split('?');
      const page = (url.startsWith(base) ? url.slice(base.length) : url.slice(1)).replace(/\/$/, '');
      if (/\.\w+$/.test(page) || page.includes('..')) return next();
      if (existsSync(`dist/${page ? `${page}/` : ''}index.html`)) {
        req.url = `${base}${page ? `${page}/` : ''}index.html${query ? `?${query}` : ''}`;
        return next();
      }
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(await readFile('dist/404.html'));
    });
  },
});

export default defineConfig(({ command, isPreview }) => ({
  // The running website keeps its own cache. Sharing one with builds and previews let them wipe files it was using.
  cacheDir: command === 'serve' && !isPreview ? 'node_modules/.vite-site' : 'node_modules/.vite',
  // Set BASE_PATH when hosting under a sub-folder, e.g. BASE_PATH=/pblc-rp/
  base,
  plugins: [react(), staticHost()],
}));

import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { listArticles } from './lib/news';
import { metaTags } from './lib/seo';
import { content } from './data/content';
import { routes } from './routes';

export const siteUrl = content.site.url.trim().replace(/\/+$/, '');
export const paths = [
  '/', '/server', '/departments', '/teams', '/news', '/media', '/rules', '/applications', '/contact',
  ...listArticles().map((a) => `/news/${a.slug}`),
];

export async function render(path: string) {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
  const handler = createStaticHandler(routes, { basename });
  const url = `http://localhost${basename === '/' ? '' : basename}${path}`;
  const context = await handler.query(new Request(url));
  if (context instanceof Response) throw new Error(`Unexpected response for ${path}`);
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
  return { html, head: metaTags(path) };
}

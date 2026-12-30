import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from './routes';
import './styles/index.css';

const root = document.getElementById('root')!;
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes, { basename })} />
  </StrictMode>
);

// Hydrate only when the HTML we were served was built for this address. A host that
// falls back to another page's HTML gets a clean client render instead.
const normalise = (path: string) => path.replace(/\/+$/, '') || '/';
const here = normalise(location.pathname.slice(basename === '/' ? 0 : basename.length) || '/');
if (root.dataset.route === here) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}

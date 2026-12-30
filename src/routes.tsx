import type { RouteObject } from 'react-router';
import { Layout } from './components/Layout';
import { ErrorPage } from './pages/ErrorPage';
import { Home } from './pages/Home';
import { Server } from './pages/Server';
import { Departments } from './pages/Departments';
import { Teams } from './pages/Teams';
import { News } from './pages/News';
import { ArticlePage } from './pages/ArticlePage';
import { Media } from './pages/Media';
import { Rules } from './pages/Rules';
import { Applications } from './pages/Applications';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/server', element: <Server /> },
      { path: '/departments', element: <Departments /> },
      { path: '/teams', element: <Teams /> },
      { path: '/news', element: <News /> },
      { path: '/news/:slug', element: <ArticlePage /> },
      { path: '/media', element: <Media /> },
      { path: '/rules', element: <Rules /> },
      { path: '/applications', element: <Applications /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

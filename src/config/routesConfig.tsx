import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const Home = lazy(() => import('../pages/home'));
const ToolsByCategory = lazy(() => import('../pages/tools-by-category'));
const InfoPage = lazy(() => import('../pages/info'));
const NotFound = lazy(() => import('../pages/not-found'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/categories/:categoryName',
    element: <ToolsByCategory />
  },
  { path: '/about', element: <InfoPage /> },
  { path: '/privacy', element: <InfoPage /> },
  {
    path: '*',
    element: <NotFound />
  }
];

export default routes;

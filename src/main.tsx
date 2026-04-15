import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter, createHashRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import routes from 'virtual:generated-pages-react';
import Layout from './components/layout';
import './index.css';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const useHash = typeof window !== 'undefined' && window.location?.protocol === 'file:';
const mkRoutes = routes.map((route) => ({
  ...route,
  element: <Layout>{route.element}</Layout>,
}));
const router = useHash ? createHashRouter(mkRoutes) : createBrowserRouter(mkRoutes);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
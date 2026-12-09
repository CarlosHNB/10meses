import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // O GitHub Pages serve o site em /10meses/ (o `base` do vite.config.ts);
    // sem isso o router procura "/" na raiz do domínio e cai no 404.
    // Em dev BASE_URL é "/", então nada muda localmente.
    basepath: import.meta.env.BASE_URL,
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};

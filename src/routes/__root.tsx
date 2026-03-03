import { Toaster } from "@/components/ui/sonner";
import NotFoundPage from "@/pages/home/NotFoundPage";
import SplashScreen from "@/pages/home/SplashScreen";
import type { RouterAuthContext } from "@/utils/router-auth";
import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import * as React from "react";

interface RouterContext {
  auth: RouterAuthContext;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  beforeLoad: async ({ context }) => {
    await context.auth.ensureLoaded();
  },
  component: RootComponent,
  notFoundComponent: () => <NotFoundPage />,
  pendingComponent: () => <SplashScreen />,
});

const SHOW_DEV_TOOLS = false;

function RootComponent() {
  return (
    <React.Fragment>
      <Outlet />
      <Toaster position="top-center" />
      {SHOW_DEV_TOOLS && (
        <>
          <ReactQueryDevtools buttonPosition="top-right" />
          <TanStackRouterDevtools position="bottom-right" />
        </>
      )}
    </React.Fragment>
  );
}

import { AxiosProvider } from "@/providers/AxiosProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ErrorComponent,
  RouterProvider,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { routeTree } from "./routeTree.gen";
import { createRouterAuth } from "./utils/router-auth";

const queryClient = new QueryClient();

const router = createRouter({
  context: {
    auth: createRouterAuth(queryClient),
    queryClient,
  },
  defaultErrorComponent: ({ error }: any) => <ErrorComponent error={error} />,
  defaultComponent: () => <div>AAAAAAAAAAAAAAA</div>,
  defaultPreload: "intent",
  // Since we're using React Query, we don't want loader calls to ever be stale
  // This will ensure that the loader is always called when the route is preloaded or visited
  defaultPreloadStaleTime: 0,
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const InnerApp = () => {
  return <RouterProvider router={router} />;
};

const App = () => {
  return (
    <ThemeProvider attribute="class">
      <AxiosProvider>
        <QueryClientProvider client={queryClient}>
          <InnerApp />
        </QueryClientProvider>
      </AxiosProvider>
    </ThemeProvider>
  );
};

export { queryClient };
export default App;

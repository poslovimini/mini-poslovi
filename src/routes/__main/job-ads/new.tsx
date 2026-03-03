import CreateJobAdPage from "@/pages/job-ads/CreateJobAdPage";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/new")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <CreateJobAdPage />;
}

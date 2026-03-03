import EditJobAdPage from "@/pages/job-ads/EditJobAdPage";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/$adId/edit")({
  beforeLoad: async ({ context }) => {
    await context.auth.ensureLoaded();

    if (!context.auth.isAuthenticated) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { adId } = Route.useParams();
  return <EditJobAdPage jobAdId={adId} />;
}

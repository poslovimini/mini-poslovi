import ManageJobAdsPage from "@/pages/job-ads/ManageJobAdsPage";
import { manageJobAdFiltersSchema } from "@/schemas/job-ads";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/manage")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
  validateSearch: manageJobAdFiltersSchema(),
});

function RouteComponent() {
  const filters = Route.useSearch();
  return <ManageJobAdsPage filters={filters} />;
}

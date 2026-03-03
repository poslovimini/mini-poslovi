import JobAdsPage from "@/pages/job-ads/JobAdsPage";
import { jobAdFiltersSchema } from "@/schemas/job-ads";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/browse")({
  component: RouteComponent,
  validateSearch: jobAdFiltersSchema(),
});

function RouteComponent() {
  const filters = Route.useSearch();
  return <JobAdsPage filters={filters} />;
}

import JobAdDetailsPage from "@/pages/job-ads/JobAdDetailsPage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/$adId/details")({
  component: RouteComponent,
});

function RouteComponent() {
  const { adId } = Route.useParams();

  return <JobAdDetailsPage jobAdId={adId} />;
}

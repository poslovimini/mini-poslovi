import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/job-ads/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Navigate to={ENDPOINTS.BROWSE_JOB_ADS} search={{ p: 1, ps: 12 }} />;
}

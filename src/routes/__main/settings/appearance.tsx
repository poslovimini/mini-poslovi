import AppearancePage from "@/pages/settings/AppearancePage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/settings/appearance")({
  component: RouteComponent,
});

function RouteComponent() {
  return <AppearancePage />;
}

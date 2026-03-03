import SecurityPage from "@/pages/settings/SecurityPage";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/settings/security")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <SecurityPage />;
}

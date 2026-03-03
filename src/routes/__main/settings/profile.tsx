import ProfilePage from "@/pages/settings/ProfilePage";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/settings/profile")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <ProfilePage />;
}

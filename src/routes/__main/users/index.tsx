import UsersPage from "@/pages/users/UsersPage";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/users/")({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAdmin) {
      throw redirect({ to: ENDPOINTS.LOGIN });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <UsersPage />;
}

import { useAuth } from "@/hooks";
import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/settings/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? (
    <Navigate to="/settings/profile" />
  ) : (
    <Navigate to="/settings/appearance" />
  );
}

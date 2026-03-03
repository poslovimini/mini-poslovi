import Seo from "@/components/Seo";
import LoginPage from "@/pages/identity/LoginPage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Seo title="Mini Poslovi | Prijava" />
      <LoginPage />
    </>
  );
}

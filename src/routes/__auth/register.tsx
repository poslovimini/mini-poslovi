import Seo from "@/components/Seo";
import RegisterPage from "@/pages/identity/RegisterPage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Seo title="Mini Poslovi | Registracija" />
      <RegisterPage />
    </>
  );
}

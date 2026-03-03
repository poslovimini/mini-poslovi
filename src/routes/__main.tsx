import Seo from "@/components/Seo";
import Header from "@/components/shared/Header";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/__main")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="h-dvh flex flex-col">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <Outlet />
      </main>
      <Seo
        title="Mini Poslovi"
        description="Jednostavno rješenje za traženje i pružanje malih poslova."
      />
    </div>
  );
}

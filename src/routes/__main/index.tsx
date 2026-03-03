import HomePage from "@/pages/home/HomePage";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/__main/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HomePage />;
}

import Particles from "@/components/custom/particles";
import Footer from "@/components/shared/Footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/__auth")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="relative overflow-hidden h-dvh flex flex-col">
      <BackgroundMeteors />
      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full [&>div>div]:h-full">
          <Outlet />
        </ScrollArea>
      </main>
      <Footer />
    </div>
  );
}

const BackgroundMeteors = () => {
  return (
    <>
      <div className="w-full h-full absolute bg-primary opacity-5" />
      <Particles
        className="absolute inset-0"
        quantity={200}
        ease={80}
        refresh
      />
    </>
  );
};

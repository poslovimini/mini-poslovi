import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LockIcon, PaletteIcon, UserIcon } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/__main/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="relative h-full flex flex-col w-full">
      <div className="w-full flex flex-col max-w-screen-2xl sm:px-5 sm:py-8 mx-auto h-full relative">
        <SettingsLayoutHeader />
        <div className="flex flex-col gap-8 space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0 overflow-hidden flex-1">
          <aside className="lg:w-1/3 max-w-xs md:block hidden mr-0 p-0.5 px-1">
            <SettingsSidebarNav />
          </aside>
          <div className="flex-1 overflow-hidden flex flex-col">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

const SettingsLayoutHeader = () => (
  <div className="md:block hidden">
    <div className="space-y-1">
      <h2 className="sm:text-xl text-lg text-foreground font-semibold">
        Postavke aplikacije
      </h2>
      <p className="text-muted-foreground sm:text-sm">
        Prilagodite nalog, sigurnosne opcije i način prikaza aplikacije prema
        vašim potrebama.
      </p>
    </div>
    <Separator className="my-6 w-full" />
  </div>
);

export const SettingsSidebarNav = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const { isAuthenticated } = useAuth();
  // Definišemo taba i rute
  const tabs = [
    {
      id: "profile",
      label: "Profil",
      icon: <UserIcon />,
      locked: !isAuthenticated,
      path: "/settings/profile",
    },
    {
      id: "security",
      label: "Sigurnost",
      icon: <LockIcon />,
      locked: !isAuthenticated,
      path: "/settings/security",
    },
    {
      id: "appearance",
      label: "Izgled i jezik",
      icon: <PaletteIcon />,
      path: "/settings/appearance",
    },
  ];

  return (
    <NavigationMenu
      value={activeTab}
      viewport={false}
      onValueChange={setActiveTab}
      className="w-full max-w-full items-start [&>div]:w-full"
    >
      <NavigationMenuList className="flex flex-col gap-1">
        {tabs.map((tab) => (
          <TooltipProvider>
            <Tooltip>
              <NavigationMenuItem
                key={tab.id}
                value={tab.id}
                className={cn("w-full min-w-full")}
              >
                <TooltipTrigger asChild>
                  <NavigationMenuLink
                    asChild
                    className={cn(
                      tab.locked && "opacity-50 w-fit hover:bg-transparent"
                    )}
                  >
                    <Link
                      to={tab.path}
                      disabled={tab.locked}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent/80`}
                      activeProps={{
                        className: "bg-accent/60! text-accent-foreground",
                      }}
                    >
                      <div className="flex flex-row gap-2 items-center w-full justify-start font-medium">
                        {tab.locked ? (
                          <LockIcon className="z-10 sm:mr-0 mr-1 h-4 text-foreground/80" />
                        ) : (
                          tab.icon
                        )}
                        <span>{tab.label}</span>
                      </div>
                    </Link>
                  </NavigationMenuLink>
                </TooltipTrigger>
              </NavigationMenuItem>
              {tab.locked && (
                <TooltipContent side="right">
                  <p>{"Prijava je neophodna"}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

import appIcon from "@/assets/mini-poslovi.svg";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link, useNavigate } from "@tanstack/react-router";
import { LockIcon, MenuIcon } from "lucide-react";
import { useState } from "react";
import NavUser from "./NavUser";

export default function Header() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate({ to: ENDPOINTS.LOGIN });
  };

  return (
    <header className="sticky top-0 shadow-md z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="container mx-auto px-5 flex h-16 w-full max-w-screen-2xl items-center">
        <MainNavigationBar />
        <MobileNavigationBar />
        <nav className="flex items-center ml-auto">
          {isAuthenticated ? (
            <NavUser />
          ) : (
            <Button className="ml-3 " variant="outline" onClick={handleLogin}>
              <div className="flex gap-3 items-center text-sm font-normal">
                Prijavi se
              </div>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}

const MainNavigationBar = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div className="mr-4 hidden md:flex">
      <Link to={ENDPOINTS.HOME} className="mr-8 flex items-center space-x-2">
        <img className="h-6 w-8 dark:filter-white" src={appIcon} alt="logo" />
        <span className="hidden font-bold text-base lg:inline-block">
          mini-poslovi
        </span>
      </Link>
      <NavigationMenu viewport={false}>
        <NavigationMenuList className="flex-wrap">
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <Link
                to={ENDPOINTS.JOB_ADS}
                activeProps={{ className: "text-foreground" }}
                inactiveProps={{ className: "text-foreground/60!" }}
              >
                Početna
              </Link>
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-x-2 gap-y-1 md:w-[440px] lg:w-[500px] grid-cols-[.75fr_1fr]">
                <NavListItem
                  to={ENDPOINTS.BROWSE_JOB_ADS}
                  title="Svi oglasi"
                  description="Pronađite posao ili kondidata za vaše poslove."
                />
                <div className="row-span-2 dark:from-accent/20 dark:to-muted/60 from-accent/30 to-accent/50 flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md">
                  <img
                    className="h-5 w-7 dark:filter-white mt-2.5"
                    src={appIcon}
                    alt="logo"
                  />
                  <div className="mb-2 text-lg font-medium">mini-poslovi</div>
                  <p className="text-muted-foreground text-[13px] leading-tight">
                    Jednostavno rješenje za traženje i pružanje malih poslova.
                  </p>
                  <span className="text-primary text-sm font-medium mt-1">
                    Nađi. Uradi. Zaradi.
                  </span>
                </div>
                <NavListItem
                  to={ENDPOINTS.MANAGE_JOB_ADS}
                  title="Moji oglasi"
                  locked={!isAuthenticated}
                  description=" Upravljajte svojim oglasima na jednom mjestu."
                />
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {isAuthenticated ? (
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <Link
                  to={ENDPOINTS.SETTINGS}
                  activeProps={{ className: "text-foreground" }}
                  inactiveProps={{ className: "text-foreground/60!" }}
                >
                  Postavke
                </Link>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-1 w-[310px] grid-cols-1">
                  <NavListItem
                    to={ENDPOINTS.PROFILE_SETTINGS}
                    title="Profil"
                    description="Upravljajte vašim profilnim nalogom."
                    locked={!isAuthenticated}
                  />
                  <NavListItem
                    to={ENDPOINTS.SECURITY_SETTINGS}
                    title="Sigurnost"
                    description="Upravljajte sigurnosnim postavkama naloga."
                    locked={!isAuthenticated}
                  />
                  <NavListItem
                    to={ENDPOINTS.APPEARANCE_SETTINGS}
                    title="Izgled i jezik"
                    description="Prilagodite izgled i jezik aplikacije."
                  />
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem>
              <NavItem to={ENDPOINTS.APPEARANCE_SETTINGS} title="Postavke" />
            </NavigationMenuItem>
          )}

          {isAdmin && (
            <NavigationMenuItem>
              <NavItem to={ENDPOINTS.USERS} title="Korisnici" />
            </NavigationMenuItem>
          )}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};

const MobileNavigationBar = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  const handleNavLinkClick = () => {
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Menu"
          className="mr-2 px-0 [&>svg]:h-5! [&>svg]:w-5! text-base focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <MenuIcon className="" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pl-5 pr-0 py-5" aria-description="">
        <SheetTitle>
          <Link
            to={ENDPOINTS.HOME}
            className="flex items-center"
            onClick={handleNavLinkClick}
          >
            <img
              className="mr-2 h-5 w-7 dark:filter-white"
              src={appIcon}
              alt="logo"
            />
            <span className="font-bold text-base">mini-poslovi</span>
          </Link>
        </SheetTitle>

        <ScrollArea className="mb-5 mt-3 h-[calc(100vh-10rem)] pb-10 pl-1.5">
          <div className="flex flex-col space-y-3">
            <h4 className="text-lg font-medium">Glavni meni</h4>
            <div className="flex flex-col gap-2.5">
              <MobileNavItem
                text={"Početna"}
                navigateTo={ENDPOINTS.JOB_ADS}
                onClick={handleNavLinkClick}
              />
              <div className="flex flex-col gap-1 border-l">
                <MobileNavItem
                  text={"Svi oglasi"}
                  navigateTo={ENDPOINTS.BROWSE_JOB_ADS}
                  linkClassName={cn(
                    "transition-colors hover:text-foreground/80 text-base border-primary pl-6 py-1 data-[status=active]:border-l-4 -translate-x-[3px]"
                  )}
                  onClick={handleNavLinkClick}
                />
                <MobileNavItem
                  disabled={!isAuthenticated}
                  text={"Moji oglasi"}
                  navigateTo={ENDPOINTS.MANAGE_JOB_ADS}
                  linkClassName={cn(
                    "transition-colors hover:text-foreground/80 text-base border-primary pl-6 py-1 data-[status=active]:border-l-4 -translate-x-[3px]"
                  )}
                  onClick={handleNavLinkClick}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <MobileNavItem
                text={"Postavke"}
                navigateTo={ENDPOINTS.SETTINGS}
                onClick={handleNavLinkClick}
              />

              <div className="flex flex-col gap-1 border-l">
                <MobileNavItem
                  disabled={!isAuthenticated}
                  text={"Profil"}
                  navigateTo={ENDPOINTS.PROFILE_SETTINGS}
                  linkClassName={cn(
                    "transition-colors hover:text-foreground/80 text-base border-primary pl-6 py-1 data-[status=active]:border-l-4 -translate-x-[3px]"
                  )}
                  onClick={handleNavLinkClick}
                />
                <MobileNavItem
                  disabled={!isAuthenticated}
                  text={"Sigurnost"}
                  navigateTo={ENDPOINTS.SECURITY_SETTINGS}
                  linkClassName={cn(
                    "transition-colors hover:text-foreground/80 text-base border-primary pl-6 py-1 data-[status=active]:border-l-4 -translate-x-[3px]"
                  )}
                  onClick={handleNavLinkClick}
                />

                <MobileNavItem
                  text={"Izgled i jezik"}
                  navigateTo={ENDPOINTS.APPEARANCE_SETTINGS}
                  linkClassName={cn(
                    "transition-colors hover:text-foreground/80 text-base border-primary pl-6 py-1 data-[status=active]:border-l-4 -translate-x-[3px]"
                  )}
                  onClick={handleNavLinkClick}
                />
              </div>
            </div>
            {isAdmin && (
              <MobileNavItem
                text={"Korisnici"}
                navigateTo={ENDPOINTS.USERS}
                className="transition-colors hover:text-foreground/80 text-base"
                onClick={handleNavLinkClick}
              />
            )}
          </div>
          {!isAuthenticated && (
            <div className="flex flex-col space-y-4 pt-6 pr-4">
              {/* <Separator orientation="horizontal" /> */}
              <MobileNavItem
                text={"Prijava"}
                navigateTo={ENDPOINTS.LOGIN}
                onClick={handleNavLinkClick}
              />
              <MobileNavItem
                text={"Registracija"}
                navigateTo={ENDPOINTS.REGISTER}
                onClick={handleNavLinkClick}
              />
            </div>
          )}
          <MobileNavItem
            text={"Uslovi korišćenja"}
            navigateTo={ENDPOINTS.TERMS}
            className="transition-colors hover:text-foreground/80 text-base mt-4"
            onClick={handleNavLinkClick}
          />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

const MobileNavItem = ({
  navigateTo,
  disabled,
  text,
  linkClassName,
  className,
  onClick,
}: {
  text: string;
  navigateTo: string;
  disabled?: boolean;
  linkClassName?: string;
  className?: string;
  onClick?: () => void;
}) => (
  <div
    className={cn(
      "flex items-center w-fit transition-colors hover:text-foreground/80 text-base",
      className
    )}
  >
    <Link
      onClick={onClick}
      to={navigateTo}
      activeProps={{ className: "text-foreground!" }}
      inactiveProps={{
        className: "dark:text-foreground/60 text-foreground/70",
      }}
      className={cn(
        "hover:text-foreground/80 text-base border-primary flex flex-row items-center gap-1",
        linkClassName,
        disabled && "pointer-events-none opacity-50"
      )}
    >
      {disabled && <LockIcon className="z-10 sm:mr-0 h-4 text-foreground/80" />}
      {text}
    </Link>
  </div>
);

const NavItem = ({
  title,
  locked,
  to,
}: {
  to: string;
  title: string;
  locked?: boolean;
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <NavigationMenuLink
            asChild
            className={cn(locked && "opacity-50 bg-transparent!")}
          >
            <Link
              to={to}
              activeProps={{ className: "text-foreground bg-accent/60!" }}
              inactiveProps={{ className: "text-foreground/60!" }}
              className="px-4 py-2 hover:bg-accent/80"
            >
              <div className="flex items-center w-fit gap-1.5 font-medium">
                {locked && (
                  <LockIcon className="z-10 sm:mr-0 h-4 text-foreground/80" />
                )}
                {title}
              </div>
            </Link>
          </NavigationMenuLink>
        </TooltipTrigger>
        {locked && (
          <TooltipContent>
            <p>{"Prijava je neophodna"}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
};

const NavListItem = ({
  title,
  description,
  locked,
  to,
}: {
  to: string;
  title: string;
  locked?: boolean;
  description?: string;
}) => {
  return (
    <NavigationMenuLink
      asChild
      className={cn(locked && "opacity-50 pointer-events-none bg-transparent!")}
    >
      <Link
        to={to}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-accent/80`}
        activeProps={{
          className: "bg-accent/60! text-accent-foreground",
        }}
        inactiveProps={{
          className: "text-foreground/80!",
        }}
      >
        <div className="flex flex-col justify-center px-1 pt-0.5 gap-1 h-full w-full">
          <div className="flex flex-row items-center gap-1.5">
            {locked && <LockIcon className="z-10 h-4 text-foreground" />}
            <span className="text-[15px] leading-none font-medium">
              {title}
            </span>
          </div>
          {locked && (
            <p className="text-muted-foreground text-[13px] mb-1.5 leading-tight">
              Prijava je neophodna...
            </p>
          )}
          {description && !locked && (
            <p className="text-muted-foreground text-[13px] leading-tight">
              {locked ? "Prijava je neophodna..." : description}
            </p>
          )}
        </div>
      </Link>
    </NavigationMenuLink>
  );
};

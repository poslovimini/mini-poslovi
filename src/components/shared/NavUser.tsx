import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth, useIsMobile } from "@/hooks";
import { cn, getInitials } from "@/lib/utils";
import { useLogout } from "@/pages/identity/hooks/useLogout";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronsUpDown, LockIcon, LogOut, UserIcon } from "lucide-react";
import { ThemeToggleButton } from "./ThemeToggle";

export default function NavUser() {
  const auth = useAuth();
  const logout = useLogout();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  if (!auth.user) return null;

  const handleLogout = async () => {
    await logout.mutateAsync();
    await auth.onLogout();
    navigate({ to: ENDPOINTS.LOGIN });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex flex-row items-center gap-2.5 hover:bg-accent/55 hover:dark:bg-muted/45 p-1.5 py-1 rounded-md cursor-default relative">
          <Avatar className="rounded-md sm:size-9 size-[38px]">
            <AvatarImage src={auth.user.avatar} alt={auth.user.displayName} />
            <AvatarFallback className="rounded-md bg-accent/70 dark:bg-accent/75">
              {getInitials(auth.user.displayName)}
            </AvatarFallback>
          </Avatar>
          <div className="sm:grid hidden flex-1 text-left text-sm leading-tight mr-2">
            <span className="truncate font-medium">
              {auth.user.displayName}
            </span>
            <span className="truncate text-xs text-foreground/80">
              {auth.user.email}
            </span>
          </div>

          <ChevronsUpDown
            className={cn(
              "size-4",
              isMobile &&
                "absolute -bottom-0.5 -right-px p-px bg-accent dark:bg-muted rounded-full size-3.5"
            )}
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
        side={"bottom"}
        align="end"
        sideOffset={5}
      >
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 pl-2.5 pr-1.5 py-1.5 text-left text-sm">
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">
                {auth.user.displayName}
              </span>
              <span className="truncate text-xs text-foreground/80">
                {auth.user.email}
              </span>
            </div>
            <DropdownMenuItem className="hover:bg-transparent! p-0">
              <ThemeToggleButton />
            </DropdownMenuItem>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <Link to={ENDPOINTS.PROFILE_SETTINGS}>
            <DropdownMenuItem>
              <UserIcon />
              Profil
            </DropdownMenuItem>
          </Link>
          <Link to={ENDPOINTS.SECURITY_SETTINGS}>
            <DropdownMenuItem>
              <LockIcon />
              Sigurnost
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="text-destructive hover:text-destructive!"
        >
          <LogOut className="text-destructive" />
          Odjavi se
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

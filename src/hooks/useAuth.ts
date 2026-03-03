import { UserRole } from "@/pages/users/types";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import type { AuthUser } from "@/utils/router-auth";
import { useRouter } from "@tanstack/react-router";
import { useMemo } from "react";

interface AuthContextProps {
  user: AuthUser | undefined;
  isAuthenticated: boolean;
  isAdmin: boolean;
  onLogout: () => Promise<void>;
  onLogin: () => Promise<void>;
}

function useAuth() {
  const router = useRouter();
  const auth = router.options.context.auth;
  const qc = router.options.context.queryClient;

  const value = useMemo<AuthContextProps>(
    () => ({
      user: auth.user ?? undefined,
      isAuthenticated: !!auth.user,
      isAdmin: auth?.user?.role == UserRole.Admin,

      onLogin: async () => {
        await auth.ensureLoaded();
        await qc.invalidateQueries({ queryKey: [CACHE_KEYS.AUTH_USER] });
        await router.invalidate();
      },

      onLogout: async () => {
        await qc.invalidateQueries({ queryKey: [CACHE_KEYS.AUTH_USER] });
        await router.invalidate();
      },
    }),
    [auth, router]
  );

  return value;
}

export { useAuth };

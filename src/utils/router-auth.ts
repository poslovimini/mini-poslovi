// src/auth/routerAuth.ts
import { axios } from "@/lib/axios";
import { UserRole } from "@/pages/users/types";
import type { QueryClient } from "@tanstack/react-query";
import { CACHE_KEYS } from "./constants/query-keys";

export type RouterAuthContext = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  ensureLoaded: () => Promise<void>;
};

export type AuthUser = {
  userId: string;
  email?: string;
  displayName: string;
  role: UserRole;
  avatar?: string;
  isEnabled: boolean;
  isEmailConfirmed: boolean;
};

export function createRouterAuth(queryClient: QueryClient): RouterAuthContext {
  const axiosInstance = axios();

  const routerAuth: RouterAuthContext = {
    user: null,
    isAuthenticated: false,
    isAdmin: false,
    ensureLoaded: async () => {
      try {
        const user = await queryClient.fetchQuery({
          queryKey: [CACHE_KEYS.AUTH_USER],
          queryFn: async (): Promise<AuthUser | undefined> => {
            const res = await axiosInstance.get<AuthUser | undefined>(
              "users/me",
              {
                withCredentials: true,
              }
            );
            return res.data;
          },
          staleTime: Infinity,
          retry: false,
        });

        routerAuth.user = user ?? null;
        routerAuth.isAuthenticated = !!user?.userId;
        routerAuth.isAdmin = user?.role === UserRole.Admin;
      } catch {
        routerAuth.user = null;
        routerAuth.isAuthenticated = false;
        routerAuth.isAdmin = false;
      }
    },
  };

  return routerAuth;
}

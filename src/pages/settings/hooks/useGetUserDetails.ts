import { useAxios } from "@/hooks";
import type { UserRole } from "@/pages/users/types";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

export type UserDetailsResponse = {
  userId: string;
  displayName: string;
  role: UserRole;
  email?: string;
  location?: string;
  phoneNumber?: string;
  avatar?: string;
  joinDate: string;
};

export function useGetUserDetails() {
  const axios = useAxios();

  return useQuery({
    queryKey: [CACHE_KEYS.USER_INFO],
    queryFn: async () => {
      const res = await axios.get<UserDetailsResponse>(`users/details`);
      return res.data;
    },
  });
}

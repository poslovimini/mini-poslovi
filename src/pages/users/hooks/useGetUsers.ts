import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useQuery } from "@tanstack/react-query";
import type { User } from "../types";

export function useGetUsers() {
  const axios = useAxios();

  return useQuery<User[]>({
    queryKey: [CACHE_KEYS.USERS],
    queryFn: async () => {
      const res = await axios.get("users");
      return res.data;
    },
  });
}

import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useQuery } from "@tanstack/react-query";
import type { JobAdDetails } from "../types";

export function useGetJobAdDetails(adId: string) {
  const axios = useAxios();

  return useQuery({
    queryKey: [CACHE_KEYS.JOB_AD_DETAILS, adId],
    queryFn: async () => {
      const res = await axios.get<JobAdDetails>(`jobads/${adId}/details`);
      return res.data;
    },
    enabled: !!adId,
  });
}

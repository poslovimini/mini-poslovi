import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useQuery } from "@tanstack/react-query";
import type { JobAdInfo } from "../types";

export function useGetJobAd(adId: string) {
  const axios = useAxios();

  return useQuery({
    queryKey: [CACHE_KEYS.JOB_ADS, adId],
    queryFn: async () => {
      const res = await axios.get<JobAdInfo>(`jobads/${adId}`);
      return res.data;
    },
    enabled: !!adId,
  });
}

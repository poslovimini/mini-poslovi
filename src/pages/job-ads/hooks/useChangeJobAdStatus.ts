import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { JobAdStatus } from "../types";

type ChangeJobAdStatusDto = {
  status: JobAdStatus;
};

export function useChangeJobAdStatus(adId: string) {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async ({ status }: ChangeJobAdStatusDto) => {
      const res = await axios.patch(`jobads/${adId}/status`, {
        status,
      });

      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS] });
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS, adId] });
    },
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom promjene statusa oglasa.");
      }
    },
  });
}

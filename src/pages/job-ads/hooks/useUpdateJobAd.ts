import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import type { upsertJobAdSchema } from "@/schemas/job-ads";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";

export type UpdateJobAdSchema = zod.infer<ReturnType<typeof upsertJobAdSchema>>;

export function useUpdateJobAd(adId: string) {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (dto: UpdateJobAdSchema) => {
      const res = await axios.put(`jobads/${adId}`, dto);
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS] });
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS, adId] });
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_AD_DETAILS, adId] });
    },
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom ažuriranja oglasa.");
      }
    },
  });
}

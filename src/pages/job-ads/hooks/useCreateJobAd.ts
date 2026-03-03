import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import type { upsertJobAdSchema } from "@/schemas/job-ads";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";

export type CreateJobAdSchema = zod.infer<ReturnType<typeof upsertJobAdSchema>>;

export function useCreateJobAd() {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (dto: CreateJobAdSchema) => {
      const res = await axios.post("jobads", dto);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS] }),
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom kreiranja oglasa.");
      }
    },
  });
}

import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useDeleteJobAd() {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (adId: string) => {
      const res = await axios.delete(`jobads/${adId}`);
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.JOB_ADS] });
    },
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom brisanja oglasa.");
      }
    },
  });
}

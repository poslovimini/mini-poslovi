import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useDeleteUser() {
  const axios = useAxios();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await axios.delete("/users/me");
    },
    onSuccess: async () =>
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.AUTH_USER] }),

    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Nije moguće obrisati nalog.");
      }
    },
  });
}

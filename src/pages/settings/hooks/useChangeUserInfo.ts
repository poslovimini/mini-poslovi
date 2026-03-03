import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/hooks";
import { toast } from "sonner";
import type { userInfoSchemaValidation } from "@/schemas/auth";
import * as zod from "zod";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { isProblemDetailsError } from "@/lib/axios";

export type ChangeUserInfoSchema = zod.infer<
  ReturnType<typeof userInfoSchemaValidation>
>;

export function useChangeUserInfo() {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (data: ChangeUserInfoSchema) => {
      const res = await axios.patch(`/users/me`, data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [CACHE_KEYS.USER_INFO] }),
    onError: (error: any) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, {
          description: error.detail,
        });
      } else toast.error("Došlo je do greške prilikom ažuriranja podataka.");
    },
  });
}

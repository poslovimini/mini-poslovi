import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/hooks";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import type { UserRole } from "../types";
import { isProblemDetailsError } from "@/lib/axios";
import { toast } from "sonner";

export type UpdateUserRequest = {
  isEnabled: boolean;
  role: UserRole;
};

export function useUpdateUser(userId: string) {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (dto: UpdateUserRequest) => {
      const res = await axios.patch(`users/${userId}`, dto);
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.USERS] });
      qc.invalidateQueries({ queryKey: [CACHE_KEYS.USERS, userId] });
    },
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom ažuriranja korisnika.");
      }
    },
  });
}

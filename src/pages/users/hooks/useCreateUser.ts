import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import type { createUserSchemaValidation } from "@/schemas/users";
import { CACHE_KEYS } from "@/utils/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";

export type CreateUserSchema = zod.infer<
  ReturnType<typeof createUserSchemaValidation>
>;

export function useCreateUser() {
  const qc = useQueryClient();
  const axios = useAxios();

  return useMutation({
    mutationFn: async (dto: CreateUserSchema) => {
      const res = await axios.post("users", dto);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [CACHE_KEYS.USERS] }),
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, { description: error.detail });
      } else {
        toast.error("Došlo je do greške prilikom kreiranja korisnika.");
      }
    },
  });
}

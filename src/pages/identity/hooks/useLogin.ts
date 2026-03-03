import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import type { loginSchemaValidation } from "@/schemas";
import type { AuthUser } from "@/utils/router-auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";

export type LoginSchema = zod.infer<ReturnType<typeof loginSchemaValidation>>;

export function useLogin() {
  const axios = useAxios();

  return useMutation({
    mutationFn: async (data: LoginSchema) => {
      const res = await axios.post<AuthUser>("login", data);
      return res.data;
    },

    // Optional error handler
   /* onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, {
          description: error.detail,
        });
      } else toast.error("Došlo je do greške prilikom prijave.");
    },*/
  });
}

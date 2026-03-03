import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import type { registerSchemaValidation } from "@/schemas/auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";

export type RegisterSchema = Omit<
  zod.infer<ReturnType<typeof registerSchemaValidation>>,
  "confirmPassword"
>;

export function useRegister() {
  const axios = useAxios();

  return useMutation({
    mutationFn: async (data: RegisterSchema) => {
      const res = await axios.post("register", data);
      return res.data;
    },

    // Optional error handler
    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, {
          description: error.detail,
        });
      } else toast.error("Došlo je do greške prilikom prijave.");
    },
  });
}

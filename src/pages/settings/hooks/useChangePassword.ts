import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as zod from "zod";
import { passwordSchemaValidation } from "@/schemas/auth";
import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";

export type ChangePasswordSchema = zod.infer<
  ReturnType<typeof passwordSchemaValidation>
>;

export function useChangePassword() {
  const axios = useAxios();

  return useMutation({
    mutationFn: async (data: ChangePasswordSchema) => {
      const res = await axios.post(`users/change-password`, data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Lozinka je uspješno promijenjena.");
    },
    onError: (error: any) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, {
          description: error.detail,
        });
      } else toast.error("Došlo je do greške prilikom promjene lozinke.");
    },
  });
}

import { useAxios } from "@/hooks";
import { isProblemDetailsError } from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useLogout() {
  const axios = useAxios();

  return useMutation({
    mutationFn: async () => {
      await axios.post("logout");
    },

    onError: (error) => {
      if (isProblemDetailsError(error)) {
        toast.error(error.title, {
          description: error.detail,
        });
      } else {
        toast.error("Došlo je do greške prilikom odjave.");
      }
    },
  });
}

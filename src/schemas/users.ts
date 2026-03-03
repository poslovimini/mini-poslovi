import { UserRole } from "@/pages/users/types";
import { z } from "zod";

const createUserSchemaValidation = () =>
  z.object({
    displayName: z
      .string()
      .refine((val) => val.length > 0, {
        message: "Ime je obavezno",
      })
      .refine((val) => val.length >= 5, {
        message: "Ime name mora imati barem 5 karaktera",
      }),

    email: z
      .string()
      .refine((val) => val.length > 0, {
        message: "Email adresa je obavezna",
      })
      .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: "Email adresa nije u ispravnom formatu",
      }),

    password: z
      .string()
      .refine((val) => val.length > 0, {
        message: "Lozinka je obavezna",
      })
      .refine((val) => val.length >= 5, {
        message: "Lozinka mora imati barem 5 karaktera",
      }),

    role: z.enum(UserRole, { error: "Morate izabrati rolu" }),
  });

export { createUserSchemaValidation };

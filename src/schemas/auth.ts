import { z } from "zod";

const loginSchemaValidation = () => {
  return z.object({
    email: z
      .string()
      .refine((val) => val.length > 0, { message: "Email adresa je obavezna" })
      .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: "Email adresa nije u ispravnom formatu",
      }),
    password: z.string().refine((val) => val.length > 0, {
      message: "Lozinka je obavezna",
    }),
    rememberMe: z.boolean(),
  });
};

const registerSchemaValidation = () => {
  return z
    .object({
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

      confirmPassword: z.string().refine((val) => val.length > 0, {
        message: "Potvrdite lozinku",
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Lozinke se ne podudaraju",
      path: ["confirmPassword"],
    });
};

const passwordSchemaValidation = () => {
  return z
    .object({
      currentPassword: z.string().refine((val) => val.length > 0, {
        message: "Lozinka je obavezna",
      }),
      newPassword: z
        .string()
        .refine((val) => val.length > 0, {
          message: "Nova lozinka je obavezna",
        })
        .refine((val) => val.length >= 5, {
          message: "Lozinka mora imati barem 5 karaktera",
        }),

      confirmPassword: z.string().refine((val) => val.length > 0, {
        message: "Potvrdite lozinku",
      }),
    })
    .refine((data) => data.newPassword !== data.currentPassword, {
      message: "Nova lozinka se ne može podudarati sa trenutnom",
      path: ["newPassword"],
    })
    .refine((data) => data.confirmPassword === data.newPassword, {
      message: "Lozinke se ne podudaraju",
      path: ["confirmPassword"],
    });
};

const userInfoSchemaValidation = () => {
  return z.object({
    displayName: z
      .string()
      .refine((val) => val.length > 0, {
        message: "Ime je obavezno",
      })
      .refine((val) => val.length >= 5, {
        message: "Ime name mora imati barem 5 karaktera",
      }),

    phoneNumber: z
      .string()
      .optional()
      .refine((val) => !val || /^\+?[0-9 ]{6,20}$/i.test(val), {
        message: "Unesite validan broj telefona",
      }),

    location: z
      .string()
      .optional()
      .refine((val) => !val || val.length >= 2, {
        message: "Lokacija mora imati najmanje 2 karaktera",
      }),
  });
};

export {
  loginSchemaValidation,
  registerSchemaValidation,
  passwordSchemaValidation,
  userInfoSchemaValidation,
};

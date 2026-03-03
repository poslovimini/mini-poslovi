import { z } from "zod";

const isEmailValid = (email: string) =>
  z.string().email().safeParse(email).success;

const isPositive = (num: number) =>
  z.number().positive().safeParse(num).success;

const isNegative = (num: number) =>
  z.number().negative().safeParse(num).success;

const stringArrayFromQuery = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .transform((val) => {
    if (!val) return undefined;
    return Array.isArray(val) ? val : [val];
  });

export { isEmailValid, isPositive, isNegative, stringArrayFromQuery };

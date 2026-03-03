import {
  JobAdCategory,
  JobAdPriceType,
  JobAdStatus,
} from "@/pages/job-ads/types";
import { JobAdSortFields } from "@/pages/job-ads/utils";
import { z } from "zod";

const upsertJobAdSchema = () =>
  z
    .object({
      title: z.string().min(1, "Naslov je obavezan"),
      description: z.string().optional(),
      price: z.number().positive("Cijena mora biti pozitivna").nullable(),
      location: z.string().min(1, "Grad je obavezan"),
      address: z.string().min(1, "Adresa je obavezna"),
      contactPhone: z
        .string()
        .min(3, "Broj telefona je obavezan")
        .regex(/^[0-9+\-\s]{6,20}$/, {
          message: "Neispravan format broja",
        }),
      category: z
        .enum(JobAdCategory, { error: "Morate izabrati kategoriju" })
        .refine((v) => v !== JobAdCategory.All, "Morate izabrati kategoriju"),
      priceType: z.enum(JobAdPriceType),
      highlighted: z.boolean().optional(),
    })
    .refine(
      (data) => {
        const requiresPrice =
          data.priceType === JobAdPriceType.Fixed ||
          data.priceType === JobAdPriceType.PerHour;

        if (requiresPrice) {
          return data.price !== null && data.price > 0;
        }

        return true;
      },
      {
        message: "Morate unijeti cijenu osim ako je 'Po dogovoru'",
        path: ["price"],
      }
    );

const manageJobAdFiltersSchema = () =>
  z.object({
    p: z.number().default(1),
    ps: z.number().default(9),
    q: z.string().optional(),

    cat: z
      .array(z.enum(JobAdCategory).refine((v) => v !== JobAdCategory.All))
      .optional(),
    sts: z.array(z.enum(JobAdStatus)).optional(),
  });

const jobAdFiltersSchema = () =>
  z.object({
    p: z.number().default(1),
    ps: z.number().default(12),
    l: z.array(z.string()).optional(),
    q: z.string().optional(),
    cat: z.array(z.enum(JobAdCategory)).optional(),
    sts: z
      .array(z.enum(JobAdStatus))
      .default([JobAdStatus.Available, JobAdStatus.Reserved])
      .optional(),
    pt: z.array(z.enum(JobAdPriceType)).optional(),
    pr: z.tuple([z.number(), z.number()]).optional(),
    sf: z.enum(JobAdSortFields).default("date"),
    sd: z.enum(["asc", "desc"]).default("asc"),
  });

export { jobAdFiltersSchema, manageJobAdFiltersSchema, upsertJobAdSchema };

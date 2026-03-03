import type {
  jobAdFiltersSchema,
  manageJobAdFiltersSchema,
} from "@/schemas/job-ads";
import * as zod from "zod";

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export type InfiniteScrollResult<T> = {
  items: T[];
  nextPage?: number;
};

export type JobAdSortField = "date" | "title" | "price";
export type SortDirection = "asc" | "desc";

export enum JobAdCategory {
  All = 0,
  Assembly,
  Mounting,
  Moving,
  Cleaning,
  OutdoorHelp,
  HomeRepairs,
  Painting,
  Plumbing,
  ElectricalHelp,
}

export enum JobAdStatus {
  Available = 1,
  Reserved = 2,
  Completed = 3,
  Deleted = 4,
  Restricted = 5,
}

export enum JobAdPriceType {
  ByAgreement = 1,
  Fixed = 2,
  PerHour = 3,
}

export type JobAd = {
  adId: string;
  userId: string;
  userDisplayName: string;
  title: string;
  description?: string;
  price?: number;
  location: string;
  address: string;
  contactPhone: string;
  category: JobAdCategory;
  status: JobAdStatus;
  priceType: JobAdPriceType;
  createdAt: string;
  isHighlighted?: boolean;
};

export type JobAdDetails = {
  adId: string;
  userId: string;
  userDisplayName: string;
  title: string;
  description?: string;
  price?: number;
  location: string;
  address: string;
  contactPhone: string;
  category: JobAdCategory;
  status: JobAdStatus;
  priceType: JobAdPriceType;
  createdAt: string;
  isHighlighted?: boolean;
};

export type JobAdInfo = {
  adId: string;
  title: string;
  description?: string;
  price?: number;
  location: string;
  address: string;
  contactPhone: string;
  category: JobAdCategory;
  status: JobAdStatus;
  priceType: JobAdPriceType;
};

export type ManagedJobAd = {
  adId: string;
  userId: string;
  userDisplayName: string;
  title: string;
  description?: string;
  price?: number;
  location: string;
  address: string;
  contactPhone: string;
  category: JobAdCategory;
  status: JobAdStatus;
  priceType: JobAdPriceType;
  createdAt: string;
};

export type JobAdFilters = zod.infer<ReturnType<typeof jobAdFiltersSchema>>;
export type ManagedJobAdFilters = zod.infer<
  ReturnType<typeof manageJobAdFiltersSchema>
>;

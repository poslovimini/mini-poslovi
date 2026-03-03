import {
  BrushIcon,
  CableIcon,
  DrillIcon,
  DropletIcon,
  HomeIcon,
  PaintRollerIcon,
  TreesIcon,
  TrendingUpIcon,
  TruckIcon,
  WrenchIcon,
} from "lucide-react";
import { JobAdCategory, JobAdPriceType, JobAdStatus } from "./types";
import { arrayToMap } from "@/lib/utils";

export const JobAdPriceTypes = [
  { id: JobAdPriceType.Fixed, label: "Fiksna cijena", value: "fixed" },
  { id: JobAdPriceType.PerHour, label: "Po satu", value: "per_hour" },
  {
    id: JobAdPriceType.ByAgreement,
    label: "Po dogovoru",
    value: "by_agreement",
  },
];

export const JobAdPriceMap = arrayToMap(JobAdPriceTypes, (x) => [x.id, x]);

export const JobAdCategories = [
  {
    id: JobAdCategory.All,
    label: "Aktuelno",
    value: "aktuelno",
    Icon: TrendingUpIcon,
  },
  {
    id: JobAdCategory.Assembly,
    label: "Sklapanje",
    value: "sklapanje",
    Icon: WrenchIcon,
  },
  {
    id: JobAdCategory.Mounting,
    label: "Montaža",
    value: "montaza",
    Icon: DrillIcon,
  },
  {
    id: JobAdCategory.Moving,
    label: "Selidbe",
    value: "selidbe",
    Icon: TruckIcon,
  },
  {
    id: JobAdCategory.Cleaning,
    label: "Čišćenje",
    value: "ciscenje",
    Icon: BrushIcon,
  },
  {
    id: JobAdCategory.OutdoorHelp,
    label: "Pomoć na otvorenom",
    value: "pomoc-na-otvorenom",
    Icon: TreesIcon,
  },
  {
    id: JobAdCategory.HomeRepairs,
    label: "Kućne popravke",
    value: "kucne-popravke",
    Icon: HomeIcon,
  },
  {
    id: JobAdCategory.Painting,
    label: "Farbanje",
    value: "farbanje",
    Icon: PaintRollerIcon,
  },
  {
    id: JobAdCategory.Plumbing,
    label: "Vodoinstalaterski radovi",
    value: "vodoinstalater",
    Icon: DropletIcon,
  },
  {
    id: JobAdCategory.ElectricalHelp,
    label: "Električarski radovi",
    value: "elektricar",
    Icon: CableIcon,
  },
];

export const JobCategoryMap = arrayToMap(JobAdCategories, (x) => [x.id, x]);

export const JobAdStatuses = [
  { id: JobAdStatus.Available, label: "Dostupan", value: "dostupan" },
  { id: JobAdStatus.Reserved, label: "Zauzet", value: "zauzet" },
  { id: JobAdStatus.Completed, label: "Završen", value: "završen" },
  { id: JobAdStatus.Deleted, label: "Obrisan", value: "obrisan" },
  { id: JobAdStatus.Restricted, label: "Blokiran", value: "blokiran" },
];

export const JobStatusMap = arrayToMap(JobAdStatuses, (x) => [x.id, x]);

export const JobAdSortFields = ["title", "price", "date"] as const;

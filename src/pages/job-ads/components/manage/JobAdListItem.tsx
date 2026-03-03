import { Badge, badgeVariants } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, formatDateDistance } from "@/lib/utils";
import {
  CircleQuestionMarkIcon,
  ClockIcon,
  TagIcon,
  TimerIcon,
} from "lucide-react";
import { JobAdPriceType, JobAdStatus, type ManagedJobAd } from "../../types";
import ManageJobAdPopup from "./ManageJobAdPopup";
import { JobCategoryMap, JobStatusMap } from "../../utils";
import type { VariantProps } from "class-variance-authority";

type JobAdListItemProps = {
  item: ManagedJobAd;
};

export default function JobAdListItem({ item }: JobAdListItemProps) {
  const jobCategory = JobCategoryMap.get(item.category);
  const jobStatus = JobStatusMap.get(item.status);
  if (!jobCategory || !jobStatus) return null;

  const isDeletedOrRestricted =
    item.status == JobAdStatus.Deleted || item.status == JobAdStatus.Restricted;
  const statusBadge = getJobAdStatusBadge(item.status);
  return (
    <Card
      className={cn(
        "relative z-20 bg-card shadow-md rounded-xl hover:shadow-lg transition-shadow flex flex-col w-full"
      )}
    >
      <CardHeader className={cn(isDeletedOrRestricted && "opacity-50")}>
        <CardTitle className="text-base font-medium line-clamp-2 text-foreground/90 leading-tight">
          {item.title}
        </CardTitle>

        <CardDescription>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            objavljeno {formatDateDistance(item.createdAt)}
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent
        className={cn(
          "text-sm flex flex-col flex-1 gap-5",
          isDeletedOrRestricted && "opacity-50"
        )}
      >
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-1 flex-1">
          <div className="flex items-start gap-2 leading-tight">
            <span className="text-foreground/70">Status:</span>
            <Badge className="self-start font-normal!" variant={statusBadge}>
              {jobStatus.label}
            </Badge>
          </div>

          <InfoRow
            label="Kategorija"
            value={jobCategory.label}
            className="[&>p]:font-medium"
          />
          <InfoRow label="Grad" value={item.location} />
          <InfoRow label="Adresa" value={item.address} />

          {/* DESCRIPTION & ACTIONS */}
          <div className="flex flex-col gap-2.5 col-span-2 pt-3">
            <p
              className={cn(
                "mt-auto",
                item.description
                  ? "text-foreground/85 line-clamp-2"
                  : "text-muted-foreground italic"
              )}
            >
              {item.description || "Nema opisa..."}
            </p>

            <div className="flex justify-between items-center">
              <PriceBlock price={item.price} type={item.priceType} />
            </div>
          </div>
        </div>
      </CardContent>
      <ManageJobAdPopup item={item} className="absolute bottom-3 right-3" />
    </Card>
  );
}

const InfoRow = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) => (
  <div className={cn("flex items-start gap-2 leading-tight", className)}>
    <span className="text-foreground/70">{label}:</span>
    <p>{value}</p>
  </div>
);

const PriceBlock = ({
  price,
  type,
}: {
  price?: number;
  type: JobAdPriceType;
}) => {
  const { priceLabel, currencyLabel, Icon } = getPriceMeta(price, type);

  if (!price) {
    return (
      <PriceWrapper
        label="Cijena"
        Icon={Icon}
        value={<span className="font-medium text-base">Po dogovoru</span>}
      />
    );
  }

  return (
    <PriceWrapper
      label={priceLabel}
      Icon={Icon}
      value={
        <>
          <span className="text-lg font-bold">{price.toFixed(2)}</span>
          <span className="text-lg">{currencyLabel}</span>
        </>
      }
    />
  );
};

function getPriceMeta(price: number | undefined, type: JobAdPriceType) {
  const priceLabel =
    type === JobAdPriceType.Fixed
      ? "Fiksna cijena"
      : type === JobAdPriceType.PerHour
        ? "Cijena po satu"
        : "Cijena";

  const currencyLabel = type === JobAdPriceType.PerHour ? "KM/sat" : "KM";

  let Icon;
  if (price == null) {
    Icon = (
      <CircleQuestionMarkIcon
        className="size-4 min-w-4 text-muted-foreground"
        strokeWidth={1.75}
      />
    );
  } else if (type === JobAdPriceType.Fixed) {
    Icon = (
      <TagIcon
        className="size-4 min-w-4 text-muted-foreground"
        strokeWidth={1.75}
      />
    );
  } else {
    Icon = (
      <TimerIcon
        className="size-4 min-w-4 text-muted-foreground"
        strokeWidth={1.75}
      />
    );
  }

  return { priceLabel, currencyLabel, Icon };
}

const PriceWrapper = ({
  label,
  Icon,
  value,
}: {
  label: string;
  Icon: React.ReactNode;
  value: React.ReactNode;
}) => (
  <div className="flex flex-col gap-0.5">
    <div className="flex items-center gap-1">
      {Icon}
      <span className="text-muted-foreground text-sm">{label}</span>
    </div>
    <div className="flex items-center gap-1 mt-0.5">{value}</div>
  </div>
);

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

export function getJobAdStatusBadge(status: JobAdStatus): BadgeVariant {
  switch (status) {
    case JobAdStatus.Deleted:
    case JobAdStatus.Restricted:
      return "destructive";
    case JobAdStatus.Available:
      return "default";
    case JobAdStatus.Reserved:
      return "secondary";
    case JobAdStatus.Completed:
      return "outline";
    default:
      return "default";
  }
}

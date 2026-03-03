import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks";
import { cn, formatDateDistance } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";
import { differenceInDays } from "date-fns";
import {
  CircleQuestionMarkIcon,
  ClockIcon,
  LockIcon,
  MapPinIcon,
  PhoneIcon,
  PinIcon,
  SearchIcon,
  TagIcon,
  TimerIcon,
} from "lucide-react";
import { JobAdPriceType, type JobAd } from "../../types";
import { JobCategoryMap, JobStatusMap } from "../../utils";

type JobAdListItemProps = {
  item: JobAd;
};

export default function JobAdListItem({ item }: JobAdListItemProps) {
  const { isAuthenticated } = useAuth();
  const jobCategory = JobCategoryMap.get(item.category);
  const jobStatus = JobStatusMap.get(item.status);
  if (!jobCategory || !jobStatus) return null;

  const CategoryIcon = jobCategory.Icon;
  const hideDetails = !isAuthenticated;

  return (
    <>
      {item.isHighlighted && <HighlightCardPin />}

      <Card
        className={cn(
          "relative z-20 bg-card shadow-md rounded-xl hover:shadow-lg transition-shadow flex flex-col flex-1",
          item.isHighlighted && "border-primary/50 border-2"
        )}
      >
        {/* HEADER */}
        <CardHeader>
          <CardTitle className="text-lg font-medium line-clamp-2 text-foreground/90 leading-tight">
            {item.title}
          </CardTitle>

          <CardDescription>
            <div className="flex items-center gap-2">
              {differenceInDays(Date.now(), item.createdAt) < 1 && (
                <Badge
                  variant="default"
                  className="text-xs bg-primary/85 transition-colors"
                >
                  Novi oglas
                </Badge>
              )}

              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <ClockIcon className="h-3.5 w-3.5" />
                objavljeno {formatDateDistance(item.createdAt)}
              </div>
            </div>
          </CardDescription>
        </CardHeader>

        {/* CONTENT */}
        <CardContent className="text-sm flex flex-col flex-1 gap-5">
          <div className="grid grid-cols-2 gap-4">
            <InfoRow
              icon={
                item.price == null ? (
                  <CircleQuestionMarkIcon
                    className="size-5 min-w-5 text-muted-foreground mt-1.5"
                    strokeWidth={1.75}
                  />
                ) : item.priceType == JobAdPriceType.Fixed ? (
                  <TagIcon
                    className="size-5 min-w-5 text-muted-foreground mt-1.5"
                    strokeWidth={1.75}
                  />
                ) : (
                  <TimerIcon
                    className="size-5 min-w-5 text-muted-foreground mt-1.5"
                    strokeWidth={1.75}
                  />
                )
              }
            >
              <PriceBlock price={item.price} type={item.priceType} />
            </InfoRow>

            <InfoRow
              icon={
                <CategoryIcon
                  className="size-5 min-w-5 text-muted-foreground mt-1"
                  strokeWidth={1.75}
                />
              }
              className="flex-row-reverse text-right"
            >
              <CategoryBlock
                category={jobCategory.label}
                jobStatus={jobStatus}
              />
            </InfoRow>

            {!hideDetails && (
              <>
                <InfoRow
                  icon={
                    <MapPinIcon
                      className="size-5 min-w-5 text-muted-foreground mt-1"
                      strokeWidth={1.75}
                    />
                  }
                >
                  <LocationBlock
                    location={item.location}
                    address={item.address}
                  />
                </InfoRow>

                <InfoRow
                  icon={
                    <PhoneIcon
                      className="size-5 min-w-5 text-muted-foreground mt-1.5"
                      strokeWidth={1.75}
                    />
                  }
                  className="flex-row-reverse text-right"
                >
                  <UserBlock
                    user={item.userDisplayName}
                    phone={item.contactPhone}
                  />
                </InfoRow>
              </>
            )}
          </div>
          {!hideDetails ? (
            <>
              {item.description ? (
                <p className="text-foreground/85 line-clamp-2 col-span-2 mt-auto pt-1">
                  {item.description}
                </p>
              ) : (
                <p className="text-muted-foreground italic mt-auto pt-1">
                  Nema opisa...
                </p>
              )}

              <Link to={ENDPOINTS.JOB_AD_DETAILS} params={{ adId: item.adId }}>
                <Button
                  size={"sm"}
                  variant={"secondary"}
                  className="hover:[&>svg]:scale-105 sm:self-start self-end font-normal"
                >
                  <SearchIcon className="rotate-90 h-3.5 transition-all duration-200" />
                  Pogledaj detalje
                </Button>
              </Link>
            </>
          ) : (
            <LockedDetailsSkeleton />
          )}
        </CardContent>
      </Card>
    </>
  );
}

const InfoRow = ({
  icon,
  children,
  className,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-row items-start gap-2", className)}>
      {icon}
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
};

const LockedDetailsSkeleton = () => (
  <div className="relative items-stretch justify-start w-full flex flex-col col-span-2 gap-y-4 gap-x-4 mt-auto">
    <div className="flex flex-row dark:opacity-20 opacity-40 gap-4 p-1.5">
      <div className="flex flex-1 flex-row items-start gap-1">
        <div className="rounded-md bg-accent size-5" />
        <div className="flex flex-col gap-0.5">
          <div className="rounded-md bg-accent h-5 w-28" />
          <div className="rounded-md bg-accent h-4 w-20" />
        </div>
      </div>

      <div className="flex flex-1 flex-row-reverse items-start gap-1">
        <div className="rounded-md bg-accent size-5" />
        <div className="flex flex-col items-end gap-0.5">
          <div className="rounded-md bg-accent h-5 w-20" />
          <div className="rounded-md bg-accent h-4 w-16" />
        </div>
      </div>
    </div>
    <div className="flex flex-col gap-1 p-1.5 -mt-3">
      <div className="rounded-md bg-accent sm:w-[80%] h-4.5 opacity-20" />
    </div>

    <div className="w-full h-full flex flex-col items-center justify-center absolute z-10 bg-muted/5 border border-border/50 rounded-md">
      <LockIcon strokeWidth={1.35} className="size-7 text-foreground/65" />
      <p className="text-sm text-muted-foreground">
        Prijavite se da vidite detalje
      </p>
    </div>
  </div>
);

const PriceBlock = ({
  price,
  type,
}: {
  price?: number;
  type: JobAdPriceType;
}) => {
  const priceLabel =
    type == JobAdPriceType.Fixed ? "Fiksna cijena" : "Cijena po satu";
  const currencyLabel = type == JobAdPriceType.Fixed ? "KM" : "KM/sat";

  if (!price)
    return (
      <>
        <span className="font-semibold text-[17px] leading-none mt-0.5">
          Po dogovoru
        </span>
        <p className="text-muted-foreground text-[13px]">Cijena na upit</p>
      </>
    );

  return (
    <>
      <div className="flex items-center gap-1 mt-0.5">
        <span className="text-lg font-bold leading-none">
          {price.toFixed(2)}
        </span>
        <span className="text-base leading-none">{currencyLabel}</span>
      </div>
      <p className="text-muted-foreground text-[13px]">{priceLabel}</p>
    </>
  );
};

const LocationBlock = ({
  location,
  address,
}: {
  location: string;
  address: string;
}) => (
  <>
    <span className="sm:text-base text-[15px] font-medium leading-tight">
      {location}
    </span>
    <span className="text-muted-foreground text-[13px] leading-tight">
      {address}
    </span>
  </>
);

const CategoryBlock = ({
  category,
  jobStatus,
}: {
  category: string;
  jobStatus: { label: string } | undefined;
}) => (
  <>
    <span className="text-[15px] leading-none">{category}</span>
    {jobStatus && (
      <Badge
        className="self-start font-normal! ml-auto mt-[3px]"
        variant={jobStatus.label === "Dostupan" ? "secondary" : "outline"}
      >
        {jobStatus.label}
      </Badge>
    )}
  </>
);

const UserBlock = ({ user, phone }: { user: string; phone: string }) => (
  <>
    <span className="sm:text-base text-[15px] leading-tight">{user}</span>
    <span className="text-muted-foreground text-[13px] leading-tight">
      {phone}
    </span>
  </>
);

const HighlightCardPin = () => (
  <PinIcon
    strokeWidth={1.25}
    className="absolute z-50 sm:size-9 size-8 -rotate-45 -inset-0.5 text-foreground fill-background"
  />
);

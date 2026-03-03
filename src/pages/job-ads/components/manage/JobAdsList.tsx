import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { Navigate, useNavigate } from "@tanstack/react-router";
import { GhostIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { useGetManagedJobAds } from "../../hooks/useGetManagedJobAds";
import JobAdListItem from "./JobAdListItem";
import { ListPagination } from "../ListPagination";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import type { ManagedJobAdFilters } from "../../types";

interface JobAdsListProps {
  filters: ManagedJobAdFilters;
}

export default function JobAdsList({ filters }: JobAdsListProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null | string>(
    null
  );
  const navigate = useNavigate();
  const { user } = useAuth();
  if (!user) return null;

  const jobAds = useGetManagedJobAds(user.userId, filters);

  const totalPages = Math.max(
    1,
    Math.ceil((jobAds.data?.total || 0) / filters.ps)
  );

  if (jobAds.isLoading)
    return (
      <JobAdsListContainer>
        <JobAdListLoader />
      </JobAdsListContainer>
    );

  const hasActiveFilters =
    filters.cat != undefined ||
    filters.sts != undefined ||
    filters.p > 1 ||
    filters.q != undefined;

  if (!jobAds.data || jobAds.data.items.length === 0)
    return <EmptyListPlaceholder hasActiveFilters={hasActiveFilters} />;

  return (
    <div className="flex flex-col gap-6 flex-1">
      <JobAdsListContainer>
        {jobAds?.data?.items?.map((item) => {
          return (
            <div
              key={item.adId}
              className="relative group p-1.5 w-full self-stretch flex"
              onMouseEnter={() => setHoveredIndex(item.adId)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <AnimatePresence>
                {hoveredIndex === item.adId && (
                  <motion.span
                    className="absolute inset-0 w-full bg-primary/15 dark:bg-primary/15 block rounded-2xl"
                    layoutId="hoverBackground"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 0.6,
                      transition: { duration: 0.2 },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.2, delay: 0.35 },
                    }}
                  />
                )}
              </AnimatePresence>
              <JobAdListItem item={item} />
            </div>
          );
        })}
      </JobAdsListContainer>
      {totalPages > 1 && (
        <ListPagination
          className="mt-auto"
          page={filters?.p}
          totalPages={totalPages}
          onPageChange={(p) => {
            navigate({
              to: ENDPOINTS.MANAGE_JOB_ADS,
              search: {
                ...filters,
                p,
              },
            });
          }}
        />
      )}
    </div>
  );
}

export const JobAdListLoader = () => {
  const numOfItems = 9;
  const loadingItems = Array.from({ length: numOfItems }, (_, i) => i);

  return loadingItems.map((i) => (
    <div
      key={i}
      className="relative z-20 bg-card shadow-md border rounded-xl p-6 m-1.5 flex flex-col gap-5"
    >
      <div className="space-y-1.5">
        <Skeleton className="h-6 w-[70%]" />
        <div className="flex items-center gap-1">
          <Skeleton className="h-4 w-4 rounded-md" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5">
        <InfoRowSkeleton>
          <Skeleton className="h-4 w-20" />
        </InfoRowSkeleton>

        <InfoRowSkeleton>
          <Skeleton className="h-4 w-28" />
        </InfoRowSkeleton>

        <InfoRowSkeleton>
          <Skeleton className="h-4 w-16" />
        </InfoRowSkeleton>

        <InfoRowSkeleton>
          <Skeleton className="h-4 w-32" />
        </InfoRowSkeleton>
      </div>
      <div className="flex flex-col gap-1">
        <Skeleton className="h-4 w-full" />
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-start gap-2">
          <Skeleton className="h-5 w-5 rounded-md" />
          <div className="flex flex-col gap-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-20" />
          </div>
        </div>
        <Skeleton className="h-8 w-10 rounded-md" />
      </div>
    </div>
  ));
};

const InfoRowSkeleton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-start gap-2", className)}>
    <Skeleton className="w-14 h-4 rounded-md" />
    <div className="flex flex-col gap-1">{children}</div>
  </div>
);

export const EmptyListPlaceholder = ({
  hasActiveFilters,
}: {
  hasActiveFilters: boolean;
}) => {
  const navigate = useNavigate();

  const onCreateNewJobAd = () => {
    navigate({ to: ENDPOINTS.NEW_JOB_AD });
  };

  return (
    <Empty className="py-12 sm:-translate-y-12">
      <EmptyHeader className="max-w-md">
        <EmptyMedia variant="icon" className="mb-0 p-6 bg-accent">
          <GhostIcon className="size-7" strokeWidth={1.25} />
        </EmptyMedia>

        {hasActiveFilters ? (
          <>
            <EmptyTitle>Nema rezultata</EmptyTitle>
            <EmptyDescription>
              Nijedan oglas ne odgovara trenutno odabranim filterima. Pokušajte
              ukloniti ili promijeniti filtere.
            </EmptyDescription>
          </>
        ) : (
          <>
            <EmptyTitle>Nema kreiranih oglasa</EmptyTitle>
            <EmptyDescription>
              Još uvijek nije kreiran nijedan oglas. Nakon što dodate prvi
              oglas, on će se pojaviti na listi i biće vidljiv drugim
              korisnicima.
            </EmptyDescription>
          </>
        )}
      </EmptyHeader>

      <EmptyContent>
        {!hasActiveFilters && (
          <Button onClick={onCreateNewJobAd}>Kreirajte novi oglas</Button>
        )}
      </EmptyContent>
    </Empty>
  );
};

const JobAdsListContainer = ({ children }: { children?: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-2.5">
    {children}
  </div>
);

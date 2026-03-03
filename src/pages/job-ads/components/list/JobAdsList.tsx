import { ThreeDotLoader } from "@/components/custom/loader";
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
import { cn } from "@/lib/utils";
import { GhostIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { useGetJobAds } from "../../hooks/useGetJobAds";
import JobAdListItem from "./JobAdListItem";
import type { JobAdFilters } from "../../types";
import { useNavigate } from "@tanstack/react-router";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { useAuth } from "@/hooks";

type JobAdsListProps = {
  filters: JobAdFilters;
};

export default function JobAdsList({ filters }: JobAdsListProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null | string>(
    null
  );
  const jobAds = useGetJobAds(filters);

  const { ref, inView } = useInView({
    threshold: 0,
  });

  useEffect(() => {
    if (inView && jobAds.hasNextPage && !jobAds.isFetchingNextPage) {
      jobAds.fetchNextPage();
    }
  }, [inView]);

  if (jobAds.isLoading)
    return (
      <JobAdsListContainer>
        <JobAdsListLoader />
      </JobAdsListContainer>
    );

  if (!jobAds.data?.pages?.some((x) => x.items?.length > 0))
    return <EmptyListPlaceholder />;

  return (
    <>
      <JobAdsListContainer>
        {jobAds.data?.pages.map((result) =>
          result.items.map((item) => {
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
          })
        )}
      </JobAdsListContainer>
      {/* Infinite scroll loader */}
      <div ref={ref} className="h-10 flex justify-center items-center w-full">
        {jobAds.isFetchingNextPage && <ThreeDotLoader />}
      </div>
    </>
  );
}

const JobAdsListLoader = () => {
  const numOfItems = 9;
  const loadingItems = Array.from({ length: numOfItems }, (_, index) => index);

  return (
    <>
      {loadingItems.map((item) => (
        <div
          key={item}
          className="relative z-20 bg-card shadow-md border rounded-xl p-6 m-1.5 flex flex-col gap-6"
        >
          {/* HEADER */}
          <div className="space-y-1.5">
            <Skeleton className="h-6 w-[80%]" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-44" />
            </div>
          </div>

          {/* GRID WITH 4 INFO BLOCKS */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            {/* Price */}
            <InfoRowSkeleton>
              <Skeleton className="h-6 w-28" />
              <Skeleton className="h-4 w-20" />
            </InfoRowSkeleton>

            {/* Category + badge */}
            <InfoRowSkeleton className="flex-row-reverse text-right">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-4 w-16 ml-auto" />
            </InfoRowSkeleton>

            {/* Location */}
            <InfoRowSkeleton>
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-28" />
            </InfoRowSkeleton>

            {/* User + phone */}
            <InfoRowSkeleton className="flex-row-reverse text-right">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-20 ml-auto" />
            </InfoRowSkeleton>
          </div>

          {/* DESCRIPTION */}
          <div className="flex flex-col gap-0.5">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      ))}
    </>
  );
};

/* Reusable skeleton row layout matching InfoRow */
const InfoRowSkeleton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-start gap-2", className)}>
    <Skeleton className="w-5 h-5 rounded-md" />
    <div className="flex flex-col gap-1">{children}</div>
  </div>
);

const EmptyListPlaceholder = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <Empty className="py-12">
      <EmptyHeader className="max-w-md">
        <EmptyMedia variant="icon" className="mb-0 p-6">
          <GhostIcon className="size-7" strokeWidth={1.15} />
        </EmptyMedia>
        <EmptyTitle>Nema oglasa</EmptyTitle>
        <EmptyDescription>
          Trenutno nema oglasa koji odgovaraju vašim kriterijumima pretrage.
          Pokušajte promijeniti ili ukloniti filtere.
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>
        {isAuthenticated && (
          <Button onClick={() => navigate({ to: ENDPOINTS.NEW_JOB_AD })}>
            Kreirajte novi oglas
          </Button>
        )}
      </EmptyContent>
    </Empty>
  );
};

const JobAdsListContainer = ({ children }: { children?: ReactNode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-4 sm:pb-4 sm:pt-3 pb-3">
    {children}
  </div>
);

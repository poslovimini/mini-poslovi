import { ScrollArea } from "@/components/ui/scroll-area";
import Background from "./components/Background";
import CtaSection from "./components/list/CtaSection";
import FiltersSection from "./components/list/FiltersSection";
import JobAdsList from "./components/list/JobAdsList";
import type { JobAdFilters } from "./types";

type JobAdsPageProps = {
  filters: JobAdFilters;
};

export default function JobAdsPage({ filters }: JobAdsPageProps) {
  return (
    <ScrollArea className="flex-1">
      <div className="relative h-full flex flex-col w-full">
        <Background />
        <div className="w-full container max-w-screen-2xl sm:py-12 py-7 sm:px-4 px-4 mx-auto h-full space-y-8">
          <CtaSection />
          <FiltersSection filters={filters} />
          <JobAdsList filters={filters} />
        </div>
      </div>
    </ScrollArea>
  );
}

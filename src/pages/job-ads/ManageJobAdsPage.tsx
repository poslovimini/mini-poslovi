import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import Background from "./components/Background";
import FiltersSection from "./components/manage/FiltersSection";
import JobAdsList from "./components/manage/JobAdsList";
import type { ManagedJobAdFilters } from "./types";

type ManageJobAdsPageProps = {
  filters: ManagedJobAdFilters;
};

export default function ManageJobAdsPage({ filters }: ManageJobAdsPageProps) {
  return (
    <ScrollArea className="flex-1 [&>div>div]:h-full">
      <Background />
      <div className="relative flex flex-col h-full">
        <div className="container flex flex-col max-w-screen-2xl sm:py-8 sm:pb-5 py-4 sm:px-5 px-4 flex-1 mx-auto relative">
          <PageHeader />
          <FiltersSection filters={filters} />
          <JobAdsList filters={filters} />
        </div>
      </div>
    </ScrollArea>
  );
}

const PageHeader = () => (
  <div className="">
    <div className="sm:space-y-1">
      <h2 className="sm:text-xl text-lg text-foreground font-semibold">
        Upravljajte oglasima
      </h2>
      <p className="text-muted-foreground text-sm">
        Upravljajte svojim oglasima na jednom mjestu.
      </p>
    </div>
    <Separator className="my-6" />
  </div>
);

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ListFilterIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { JobAdCategory, JobAdStatus, type JobAdFilters } from "../../types";
import { AdvancedFilters } from "./AdvancedFilters";
import CategoryTabs from "./CategoryTabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks";

type FiltersSectionProps = {
  filters: JobAdFilters;
};

export default function FiltersSection({ filters }: FiltersSectionProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState(filters.q);
  const [category, setCategory] = useState<JobAdCategory>(
    filters.cat?.[0] ?? JobAdCategory.All
  );

  const handleSearch = () => {
    navigate({
      to: ENDPOINTS.BROWSE_JOB_ADS,
      search: { ...filters, q: search },
    });
  };

  const handleChangeCategory = (category: JobAdCategory) => {
    setCategory(category);
    let categories: JobAdCategory[] | undefined = [category];
    if (category == JobAdCategory.All) categories = undefined;

    navigate({
      to: ENDPOINTS.BROWSE_JOB_ADS,
      search: { ...filters, cat: categories },
    });
  };

  const countActiveJobAdFilters = () => {
    let count = 0;

    if (filters.q?.trim()) count++;
    if (filters.l?.length) count += filters.l.length;
    if (filters.cat?.length) count += filters.cat.length;
    if (
      filters.sts &&
      !(
        filters.sts.length === 2 &&
        filters.sts.includes(JobAdStatus.Available) &&
        filters.sts.includes(JobAdStatus.Reserved)
      )
    ) {
      count += filters.sts.length;
    }
    if (filters.pt?.length) count += filters.pt.length;
    if (filters.pr) count++;
    return count;
  };

  const activeFilters = countActiveJobAdFilters();

  return (
    <div className="flex flex-col w-full">
      <div className="mx-auto w-full max-w-3xl flex flex-col sm:flex-row items-center gap-2">
        <div className="w-full sm:flex-1">
          <InputGroup className="flex-1 rounded-full bg-white/60 dark:bg-slate-900/40 sm:py-6 pl-4 py-5 w-full">
            <InputGroupInput
              placeholder="Pretražite željene oglase"
              value={search}
              type="search"
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                variant="secondary"
                className="shadow-xs sm:size-9 size-8 rounded-full p-0 mr-0.5"
                onClick={handleSearch}
              >
                <SearchIcon className="h-4 w-4" />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>

        {isAuthenticated && (
          <Button
            variant="secondary"
            size="lg"
            className="shadow-xs rounded-full relative sm:self-center self-end sm:min-w-24 min-w-28"
            onClick={() => setShowFilters((prev) => !prev)}
          >
            Svi filteri
            <ListFilterIcon
              className={cn(
                "h-4 w-4 transition-all duration-200",
                showFilters && "rotate-180"
              )}
            />
            {activeFilters > 0 && (
              <Badge className="rounded-full h-auto text-[11px] px-1.5 py-0 absolute -top-1 -right-1.5">
                {activeFilters > 10 ? "10+" : activeFilters}
              </Badge>
            )}
          </Button>
        )}
      </div>

      {/* Categories */}
      {!showFilters && (
        <CategoryTabs
          className={cn("transition-all duration-200", "sm:mt-12 mt-4")}
          category={category}
          onChangeCategory={handleChangeCategory}
        />
      )}

      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div
            key="filters"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full mx-auto px-1"
          >
            <AdvancedFilters filters={filters} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

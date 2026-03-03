import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { useAuth, useIsMobile } from "@/hooks";
import { cn } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { useNavigate } from "@tanstack/react-router";
import { FilterIcon, SearchIcon, XIcon } from "lucide-react";
import { useState } from "react";
import {
  JobAdCategory,
  JobAdStatus,
  type ManagedJobAdFilters,
} from "../../types";
import { JobAdCategories, JobCategoryMap, JobStatusMap } from "../../utils";

interface FiltersSectionProps {
  filters: ManagedJobAdFilters;
}

export default function FiltersSection({ filters }: FiltersSectionProps) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState(filters.q);
  const [selectedStatuses, setSelectedStatuses] = useState<JobAdStatus[]>(
    filters.sts ?? []
  );
  const [selectedCategories, setSelectedCategories] = useState<JobAdCategory[]>(
    filters.cat ?? []
  );

  const availableCategories = JobAdCategories.filter(
    (category) => category.id != JobAdCategory.All
  );

  const availableStatuses = isAdmin
    ? [
        JobAdStatus.Available,
        JobAdStatus.Reserved,
        JobAdStatus.Completed,
        JobAdStatus.Deleted,
        JobAdStatus.Restricted,
      ]
    : [JobAdStatus.Available, JobAdStatus.Reserved, JobAdStatus.Completed];

  const handleSearch = () => {
    navigate({
      to: ENDPOINTS.MANAGE_JOB_ADS,
      search: { ...filters, q: searchQuery },
    });
  };

  const handleStatusToggle = (status: JobAdStatus) => {
    const newStatuses = selectedStatuses.includes(status)
      ? selectedStatuses.filter((s) => s !== status)
      : [...selectedStatuses, status];
    setSelectedStatuses(newStatuses);
  };

  const handleCategoryToggle = (category: JobAdCategory) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((id) => id !== category)
      : [...selectedCategories, category];
    setSelectedCategories(newCategories);
  };

  const handleRemoveStatus = (status: JobAdStatus) => {
    const newStatuses = selectedStatuses.filter((s) => s !== status);
    setSelectedStatuses(newStatuses);
  };

  const handleRemoveCategory = (category: JobAdCategory) => {
    const newCategories = selectedCategories.filter((id) => id !== category);
    setSelectedCategories(newCategories);
  };

  const handleSelectAllCategories = () => {
    const allCategoryIds = availableCategories.map((cat) => cat.id);
    setSelectedCategories(allCategoryIds);
  };

  const handleClearAllFilters = () => {
    setSelectedStatuses([]);
    setSelectedCategories([]);
    setSearchQuery("");

    navigate({
      to: ENDPOINTS.MANAGE_JOB_ADS,
      search: {
        ...filters,
        p: 1,
        cat: undefined,
        sts: undefined,
        q: undefined,
      },
    });
  };

  const handleApplyFilters = () => {
    navigate({
      to: ENDPOINTS.MANAGE_JOB_ADS,
      search: {
        ...filters,
        p: 1,
        cat: selectedCategories,
        sts: selectedStatuses,
        q: searchQuery,
      },
    });
  };

  return (
    <div className="sm:space-y-4 space-y-4 sm:mb-8 mb-5 sm:mx-1">
      <div className="flex lg:flex-row flex-col lg:items-center gap-x-2.5 gap-y-2 lg:justify-start">
        <InputGroup className="max-w-lg bg-background h-10 rounded-3xl">
          <InputGroupInput
            type="search"
            placeholder="Pretraga..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end" className="pr-3">
            <InputGroupButton
              variant="secondary"
              size="sm"
              className="rounded-2xl px-3 h-7"
              onClick={handleSearch}
            >
              Pretraži
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <div className="flex flex-row flex-wrap gap-x-2.5 gap-y-1 items-center w-full sm:[&>div]:flex-0 [&>div]:flex-1">
          <ButtonGroup>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "sm:h-10 min-w-30 sm:flex-0 flex-1 rounded-3xl px-4 gap-1.5 sm:bg-background/75 dark:bg-background/75 backdrop-blur-sm",
                    selectedStatuses.length > 0 && "rounded-r-none"
                  )}
                >
                  <FilterIcon className="size-4" />
                  Status
                  {selectedStatuses.length > 0 &&
                    ` (${selectedStatuses.length})`}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem
                  onClick={() => setSelectedStatuses(availableStatuses)}
                  className="pl-7 text-foreground/80 dark:text-foreground/90"
                >
                  (Odaberi sve)
                </DropdownMenuItem>

                {availableStatuses.map((status) => (
                  <DropdownMenuCheckboxItem
                    key={status}
                    checked={selectedStatuses.includes(status)}
                    onCheckedChange={() => handleStatusToggle(status)}
                  >
                    {JobStatusMap.get(status)?.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {selectedStatuses.length > 0 && (
              <Button
                variant="outline"
                size="icon"
                className="sm:size-10 rounded-3xl pr-1 bg-transparent"
                onClick={() => {
                  setSelectedStatuses([]);
                }}
              >
                <XIcon className="h-4 w-4" />
              </Button>
            )}
          </ButtonGroup>

          <ButtonGroup>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "sm:h-10 min-w-38 sm:flex-0 flex-1 rounded-3xl px-4 gap-2 bg-background/75 dark:bg-background/75 backdrop-blur-sm",
                    selectedCategories.length > 0 && "rounded-r-none"
                  )}
                >
                  <FilterIcon className="size-4" />
                  Kategorija
                  {selectedCategories.length > 0 &&
                    ` (${selectedCategories.length})`}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align={isMobile ? "end" : "start"}
                className="w-56"
              >
                <DropdownMenuItem
                  onClick={handleSelectAllCategories}
                  className="pl-7 text-foreground/80 dark:text-foreground/90"
                >
                  (Odaberi sve)
                </DropdownMenuItem>

                {availableCategories.map((category) => (
                  <DropdownMenuCheckboxItem
                    key={category.id}
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={() => handleCategoryToggle(category.id)}
                  >
                    {category.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {selectedCategories.length > 0 && (
              <Button
                variant="outline"
                size="icon"
                className="sm:size-10 rounded-3xl pr-1 bg-transparent"
                onClick={() => {
                  setSelectedCategories([]);
                }}
              >
                <XIcon className="size-4" />
              </Button>
            )}
          </ButtonGroup>
        </div>
      </div>

      <div className="space-y-4">
        {(selectedStatuses.length > 0 || selectedCategories.length > 0) && (
          <div className="flex flex-wrap gap-x-2 gap-y-1.5">
            {selectedStatuses.map((status) => (
              <Badge
                key={`status-${status}`}
                variant="outline"
                className="pl-3 pr-1.5 sm:py-1.5 py-1 gap-1.5 rounded-full font-normal bg-background dark:text-foreground/90 sm:text-sm text-[13px]"
              >
                {JobStatusMap.get(status)?.label}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveStatus(status);
                  }}
                  className="inline-flex items-center justify-center hover:bg-muted rounded-full p-0.5 [&>svg]:size-3.5"
                >
                  <XIcon />
                </button>
              </Badge>
            ))}
            {selectedStatuses.length > 0 && selectedCategories.length > 0 && (
              <Separator
                orientation="horizontal"
                className="h-4! self-center w-px! mx-2.5"
              />
            )}
            {selectedCategories.map((categoryId) => {
              const category = JobCategoryMap.get(categoryId);
              if (!category) return null;
              const Icon = category.Icon;
              return (
                <Badge
                  key={`category-${categoryId}`}
                  variant="outline"
                  className="pl-3 pr-1.5 sm:py-1.5 py-1 gap-1.5 rounded-full font-normal bg-background dark:text-foreground/90 sm:text-sm text-[13px]"
                >
                  <Icon className="size-3.5 sm:size-4" />
                  {category.label}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveCategory(categoryId);
                    }}
                    className="inline-flex items-center justify-center hover:bg-muted rounded-full p-0.5 [&>svg]:size-3.5"
                  >
                    <XIcon />
                  </button>
                </Badge>
              );
            })}
          </div>
        )}

        <div className="ml-auto flex sm:flex-row flex-row-reverse items-center justify-start gap-1.5">
          <Button
            variant="secondary"
            className="font-normal"
            onClick={handleApplyFilters}
          >
            Primjeni filtere
          </Button>
          <Button
            variant="ghost"
            onClick={handleClearAllFilters}
            className="text-muted-foreground hover:text-foreground font-normal"
          >
            Obriši sve filtere
          </Button>
        </div>
      </div>
    </div>
  );
}

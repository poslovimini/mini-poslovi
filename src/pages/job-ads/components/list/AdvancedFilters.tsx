import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { Locations } from "@/utils/constants/locations";
import { ArrowUpDownIcon, CheckIcon, FilterIcon, XIcon } from "lucide-react";
import { useState } from "react";
import {
  JobAdCategory,
  JobAdPriceType,
  JobAdStatus,
  type JobAdFilters,
  type SortDirection,
  type JobAdSortField,
} from "../../types";
import { JobAdCategories, JobCategoryMap, JobStatusMap } from "../../utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { useNavigate } from "@tanstack/react-router";

type AdvancedFiltersProps = {
  filters: JobAdFilters;
};

export const AdvancedFilters = ({ filters }: AdvancedFiltersProps) => {
  const navigate = useNavigate();
  const [selectedStatuses, setSelectedStatuses] = useState<JobAdStatus[]>(
    filters.sts ?? [JobAdStatus.Available, JobAdStatus.Reserved]
  );
  const [selectedCategories, setSelectedCategories] = useState<
    JobAdCategory[] | undefined
  >(filters.cat);
  const [selectedLocations, setSelectedLocations] = useState<
    string[] | undefined
  >(filters.l);
  const [priceTypes, setPriceTypes] = useState<JobAdPriceType[] | undefined>(
    filters.pt
  );
  const [priceRange, setPriceRange] = useState<[number, number] | undefined>(
    filters.pr
  );
  const [sortBy, setSortBy] = useState<JobAdSortField>(filters.sf);
  const [sortDirection, setSortDirection] = useState<SortDirection>(filters.sd);

  const handleClearFilters = () => {
    setSelectedStatuses([JobAdStatus.Available, JobAdStatus.Reserved]);
    setSelectedLocations(undefined);
    setSelectedCategories(undefined);
    setPriceTypes(undefined);
    setPriceRange(undefined);
    setSortBy(filters.sf);
    setSortDirection(filters.sd);

    navigate({
      to: ENDPOINTS.BROWSE_JOB_ADS,
      search: {
        ...filters,
        p: 1,
        cat: undefined,
        sts: undefined,
        l: undefined,
        pr: undefined,
        pt: undefined,
      },
    });
  };

  const handleApplyFilters = () => {
    navigate({
      to: ENDPOINTS.BROWSE_JOB_ADS,
      search: {
        ...filters,
        p: 1,
        cat: selectedCategories,
        sts: selectedStatuses,
        l: selectedLocations,
        pr: priceRange,
        pt: priceTypes,
        sf: sortBy,
        sd: sortDirection,
      },
    });
  };

  return (
    <div className="flex flex-col h-auto sm:mt-12 mt-3 pt-4 sm:px-4 px-0">
      <div className="flex sm:flex-row flex-col flex-wrap gap-x-14 gap-y-6">
        <div className="space-y-2 sm:min-w-sm flex flex-col">
          <p className="text-[15px]">Filteri</p>
          <JobAdStatusFilter
            selected={selectedStatuses}
            onChange={setSelectedStatuses}
          />

          <JobAdCategoryFilter
            selected={selectedCategories}
            onChange={setSelectedCategories}
          />

          <JobAdLocationFilter
            selected={selectedLocations}
            onChange={setSelectedLocations}
          />

          {/* Sort Filter */}
          <div className="flex-1 space-y-2 mt-4">
            <p className="text-[15px]">Sortiranje</p>
            <ButtonGroup>
              <ButtonGroupText className="px-3 bg-muted/50 dark:bg-muted/10">
                <ArrowUpDownIcon
                  className={cn(
                    "size-4 transition-all duration-300",
                    sortDirection == "desc" && "rotate-180"
                  )}
                />
              </ButtonGroupText>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="min-w-52 px-4 gap-1.5 sm:bg-background/75 dark:bg-background/75 bg-transparent justify-start font-normal hover:bg-accent/50"
                  >
                    {sortBy === "title"
                      ? "Naziv"
                      : sortBy === "price"
                        ? "Cijena"
                        : "Datum"}
                    {` (${sortDirection === "asc" ? "Rastuće" : "Opadajuće"})`}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-52">
                  <DropdownMenuCheckboxItem
                    checked={sortBy == "title"}
                    onCheckedChange={() => setSortBy("title")}
                  >
                    Naziv
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={sortBy == "price"}
                    onCheckedChange={() => setSortBy("price")}
                  >
                    Cijena
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={sortBy == "date"}
                    onCheckedChange={() => setSortBy("date")}
                  >
                    Datum
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    value={sortDirection}
                    onValueChange={(value) =>
                      setSortDirection(value as SortDirection)
                    }
                  >
                    <DropdownMenuRadioItem value="asc">
                      Rastuce
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="desc">
                      Opadajuce
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </ButtonGroup>
          </div>
        </div>

        <JobAdPriceFilter
          priceRange={priceRange}
          priceTypes={priceTypes}
          setPriceRange={setPriceRange}
          setPriceTypes={setPriceTypes}
        />

        <ScrollArea className="flex-1 pr-2.5 sm:min-w-xs">
          <div className="sm:space-y-5 space-y-3 max-h-[235px]">
            {priceRange && (
              <div className="flex flex-wrap gap-2 items-center">
                <Badge
                  variant="secondary"
                  className="px-3 py-1 gap-1.5 rounded-full font-normal dark:text-foreground/90 sm:text-sm text-[13px]"
                >
                  Od:{" "}
                  <span className="font-semibold dark:font-medium">
                    {priceRange[0]}
                  </span>
                  KM
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-3 py-1 gap-1.5 rounded-full font-normal dark:text-foreground/90 sm:text-sm text-[13px]"
                >
                  Do:{" "}
                  <span className="font-semibold dark:font-medium">
                    {priceRange[1]}
                  </span>
                  KM
                </Badge>
              </div>
            )}

            <SelectedBadges
              title="Status"
              values={selectedStatuses}
              getLabel={(s) => JobStatusMap.get(s)!.label}
              onRemove={(s) =>
                setSelectedStatuses((prev) => prev.filter((x) => x !== s))
              }
            />

            <SelectedBadges
              title="Kategorije"
              values={selectedCategories}
              getLabel={(c) => JobCategoryMap.get(c)!.label}
              onRemove={(c) =>
                setSelectedCategories(
                  (prev) => prev && prev.filter((x) => x !== c)
                )
              }
            />

            <SelectedBadges
              title="Lokacije"
              values={selectedLocations}
              getLabel={(l) => Locations.find((x) => x == l)}
              onRemove={(l) =>
                setSelectedLocations(
                  (prev) => prev && prev.filter((x) => x !== l)
                )
              }
            />
          </div>
        </ScrollArea>
      </div>

      <div className="flex justify-start sm:flex-row flex-row-reverse gap-2 sm:mt-8 mt-5">
        <Button
          variant="secondary"
          className="font-normal"
          onClick={handleApplyFilters}
        >
          Primjeni filtere
        </Button>
        <Button
          variant="ghost"
          onClick={handleClearFilters}
          className="text-muted-foreground hover:text-foreground font-normal"
        >
          Obriši sve filtere
        </Button>
      </div>
      <Separator className="mt-4 bg-border/50" />
    </div>
  );
};

const JobAdStatusFilter = (props: {
  selected: JobAdStatus[];
  onChange: (v: JobAdStatus[]) => void;
}) => {
  const statuses = [
    JobAdStatus.Available,
    JobAdStatus.Reserved,
    JobAdStatus.Completed,
  ].map((s) => ({
    value: s,
    label: JobStatusMap.get(s)!.label,
  }));

  return (
    <CommandMultiSelectFilter
      label="Status"
      options={statuses}
      selected={props.selected}
      onChange={props.onChange}
      scrollable={false}
    />
  );
};

const JobAdCategoryFilter = (props: {
  selected: JobAdCategory[] | undefined;
  onChange: (v: JobAdCategory[]) => void;
}) => {
  const categories = JobAdCategories.filter(
    (c) => c.id !== JobAdCategory.All
  ).map((c) => ({
    value: c.id,
    label: c.label,
  }));

  return (
    <CommandMultiSelectFilter
      label="Kategorija"
      options={categories}
      selected={props.selected}
      onChange={props.onChange}
    />
  );
};

const JobAdLocationFilter = (props: {
  selected: string[] | undefined;
  onChange: (v: string[]) => void;
}) => (
  <CommandMultiSelectFilter
    label="Lokacija"
    options={Locations.map((l) => ({ value: l, label: l }))}
    selected={props.selected}
    onChange={props.onChange}
    searchable
  />
);

const JobAdPriceFilter = ({
  priceTypes,
  priceRange,
  setPriceRange,
  setPriceTypes,
}: {
  priceTypes: JobAdPriceType[] | undefined;
  setPriceTypes: (items: JobAdPriceType[]) => void;
  priceRange: [number, number] | undefined;
  setPriceRange: (val: [number, number] | undefined) => void;
}) => {
  const handlePriceTypeToggle = (priceType: JobAdPriceType) => {
    const newPriceTypes = !priceTypes
      ? [priceType]
      : priceTypes.includes(priceType)
        ? priceTypes.filter((s) => s !== priceType)
        : [...priceTypes, priceType];
    setPriceTypes(newPriceTypes);
  };

  const price = priceRange ?? [0, 1000];

  return (
    <div className="flex-1 flex flex-col gap-2.5 sm:min-w-md max-w-md">
      <p className="text-[15px] sm:text-base">Cijena</p>
      <div className="space-y-2.5">
        <div className="flex flex-col gap-y-2.5 gap-x-3">
          <div className="flex items-center gap-2.5 font-normal text-foreground/90">
            <Checkbox
              id={String(JobAdPriceType.Fixed)}
              checked={priceTypes?.includes(JobAdPriceType.Fixed)}
              onCheckedChange={() =>
                handlePriceTypeToggle(JobAdPriceType.Fixed)
              }
              className="data-[state=checked]:border-foreground data-[state=checked]:bg-foreground dark:data-[state=checked]:border-foreground/90 dark:data-[state=checked]:bg-foreground/90"
            />
            <Label htmlFor={String(JobAdPriceType.Fixed)}>Fiksna cijena</Label>
          </div>

          <div className="flex items-center gap-2.5 font-normal text-foreground/90">
            <Checkbox
              id={String(JobAdPriceType.PerHour)}
              checked={priceTypes?.includes(JobAdPriceType.PerHour)}
              onCheckedChange={() =>
                handlePriceTypeToggle(JobAdPriceType.PerHour)
              }
              className="data-[state=checked]:border-foreground data-[state=checked]:bg-foreground dark:data-[state=checked]:border-foreground/90 dark:data-[state=checked]:bg-foreground/90"
            />
            <Label htmlFor={String(JobAdPriceType.PerHour)}>
              Cijena po satu
            </Label>
          </div>
          <div className="flex items-center gap-2.5 font-normal text-foreground/90">
            <Checkbox
              id={String(JobAdPriceType.ByAgreement)}
              checked={priceTypes?.includes(JobAdPriceType.ByAgreement)}
              onCheckedChange={() =>
                handlePriceTypeToggle(JobAdPriceType.ByAgreement)
              }
              className="data-[state=checked]:border-foreground data-[state=checked]:bg-foreground dark:data-[state=checked]:border-foreground/90 dark:data-[state=checked]:bg-foreground/90"
            />
            <Label htmlFor={String(JobAdPriceType.ByAgreement)}>
              Po dogovoru
            </Label>
          </div>
        </div>

        <div className="space-y-3.5 flex-1 mt-6">
          <Label>
            Raspon cijene: KM {price[0]} - KM {price[1]}
            {price[1] === 1000 ? "+" : ""}
          </Label>
          <Slider
            value={price}
            onValueChange={(val) => setPriceRange(val as [number, number])}
            min={0}
            max={1000}
            step={10}
            className="[&>span:first-child>span]:bg-primary dark:[&>span:first-child>span]:bg-primary/75 [&>span>span]:border-primary [&>span>span]:bg-background"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{price[0]} KM</span>
            <span>
              {price[1]}
              {price[1] === 1000 ? "+" : ""} KM
            </span>
          </div>
        </div>

        <ButtonGroup className="">
          <ButtonGroupText className="bg-muted/50 dark:bg-muted/60 font-normal">
            Od:
          </ButtonGroupText>
          <Input
            placeholder="npr. 0 KM"
            className="sm:max-w-24 flex-1"
            inputMode="decimal"
            type="number"
            value={price[0]}
            onChange={(e) => {
              const num = Number(e.target.value);
              setPriceRange([num > 0 ? num : 0, price[1]]);
            }}
          />

          <ButtonGroupText className="bg-muted/50 dark:bg-muted/60 font-normal">
            Do:
          </ButtonGroupText>
          <Input
            placeholder="npr. 200 KM"
            className="sm:max-w-24 flex-1"
            inputMode="decimal"
            type="number"
            value={price[1]}
            onChange={(e) => {
              const num = Number(e.target.value);
              setPriceRange([price[0], num > 0 ? num : 0]);
            }}
          />
        </ButtonGroup>
      </div>
    </div>
  );
};

type CommandOption<T> = {
  value: T;
  label: string;
};

type CommandMultiSelectFilterProps<T> = {
  label: string;
  icon?: React.ReactNode;
  options: CommandOption<T>[];
  selected: T[] | undefined;
  onChange: (values: T[]) => void;
  searchable?: boolean;
  scrollable?: boolean;
};

function CommandMultiSelectFilter<T>({
  label,
  icon = <FilterIcon className="size-4" />,
  options,
  selected,
  onChange,
  searchable = false,
  scrollable = true,
}: CommandMultiSelectFilterProps<T>) {
  const [open, setOpen] = useState(false);

  const allSelected = selected?.length === options.length;

  const toggle = (value: T) => {
    onChange(
      !selected
        ? [value]
        : selected.includes(value)
          ? selected.filter((v) => v !== value)
          : [...selected, value]
    );
  };

  const toggleAll = () => {
    onChange(allSelected ? [] : options.map((o) => o.value));
  };

  return (
    <ButtonGroup className="w-auto">
      <ButtonGroupText className="px-3 bg-muted/50 dark:bg-muted/10">
        {icon}
      </ButtonGroupText>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              "min-w-48 flex-1 px-4 gap-1.5 sm:bg-background/75 dark:bg-background/75 justify-start font-normal hover:bg-accent/50",
              selected && selected.length > 0 && "rounded-r-none"
            )}
          >
            {label}
            {selected && selected.length > 0 && ` (${selected.length})`}
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-[var(--radix-popover-trigger-width)] p-0"
        >
          <Command>
            {searchable && (
              <CommandInput
                placeholder="Pretraga..."
                className="h-9 md:text-sm text-base"
              />
            )}

            <CommandList>
              <ScrollArea className={cn(scrollable && "h-72 pr-2")}>
                <CommandGroup>
                  <CommandItem
                    onSelect={toggleAll}
                    className="text-foreground/85"
                  >
                    <div
                      className={cn(
                        "flex",
                        allSelected
                          ? "text-foreground"
                          : "opacity-50 [&_svg]:invisible"
                      )}
                    >
                      <CheckIcon className="h-4 w-4" />
                    </div>
                    (Odaberi sve)
                  </CommandItem>

                  {options.map(({ value, label }) => {
                    const isSelected = selected?.includes(value);

                    return (
                      <CommandItem
                        key={String(value)}
                        value={label}
                        className="md:text-sm text-base"
                        onSelect={() => toggle(value)}
                      >
                        <div
                          className={cn(
                            "flex",
                            isSelected
                              ? "text-foreground"
                              : "opacity-50 [&_svg]:invisible"
                          )}
                        >
                          <CheckIcon className="size-4" />
                        </div>
                        {label}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </ScrollArea>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selected && selected.length > 0 && (
        <Button
          variant="outline"
          size="icon"
          className="bg-muted"
          onClick={() => onChange([])}
        >
          <XIcon className="h-4 w-4" />
        </Button>
      )}
    </ButtonGroup>
  );
}

type SelectedBadgesProps<T> = {
  title: string;
  values: T[] | undefined;
  getLabel: (v: T) => React.ReactNode;
  onRemove: (v: T) => void;
};

function SelectedBadges<T>({
  title,
  values,
  getLabel,
  onRemove,
}: SelectedBadgesProps<T>) {
  if (!values?.length) return null;

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-sm text-muted-foreground mr-1">{title}:</span>
      {values.map((v) => (
        <Badge
          key={String(v)}
          variant="outline"
          className="pl-3 pr-1.5 py-1 gap-1.5 rounded-full font-normal bg-background text-[13px]"
        >
          {getLabel(v)}
          <button
            onClick={() => onRemove(v)}
            className="hover:bg-muted rounded-full p-0.5"
          >
            <XIcon className="size-3.5" />
          </button>
        </Badge>
      ))}
    </div>
  );
}

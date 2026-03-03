import { PhoneInput } from "@/components/custom/phone-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { upsertJobAdSchema } from "@/schemas/job-ads";
import { Locations } from "@/utils/constants/locations";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChevronsUpDown,
  CircleQuestionMarkIcon,
  TagIcon,
  TimerIcon,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import type { CreateJobAdSchema } from "../../hooks/useCreateJobAd";
import type { UpdateJobAdSchema } from "../../hooks/useUpdateJobAd";
import { JobAdCategory, JobAdPriceType, type JobAdInfo } from "../../types";
import { JobAdCategories } from "../../utils";

type UpsertJobAdSchema = CreateJobAdSchema | UpdateJobAdSchema;

type UpsertJobAdFormProps = {
  jobAd?: JobAdInfo;
  pending?: boolean;
  onSubmit: (data: UpsertJobAdSchema) => void;
};

export default function UpsertJobAdForm({
  jobAd,
  pending,
  onSubmit,
}: UpsertJobAdFormProps) {
  const schema = upsertJobAdSchema();
  const form = useForm<UpsertJobAdSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: jobAd?.title ?? "",
      category: jobAd?.category ?? undefined,
      description: jobAd?.description ?? undefined,
      address: jobAd?.address ?? "",
      location: jobAd?.location ?? "",
      contactPhone: jobAd?.contactPhone ?? "",
      priceType: jobAd?.priceType ?? JobAdPriceType.Fixed,
      price: jobAd?.price ?? null,
    },
  });

  const priceType = useWatch({
    control: form.control,
    name: "priceType",
  });

  const onFormSubmit = (data: UpsertJobAdSchema) => {
    const isByAgreement = data.priceType === JobAdPriceType.ByAgreement;
    const payload = {
      ...data,
      price: isByAgreement ? null : Number(data.price),
    };
    console.log(payload);
    onSubmit(payload);
  };

  return (
    <form id="job-ads-form" onSubmit={form.handleSubmit(onFormSubmit)}>
      <Card className="shadow-lg border border-border/70 sm:rounded-xl rounded-none">
        <CardHeader>
          <CardTitle className="sm:text-xl text-lg">
            {jobAd != null ? "Uredi oglas" : "Kreirajte novi oglas"}
          </CardTitle>
          <CardDescription>
            Unesite neophodne podatke o oglasu a potom kliknite sačuvaj kada
            završite.
          </CardDescription>
        </CardHeader>
        <Separator />
        <CardContent className="flex flex-col">
          <FieldGroup className="grid sm:grid-cols-2 grid-cols-1 gap-4">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Naslov oglasa</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Unesite naslov oglasa"
                  />

                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
            <Controller
              name="category"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Kategorija</FieldLabel>
                  <Select
                    value={field.value ? String(field.value) : undefined}
                    onValueChange={(value) => field.onChange(Number(value))}
                  >
                    <SelectTrigger
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Odaberite kategoriju" />
                    </SelectTrigger>
                    <SelectContent className="sm:text-sm text-base">
                      {JobAdCategories.filter(
                        (x) => x.id != JobAdCategory.All
                      ).map((category) => (
                        <SelectItem
                          key={category.id}
                          value={String(category.id)}
                        >
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="gap-1.5 sm:col-span-2"
                >
                  <FieldLabel htmlFor={field.name}>Opis</FieldLabel>
                  <Textarea
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Detaljan opis oglasa"
                    className="min-h-28"
                  />

                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="location"
              control={form.control}
              render={({ field, fieldState }) => {
                const [open, setOpen] = useState(false);
                return (
                  <Field data-invalid={fieldState.invalid} className="gap-1.5">
                    <FieldLabel htmlFor={field.name}>Grad</FieldLabel>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild aria-invalid={fieldState.invalid}>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="w-full bg-transparent dark:bg-input/30 hover:bg-transparent text-start justify-start font-normal md:text-sm text-base"
                        >
                          {field.value ? (
                            Locations.find((x) => x == field.value)
                          ) : (
                            <span className="text-muted-foreground">
                              Odaberite grad
                            </span>
                          )}
                          <ChevronsUpDown className="opacity-50 ml-auto" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                        <Command>
                          <CommandInput
                            placeholder="Pretraga..."
                            className="h-9 md:text-sm text-base"
                          />
                          <CommandList>
                            <ScrollArea className="h-72">
                              <CommandEmpty>Nema rezultata.</CommandEmpty>
                              <CommandGroup>
                                {Locations.map((item) => (
                                  <CommandItem
                                    className="md:text-sm text-base"
                                    value={item}
                                    key={item}
                                    onSelect={(value) => {
                                      field.onChange(value);
                                      setOpen(false);
                                    }}
                                  >
                                    {item}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </ScrollArea>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>

                    {fieldState.invalid && (
                      <FieldError
                        className="text-[13px]"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                );
              }}
            />

            <Controller
              name="address"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Adresa</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="npr. Ulica 23 bb"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="contactPhone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Kontakt telefon</FieldLabel>
                  <PhoneInput
                    {...field}
                    id={field.name}
                    // inputMode="tel"
                    defaultCountry="BA"
                    placeholder="npr. 065 123 456"
                    aria-invalid={fieldState.invalid}
                    autoComplete="tel"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="priceType"
              control={form.control}
              render={({ field, fieldState }) => (
                <FieldSet
                  data-invalid={fieldState.invalid}
                  className="gap-y-1! sm:col-span-2"
                >
                  <FieldLabel>Tip cijene</FieldLabel>
                  <FieldDescription className="mt-0">
                    Napomena: Odaberite način plaćanja usluge
                  </FieldDescription>

                  <RadioGroup
                    onValueChange={(value) => field.onChange(Number(value))}
                    value={field.value ? String(field.value) : undefined}
                    className="flex sm:flex-row flex-col gap-x-3 gap-y-2 mt-3"
                  >
                    <FieldLabel
                      className="has-data-[state=checked]:border-foreground/75 dark:has-data-[state=checked]:border-foreground/60 has-data-[state=checked]:bg-secondary/25 dark:has-data-[state=checked]:bg-secondary/20"
                      htmlFor={String(JobAdPriceType.Fixed)}
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>
                            <TagIcon className="text-foreground/80 size-4" />
                            Fiksna cijena
                          </FieldTitle>
                          <FieldDescription className="text-[13px]">
                            Ukupna cijena za obavljeni posao
                          </FieldDescription>
                        </FieldContent>
                        <RadioGroupItem
                          className="[&_svg]:fill-foreground"
                          value={String(JobAdPriceType.Fixed)}
                          id={String(JobAdPriceType.Fixed)}
                        />
                      </Field>
                    </FieldLabel>

                    <FieldLabel
                      className="has-data-[state=checked]:border-foreground/75 dark:has-data-[state=checked]:border-foreground/60 has-data-[state=checked]:bg-secondary/25 dark:has-data-[state=checked]:bg-secondary/20"
                      htmlFor={String(JobAdPriceType.PerHour)}
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>
                            <TimerIcon className="text-foreground/80 size-4" />
                            Cijena po satu
                          </FieldTitle>
                          <FieldDescription className="text-[13px]">
                            Cijena obavljenog posla po satu
                          </FieldDescription>
                        </FieldContent>
                        <RadioGroupItem
                          className="[&_svg]:fill-foreground"
                          value={String(JobAdPriceType.PerHour)}
                          id={String(JobAdPriceType.PerHour)}
                        />
                      </Field>
                    </FieldLabel>

                    <FieldLabel
                      className="has-data-[state=checked]:border-foreground/75 dark:has-data-[state=checked]:border-foreground/60 has-data-[state=checked]:bg-secondary/25 dark:has-data-[state=checked]:bg-secondary/20"
                      htmlFor={String(JobAdPriceType.ByAgreement)}
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>
                            <CircleQuestionMarkIcon className="text-foreground/80 size-4" />
                            Po dogovoru
                          </FieldTitle>
                          <FieldDescription className="text-[13px]">
                            Cijena po dogovoru
                          </FieldDescription>
                        </FieldContent>
                        <RadioGroupItem
                          className="[&_svg]:fill-foreground"
                          value={String(JobAdPriceType.ByAgreement)}
                          id={String(JobAdPriceType.ByAgreement)}
                        />
                      </Field>
                    </FieldLabel>
                  </RadioGroup>
                </FieldSet>
              )}
            />
            <Controller
              name="price"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className={cn(
                    "gap-1.5",
                    priceType == JobAdPriceType.ByAgreement && "opacity-60"
                  )}
                >
                  <FieldLabel htmlFor={field.name}>Cijena</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      value={field.value ?? ""}
                      id={field.name}
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : Number(value));
                      }}
                      onBlur={field.onBlur}
                      type="number"
                      inputMode="decimal"
                      disabled={priceType == JobAdPriceType.ByAgreement}
                      aria-invalid={fieldState.invalid}
                      placeholder="npr. 29.99"
                      step="0.01"
                      autoComplete="off"
                    />
                    <InputGroupAddon align="inline-end">
                      <span className="text-sm font-medium text-muted-foreground">
                        KM
                      </span>
                    </InputGroupAddon>
                  </InputGroup>

                  {fieldState.invalid && (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </CardContent>
        <Separator />
        <CardFooter className="flex justify-end gap-3">
          {/* <Button type="button" variant="outline">
            Odustani
          </Button> */}
          <Button
            disabled={pending}
            type="submit"
            form="job-ads-form"
            className="px-6"
          >
            {jobAd != null ? "Sačuvaj izmjene" : "Kreiraj oglas"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

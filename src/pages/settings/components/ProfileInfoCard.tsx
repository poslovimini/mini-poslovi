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
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { userInfoSchemaValidation } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronsUpDown, SaveIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import {
  useChangeUserInfo,
  type ChangeUserInfoSchema,
} from "../hooks/useChangeUserInfo";
import {
  useGetUserDetails,
  type UserDetailsResponse,
} from "../hooks/useGetUserDetails";
import { useEffect, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Locations } from "@/utils/constants/locations";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ProfileInfoCard() {
  const changeUserInfo = useChangeUserInfo();
  const userInfo = useGetUserDetails();

  const schema = userInfoSchemaValidation();
  const form = useForm<ChangeUserInfoSchema>({
    resolver: zodResolver(schema),
    defaultValues: getDefaultUserInfo(userInfo.data),
  });

  const handleChangeInfo = (data: ChangeUserInfoSchema) => {
    changeUserInfo.mutateAsync(data);
  };

  useEffect(() => {
    if (userInfo.data) {
      form.reset(getDefaultUserInfo(userInfo.data));
    }
  }, [userInfo.data, form]);

  if (userInfo.isLoading) return <ProfileInfoCardSkeleton />;

  return (
    <form
      id="profile-update-form"
      onSubmit={form.handleSubmit(handleChangeInfo)}
    >
      <Card>
        <ProfileInfoCardHeader />
        <CardContent className="space-y-6">
          <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* DISPLAY NAME */}
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Ime</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                  />

                  {fieldState.invalid ? (
                    <FieldError
                      className="text-[13px]"
                      errors={[fieldState.error]}
                    />
                  ) : (
                    <FieldDescription className="text-[13px]">
                      Unesi svoje ime i prezime ili ime koje želiš da koristiš.
                    </FieldDescription>
                  )}
                </Field>
              )}
            />

            <div className="flex flex-col gap-1.5 cursor-not-allowed">
              <FieldLabel className="text-muted-foreground">
                E-mail adresa
              </FieldLabel>
              <Input disabled defaultValue={userInfo.data?.email} />
            </div>

            {/* PHONE NUMBER */}
            <Controller
              name="phoneNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Broj telefona</FieldLabel>

                  <PhoneInput
                    {...field}
                    id={field.name}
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

            {/* <Controller
              name="location"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Lokacija</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="npr. Banja Luka, Sarajevo, ..."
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
            /> */}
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
                          className="w-full bg-transparent dark:bg-input/30 hover:bg-muted/30 text-start justify-start font-normal md:text-sm text-base"
                        >
                          {!field.value ? (
                            <span className="text-muted-foreground">
                              Odaberite grad
                            </span>
                          ) : (
                            Locations.find((x) => x == field.value)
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
          </FieldGroup>
        </CardContent>

        <Separator />
        <CardFooter>
          <div className="flex ml-auto flex-row items-center gap-2">
            <Button variant="secondary" disabled={changeUserInfo.isPending}>
              {changeUserInfo.isPending ? <Spinner /> : <SaveIcon />}
              Sačuvaj izmjene
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}

const getDefaultUserInfo = (
  data?: UserDetailsResponse
): ChangeUserInfoSchema => {
  return {
    displayName: data?.displayName ?? "",
    phoneNumber: data?.phoneNumber ?? "",
    location: data?.location ?? "",
  };
};

const ProfileInfoCardHeader = () => (
  <CardHeader>
    <CardTitle>Lični podaci</CardTitle>
    <CardDescription>
      Izmijeni svoje lične informacije i podatke koji se prikazuju na profilu.
    </CardDescription>
  </CardHeader>
);

const ProfileInfoCardSkeleton = () => {
  return (
    <Card>
      <ProfileInfoCardHeader />

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-3 w-40" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full opacity-60" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </CardContent>
      <Separator />
      <CardFooter>
        <div className="ml-auto flex flex-row items-center gap-2">
          <Skeleton className="h-10 w-32" />
        </div>
      </CardFooter>
    </Card>
  );
};

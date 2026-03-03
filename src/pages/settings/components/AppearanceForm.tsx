import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/hooks";

export type Themes = "light" | "dark" | "system";

const appearanceFormSchema = z.object({
  theme: z.enum({ light: "light", dark: "dark", system: "system" }),
  language: z.enum({ en: "en", sr: "sr" }).optional(),
});

const languages = [
  { label: "Engleski", value: "en" },
  { label: "Srpski", value: "sr" },
] as const;

export default function AppearanceForm() {
  const { theme, changeTheme } = useTheme();

  const form = useForm<z.infer<typeof appearanceFormSchema>>({
    resolver: zodResolver(appearanceFormSchema),
    defaultValues: { theme, language: undefined },
  });

  const onSubmit = (data: z.infer<typeof appearanceFormSchema>) => {
    changeTheme(data.theme as Themes);
  };

  return (
    <form
      id="appearance-form"
      className="w-full p-1"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup className="gap-0">
        <Controller
          name="theme"
          control={form.control}
          render={({ field, fieldState }) => (
            <FieldSet
              data-invalid={fieldState.invalid}
              className="gap-1.5 mb-5"
            >
              <FieldLabel>Odaberite temu</FieldLabel>
              <RadioGroup
                id={field.name}
                onValueChange={field.onChange}
                defaultValue={field.value}
                aria-invalid={fieldState.invalid}
                className="flex sm:flex-row flex-col items-start sm:gap-8"
              >
                <Field
                  orientation="vertical"
                  className="bg-transparent sm:w-fit"
                >
                  <FieldLabel
                    htmlFor="light"
                    className="[&:has([data-state=checked])>div]:border-primary flex flex-col items-start bg-transparent! max-w-60"
                  >
                    <div className="rounded-md border-2 border-border/50 dark:border-border/85 bg-popover p-1 hover:bg-accent/20 dark:hover:bg-accent/65 hover:text-accent-foreground flex flex-col sm:gap-1.5 gap-1 items-start sm:w-56 w-full">
                      <div className="space-y-2 rounded-sm bg-gray-300/70 dark:bg-gray-300 p-2 self-stretch">
                        <div className="space-y-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-gray-300/70 dark:bg-gray-300" />
                          <div className="h-2 w-[100px] rounded-lg bg-gray-300/70 dark:bg-gray-300" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-gray-300/70 dark:bg-gray-300" />
                          <div className="h-2 w-[100px] rounded-lg bg-gray-300/70 dark:bg-gray-300" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-gray-300/70 dark:bg-gray-300" />
                          <div className="h-2 w-[100px] rounded-lg bg-gray-300/70 dark:bg-gray-300" />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mx-1 my-0.5">
                        <RadioGroupItem
                          value="light"
                          id="light"
                          className="sm:block hidden"
                        />
                        <span className="text-foreground/90 text-[13px] font-medium">
                          Svijetla Tema
                        </span>
                      </div>
                    </div>
                  </FieldLabel>
                </Field>

                <Field
                  orientation="vertical"
                  className="bg-transparent sm:w-fit"
                >
                  <FieldLabel
                    htmlFor="dark"
                    className="[&:has([data-state=checked])>div]:border-primary flex flex-col items-start bg-transparent! max-w-60"
                  >
                    <div className="rounded-md border-2 border-border/50 dark:border-border/85 bg-popover p-1 hover:bg-accent/50 hover:text-accent-foreground flex flex-col sm:gap-1.5 gap-0.5 items-start sm:w-56 w-full">
                      <div className="space-y-2 rounded-sm bg-slate-900 p-2 w-full">
                        <div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-2 w-[80px] rounded-lg bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-[100px] rounded-lg bg-slate-400" />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mx-1 my-0.5">
                        <RadioGroupItem
                          value="dark"
                          id="dark"
                          className="sm:block hidden"
                        />
                        <span className="text-foreground/90 text-[13px] font-medium">
                          Tamna Tema
                        </span>
                      </div>
                    </div>
                  </FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>
          )}
        />
        <Controller
          name="language"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="gap-1.5 mt-4 max-w-sm"
            >
              <FieldLabel htmlFor={field.name}>Jezik prikaza</FieldLabel>
              <Select
                disabled
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue
                    className=" w-full max-w-sm"
                    placeholder="Uskoro ..."
                  />
                </SelectTrigger>
                <SelectContent className="">
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldDescription className="text-[13px]">
                Napomena: odaberite jezik i temu i kliknite sačuvaj podešavanja
              </FieldDescription>
            </Field>
          )}
        />
      </FieldGroup>
      <Button
        variant="default"
        type="submit"
        form="appearance-form"
        className="self-end w-fit ml-auto font-semibold mt-7"
      >
        Sačuvaj podešavanja
      </Button>
    </form>
  );
}

import { PasswordInputField } from "@/components/custom/password-input-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { createUserSchemaValidation } from "@/schemas/users";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useCreateUser, type CreateUserSchema } from "../hooks/useCreateUser";
import { UserRole } from "../types";
import { UserRoles } from "../utils";

type CreateUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateUserDialog({
  open,
  onOpenChange,
}: CreateUserDialogProps) {
  const { mutateAsync: createUser, isPending } = useCreateUser();

  const form = useForm<CreateUserSchema>({
    resolver: zodResolver(createUserSchemaValidation()),
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      role: UserRole.Regular,
    },
  });

  const onSubmit = async (data: CreateUserSchema) => {
    try {
      await createUser(data);
      form.reset();
      onOpenChange(false);
    } catch (error) {
      // Error is handled by the hook
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle>Dodajte novog korisnika</DialogTitle>
          <DialogDescription>
            Unesite informacije o novom korisniku. Kliknite Sačuvaj kada
            završite.
          </DialogDescription>
        </DialogHeader>

        <form id="create-user-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-5">
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Ime korisnika</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="npr. Marko"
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
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>E-mail adresa</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      id={field.name}
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="npr. marko@example.com"
                      autoComplete="on"
                    />
                    <InputGroupAddon align="inline-start">
                      <UserIcon />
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
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordInputField
                  label="Lozinka"
                  field={field}
                  fieldState={fieldState}
                  placeholder="lozinka..."
                />
              )}
            />

            <Controller
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-1.5">
                  <FieldLabel htmlFor={field.name}>Korisnička rola</FieldLabel>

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
                      {UserRoles.map((role) => (
                        <SelectItem key={role.id} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FieldDescription className="text-[13px]">
                    Napomena: Korisničke permisije u aplikaciji zavise od
                    odabrane role
                  </FieldDescription>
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

          <DialogFooter className="[&>*]:flex-1 mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Otkaži
            </Button>
            <Button
              variant="default"
              form="create-user-form"
              type="submit"
              disabled={isPending}
            >
              {isPending && <Spinner />}
              Sačuvaj
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

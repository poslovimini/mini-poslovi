import { PasswordInputField } from "@/components/custom/password-input-field";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { registerSchemaValidation } from "@/schemas/auth";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { UserIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import * as zod from "zod";
import type { RegisterSchema } from "../hooks/useRegister";

type RegisterFormProps = {
  onRegister: (data: RegisterSchema) => void;
  isLoading?: boolean;
};

export default function RegisterForm(props: RegisterFormProps) {
  const registerSchema = registerSchemaValidation();
  const form = useForm<zod.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <form
      id="register-form"
      className=""
      onSubmit={form.handleSubmit(props.onRegister)}
      noValidate //
    >
      <FieldGroup className="gap-5">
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
                placeholder="npr. Marko"
                autoComplete="off"
              />

              <FieldDescription className="text-[13px]">
                Ime koje će se prikazivati u vašim oglasima i porukama.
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
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <PasswordInputField
              label="Potvrdite lozinku"
              field={field}
              fieldState={fieldState}
              description=" Napomena: lozinke moraju da se podudaraju"
              placeholder="ponovite lozinku..."
            />
          )}
        />
      </FieldGroup>
      <div className="self-center text-center sm:leading-normal sm:text-[13px] text-xs mt-8 text-muted-foreground">
        Klikom na dugme "Registrujte se", slažete se sa našim
        <Link to={ENDPOINTS.TERMS}>
          <Button
            type="button"
            variant="link"
            className="p-0 h-auto sm:text-[13px] text-xs font-medium text-foreground/90"
            //   onClick={() => navigate("/policy")}
          >
            Uslovima korišćenja
          </Button>
        </Link>
      </div>

      <Button
        variant="secondary"
        type="submit"
        form="register-form"
        disabled={props.isLoading}
        className="w-full font-semibold mt-3"
      >
        {props.isLoading && <Spinner />}
        Registruj se
      </Button>
    </form>
  );
}

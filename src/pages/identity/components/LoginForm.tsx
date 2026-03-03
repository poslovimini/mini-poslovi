import { PasswordInputField } from "@/components/custom/password-input-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { loginSchemaValidation } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import type { LoginSchema } from "../hooks/useLogin";

type LoginFormProps = {
  onLogin: (data: LoginSchema) => void;
  isLoading?: boolean;
};

export default function LoginForm(props: LoginFormProps) {
  const loginSchema = loginSchemaValidation();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  return (
    <form
      id="login-form"
      className="w-full"
      onSubmit={form.handleSubmit(props.onLogin)}
      noValidate //
    >
      <FieldGroup className="gap-0">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-1.5 mb-5">
              <FieldLabel htmlFor={field.name}>E-mail adresa</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="npr. marko@example.com"
                  type="email"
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
              placeholder="vaša lozinka..."
            />
          )}
        />
        <Controller
          name="rememberMe"
          control={form.control}
          render={({ field }) => (
            <div className="flex items-center space-x-2 mt-2.5 select-none">
              <Checkbox
                id="rememberMe"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              <label
                htmlFor="rememberMe"
                className="text-sm text-foreground/90 cursor-pointer"
              >
                Zapamti me
              </label>
            </div>
          )}
        />
      </FieldGroup>
      <Button
        variant="secondary"
        type="submit"
        form="login-form"
        disabled={props.isLoading}
        className="w-full font-semibold mt-7"
      >
        {props.isLoading && <Spinner />}
        Prijavi se
      </Button>
    </form>
  );
}

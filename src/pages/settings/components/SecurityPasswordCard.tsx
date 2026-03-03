import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { PasswordInputField } from "@/components/custom/password-input-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { passwordSchemaValidation } from "@/schemas/auth";
import { KeyIcon } from "lucide-react";
import {
  useChangePassword,
  type ChangePasswordSchema,
} from "../hooks/useChangePassword";

export default function SecurityPasswordCard() {
  const changePassword = useChangePassword();
  const schema = passwordSchemaValidation();

  const form = useForm<ChangePasswordSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ChangePasswordSchema) => {
    changePassword.mutateAsync(data);
    form.reset();
  };

  return (
    <form id="change-password-form" onSubmit={form.handleSubmit(onSubmit)}>
      <Card>
        <SecurityPasswordCardHeader />
        <CardContent>
          <FieldGroup className="gap-5 max-w-lg">
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordInputField
                  label="Trenutna lozinka"
                  field={field}
                  placeholder="vaša lozinka..."
                  fieldState={fieldState}
                />
              )}
            />
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordInputField
                  label="Nova lozinka"
                  placeholder="npr. Marko"
                  field={field}
                  fieldState={fieldState}
                />
              )}
            />
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <PasswordInputField
                  label="Ponovite novu lozinku"
                  field={field}
                  placeholder="ponovite lozinku..."
                  fieldState={fieldState}
                  description="Napomena: lozinke moraju da se podudaraju"
                />
              )}
            />
          </FieldGroup>
        </CardContent>
        <Separator />
        <CardFooter>
          <Button
            variant="secondary"
            type="submit"
            form="change-password-form"
            disabled={changePassword.isPending}
            className="ml-auto"
          >
            {changePassword.isPending ? <Spinner /> : <KeyIcon />}
            Promijeni lozinku
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

const SecurityPasswordCardHeader = () => (
  <CardHeader>
    <CardTitle>Promjena lozinke</CardTitle>
    <CardDescription>
      Ažurirajte svoju lozinku kako biste dodatno zaštitili svoj nalog. Lozinka
      mora imati najmanje 5 karaktera i razlikovati se od prethodne.
    </CardDescription>
  </CardHeader>
);

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EyeClosedIcon, EyeIcon, LockIcon } from "lucide-react";
import { useState, type MouseEventHandler } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";

type PasswordInpuFieldProps = {
  field: any;
  fieldState: any;
  label: string;
  description?: string;
  placeholder?: string;
};

export const PasswordInputField = ({
  field,
  fieldState,
  label,
  description,
  placeholder,
}: PasswordInpuFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleToggleShowPassword: MouseEventHandler = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPassword((prev) => !prev);
  };

  return (
    <Field data-invalid={fieldState.invalid} className="gap-1.5">
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          {...field}
          id={field.name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          aria-invalid={fieldState.invalid}
          autoComplete="on"
        />
        <InputGroupAddon align="inline-start">
          <LockIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end" className="pr-2.5">
          <Button
            className="hover:bg-transparent h-auto px-0 py-1.5"
            size="sm"
            variant={"ghost"}
            type="button"
            onClick={handleToggleShowPassword}
            tabIndex={-1}
          >
            {showPassword ? <EyeClosedIcon /> : <EyeIcon />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      {fieldState.invalid && (
        <FieldError className="text-[13px]" errors={[fieldState.error]} />
      )}
      {!fieldState.invalid && description != null && (
        <FieldDescription className="text-[13px]">
          {description}
        </FieldDescription>
      )}
    </Field>
  );
};

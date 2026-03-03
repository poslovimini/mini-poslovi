import { BorderBeam } from "@/components/custom/border-beam";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import FormHeader from "./components/FormHeader";
import RegisterForm from "./components/RegisterForm";
import { useRegister, type RegisterSchema } from "./hooks/useRegister";

export default function RegisterPage() {
  const register = useRegister();

  const handleRegister = (data: RegisterSchema) => {
    register.mutate(data, {
      onSuccess: () => {
        toast.success("Registracija uspješna", {
          description: "Proverite Vašu mail poštu kako biste aktivirali nalog.",
          duration: 5000,
        });
      },
    });
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <Card className="sm:rounded-xl rounded-none h-auto shadow-xl flex relative p-0">
        <div className="backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background sm:rounded-xl flex flex-col px-4 sm:py-4 py-2 flex-1 w-auto">
          <div className="flex flex-wrap z-10 flex-col sm:py-6 sm:px-8 px-4 py-4 sm:w-[480px]">
            <FormHeader
              title="Registracija"
              subtitle="Unesite potrebne informacije da biste se registrovali"
              className="sm:mb-8 mb-6"
            />
            <RegisterForm
              onRegister={handleRegister}
              isLoading={register.isPending}
            />

            <div className="flex flex-row justify-center items-center gap-1 mt-1">
              <p className="text-foreground/80 text-xs">
                Već ste registrovani?
              </p>

              <div className="flex items-center sm:gap-1.5 gap-1">
                <Link to={ENDPOINTS.LOGIN}>
                  <Button size="sm" className="text-[13px] px-0" variant="link">
                    Prijavite se
                  </Button>
                </Link>
                <span>/</span>
                <Link to={ENDPOINTS.HOME}>
                  <Button
                    size="sm"
                    className="text-[13px] px-0 text-foreground/85 dark:text-foreground/80"
                    variant="link"
                  >
                    Početna
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <BorderBeam className="sm:block hidden" duration={8} size={200} />
      </Card>
    </div>
  );
}

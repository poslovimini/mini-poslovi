import appLogo from "@/assets/mini-poslovi.svg";
import { BorderBeam } from "@/components/custom/border-beam";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import FormHeader from "./components/FormHeader";
import LoginForm from "./components/LoginForm";
import SocialAuthentication from "./components/SocialAuthentication";
import { useLogin, type LoginSchema } from "./hooks/useLogin";
import { useAuth } from "@/hooks";

export default function LoginPage() {
  const login = useLogin();
  const auth = useAuth();

  const navigate = useNavigate();
  const handleLogin = async (data: LoginSchema) => {
    try{
    await login.mutateAsync(data);
    await auth.onLogin();
    navigate({ to: ENDPOINTS.HOME });
    toast.success(`Dobrodošli nazad!`);
  } catch (error: any){
    const errorMessage= error.response?.data?.message || error.message;
  
  if (errorMessage === "Users.NotFoundByEmail") {
        toast.error("Korisnik sa ovom e-mail adresom nije pronađen.");
      } else if (errorMessage === "Users.InvalidPassword") {
        toast.error("Pogrešna lozinka. Pokušajte ponovo.");
      } else {
        toast.error("Došlo je do greške pri prijavi.");
      }
    }
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <ReturnToMenuLink />
      <Card className="sm:rounded-xl rounded-none h-auto shadow-xl flex relative p-0 mt-0.5">
        <div className="backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background rounded-xl flex flex-col px-4 sm:py-4 py-2 flex-1 w-auto">
          <div className="flex flex-wrap z-10 flex-col gap-5 sm:py-6 sm:px-8 px-4 py-4 sm:w-[430px]">
            <FormHeader
              title="Dobrodošli"
              subtitle="Unesite vaše korisničko ime i lozinku da biste se prijavili"
            />
            <LoginForm onLogin={handleLogin} isLoading={login.isPending} />
            <AuthAlternativesSeparator />
            <SocialAuthentication isLoading={login.isPending} />

            <div className="flex flex-row justify-center items-center gap-1">
              <p className="text-foreground/80 text-xs">Nemate nalog?</p>
              <Link to={ENDPOINTS.REGISTER}>
                <Button size="sm" className="text-[13px] px-0" variant="link">
                  Registrujte se
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <BorderBeam className="sm:block hidden" duration={8} size={200} />
      </Card>
    </div>
  );
}

const AuthAlternativesSeparator = () => {
  return (
    <div className="flex flex-row w-full gap-1 items-center">
      <span className="w-full border-t flex-1" />
      <div className="relative flex justify-center uppercase">
        <span className="!bg-clip-text bg-background font-semibold px-2 text-[11px] text-accent-foreground">
          ili nastavite sa
        </span>
      </div>
      <span className="w-full border-t flex-1" />
    </div>
  );
};

const ReturnToMenuLink = () => {
  const navigate = useNavigate();
  function handleClick() {
    navigate({ to: ENDPOINTS.HOME });
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            onClick={handleClick}
            className={
              "flex items-center gap-2.5 self-center font-medium cursor-pointer z-10"
            }
          >
            <div className="flex items-center justify-center rounded-md">
              <img
                src={appLogo}
                className="dark:filter-white dark:opacity-90 opacity-80 h-6 w-8"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="font-medium text-lg leading-none dark:text-foreground/85 text-foreground/80">
                mini-poslovi
              </p>
              <span className="text-[10px] font-medium text-muted-foreground">
                Nađi. Uradi. Zaradi
              </span>
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Vratite se na početnu stranicu</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

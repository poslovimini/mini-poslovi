import { Icons } from "@/components/custom/icons";
import { Button } from "@/components/ui/button";

export enum LoginProvider {
  Google = 1,
}

type SocialAuthenticationProps = {
  isLoading?: boolean;
};

export default function SocialAuthentication({
  isLoading,
}: SocialAuthenticationProps) {
  const handleGoogleLogin = async () => {
    const provider = LoginProvider.Google;
    window.location.href = `/api/external-login?provider=${provider}`;
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <Button
        disabled={isLoading}
        className="flex-1 py-1.5"
        variant="outline"
        type="button"
        onClick={handleGoogleLogin}
      >
        <Icons.Google className="h-5 w-5 mr-2" />
        Google
      </Button>
    </div>
  );
}

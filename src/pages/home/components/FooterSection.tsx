import appIcon from "@/assets/mini-poslovi.svg";
import { Icons } from "@/components/custom/icons";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";

const FooterSection = () => {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="w-full sm:mt-8 mt-4">
      <div className="container mx-auto">
        <div className="sm:py-6 pb-3 flex flex-col justify-start items-center w-full">
          <div className="flex items-center gap-2">
            <img
              className="h-6 aspect-[16/11] dark:filter-white opacity-95"
              src={appIcon}
              alt="logo"
            />
          </div>
          <ul className="sm:mt-3 mt-5 flex sm:flex-row flex-col items-center gap-4 flex-wrap">
            <li>
              <Link
                to={ENDPOINTS.BROWSE_JOB_ADS}
                className="text-muted-foreground hover:text-foreground"
              >
                Oglasi
              </Link>
            </li>
            <li>
              <Link
                to={ENDPOINTS.APPEARANCE_SETTINGS}
                className="text-muted-foreground hover:text-foreground"
              >
                Postavke
              </Link>
            </li>
            {!isAuthenticated && (
              <>
                <li>
                  <Link
                    to={ENDPOINTS.LOGIN}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Prijava
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link
                to={ENDPOINTS.TERMS}
                className="text-muted-foreground hover:text-foreground"
              >
                Uslovi korišćenja
              </Link>
            </li>
          </ul>
        </div>
        <Separator />
        <div className="py-5 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
          <span className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Mini-Poslovi. Sva prava zadržana.
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <a href="https://www.instagram.com/miniposlovi" target="_blank">
              <Icons.Instagram className="size-5 hover:text-foreground/85" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

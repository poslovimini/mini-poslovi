import { BorderBeam } from "@/components/custom/border-beam";
import { FlipWords } from "@/components/custom/flip-words";
import { TypewriterEffectSmooth } from "@/components/custom/typewriter-effect";
import { Button } from "@/components/ui/button";
import { useAuth, useIsMobile } from "@/hooks";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon, PlayIcon } from "lucide-react";
import appIcon from "@/assets/mini-poslovi.svg";

export default function CtaSection() {
  const { isAuthenticated } = useAuth();
  const isMobile = useIsMobile();

  const description = [
    {
      text: "Jednostavno rješenje",
      className:
        "text-base md:text-xl text-muted-foreground dark:text-muted-foreground sm:text-base",
    },
    {
      text: "za traženje i",
      className:
        "text-base md:text-xl text-muted-foreground dark:text-muted-foreground sm:text-base",
    },
    {
      text: "pružanje malih poslova.",
      className:
        "text-base md:text-xl text-muted-foreground dark:text-muted-foreground sm:text-base",
    },
  ];

  const flipWords = ["Nađi.", "Uradi.", "Zaradi."];

  return (
    <div className="flex flex-col items-center w-full gap-8 py-8 sm:py-16 lg:py-36">
      <div className="text-center flex flex-col sm:max-w-xl max-w-full w-full overflow-hidden">
        <img
          className="h-[72px] md:h-24 aspect-[16/11] dark:filter-white sm:mb-5 mb-3 opacity-95"
          src={appIcon}
          alt="logo"
        />

        <div className="flex justify-center relative mb-2.5">
          <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight sm:-translate-x-[25%]">
            Mini-Poslovi.
          </h1>
          <FlipWords
            words={flipWords}
            duration={1000}
            className="sm:absolute sm:left-[340px] md:left-[360px] text-left text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-primary/95 dark:text-primary/90"
          />
        </div>

        {isMobile ? (
          <p className="text-muted-foreground text-center sm:mt-1.5 text-[17px] md:text-lg">
            Jednostavno rješenje za traženje i pružanje malih poslova.
          </p>
        ) : (
          <TypewriterEffectSmooth
            className="md:mt-2 mt-1.5 [&_>_div_>_div]:text-center items-center justify-center"
            words={description}
            cursorClassName="translate-x-1.5 sm:-translate-y-px"
          />
        )}
      </div>
      <div className="flex gap-4 relative items-center justify-center">
        <Link to={isAuthenticated ? ENDPOINTS.JOB_ADS : ENDPOINTS.REGISTER}>
          <div className="relative">
            <Button className="rounded-full sm:h-11 sm:px-8! px-6! sm:text-base shadow-md transition-colors relative">
              <BorderBeam variant="default" duration={5} size={60} />
              Započnite
              <ArrowUpRightIcon className="!h-5 !w-5" />
            </Button>
          </div>
        </Link>
        {!isAuthenticated && (
          <Link to={ENDPOINTS.LOGIN}>
            <Button
              className="rounded-full sm:h-11 sm:px-8! px-6! sm:text-base shadow-md transition-colors relative"
              variant="outline"
            >
              <PlayIcon className="!h-5 !w-5" />
              Prijavite se
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}

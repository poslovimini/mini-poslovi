import { TypewriterEffectSmooth } from "@/components/custom/typewriter-effect";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";

export default function CtaSection() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center">
      {isAuthenticated && <CreateJobAdAction />}
      <div className="mx-auto mt-5 md:max-w-xl max-w-lg text-center">
        <h1
          className={cn(
            "inline-block bg-clip-text bg-gradient-to-b from-foreground to-gray-500 text-transparent dark:from-foreground dark:to-gray-500",
            "max-w-4xl xl:text-5xl lg:text-4xl text-3xl leading-[1.15] font-semibold tracking-tight sm:text-balance lg:font-semibold xl:tracking-tighter"
          )}
        >
          Pronađite posao ili kandidata za vaše poslove
        </h1>
      </div>
      <div className="mx-auto mt-5 sm:max-w-3xl w-full text-center">
        <p className="text-foreground/85 sm:text-balance sm:text-lg text-[14px]">
          Naša jednostavna pretraga pomaže vam da brzo pronađete odgovarajuće
          oglase ili kandidate. Započnite pretragu već danas!
        </p>
      </div>
    </div>
  );
}

const CreateJobAdAction = () => (
  <Link
    className="inline-flex backdrop-blur-sm items-center gap-x-2 rounded-full bg-primary/75 text-primary-foreground/95 dark:text-primary-foreground font-medium p-1 ps-5 text-sm hover:scale-105 duration-300 transition-transform"
    to={ENDPOINTS.NEW_JOB_AD}
  >
    Dodajte novi oglas
    <span className="bg-primary-foreground/75 inline-flex items-center justify-center gap-x-2 rounded-full px-2 py-2 text-sm font-semibold">
      <PlusIcon className="h-4 w-4 text-foreground/65" />
    </span>
  </Link>
);

import appIcon from "@/assets/mini-poslovi.svg";
import { Button } from "@/components/ui/button";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import Background from "./components/Background";
import { motion } from "motion/react";

export default function NotFoundPage() {
  return (
    <div className="relative h-dvh flex flex-col w-full sm:py-16 py-8">
      <Background />
      <div className="flex flex-col items-center justify-center h-full container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col px-4"
        >
          {/* Logo */}
          <div className="sm:mb-8 mb-4 flex items-center justify-center gap-2">
            <div className="bg-accent dark:bg-input/30 flex size-9 items-center justify-center rounded-md">
              <img
                src={appIcon}
                alt="logo"
                className="size-5 aspect-video dark:filter-white"
              />
            </div>
            <span className="text-xl font-semibold text-foreground/90">
              mini-poslovi
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-5 flex items-center gap-3">
              <span className="sm:text-7xl text-6xl font-semibold">404</span>
            </div>
            <h1 className="mb-2 sm:text-4xl text-2xl font-bold">
              Stranica nije pronađena
            </h1>
            <p className="text-muted-foreground">
              Ups! Stranica kojoj pokušavate da pristupite ne postoji.
            </p>
            <Link to={ENDPOINTS.HOME}>
              <Button className="mt-8 flex cursor-pointer items-center gap-2">
                <ArrowLeftIcon className="size-4" />
                Nazad na početnu
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* <div></div> */}
      </div>
    </div>
  );
}

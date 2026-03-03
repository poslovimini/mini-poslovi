import appIcon from "@/assets/mini-poslovi.svg";
import Particles from "@/components/custom/particles";
import { Spinner } from "@/components/ui/spinner";
import { useIsMobile } from "@/hooks";
import { motion, useReducedMotion } from "framer-motion";

export default function SplashScreen() {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  return (
    <div className="relative flex h-dvh w-full items-center justify-center bg-background overflow-hidden">
      <Particles
        className="absolute inset-0"
        quantity={!isMobile ? 60 : 10}
        ease={80}
        refresh
      />
      {/* Gradient light blob */}
      <motion.div
        className="
          absolute
          sm:size-[700px] size-96
          rounded-full
          bg-gradient-to-br
          dark:from-primary/10 from-primary
          via-primary/30 dark:via-primary/20
          dark:to-foreground/10 to-foreground/60
          blur-[120px] dark:blur-[100px]
        "
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 40, 0],
                y: [0, 30, 0],
                rotate: [0, 10, 0],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="relative flex flex-col items-center justify-center">
          <img
            src={appIcon}
            alt="Mini Poslovi logo"
            className="h-11 w-22 sm:h-18 sm:w-26 dark:opacity-40 opacity-30 dark:filter-white"
          />
          <Spinner className="size-5.5 sm:size-8 absolute z-10" />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight dark:text-foreground/85 text-foreground"
        >
          Mini-Poslovi.
        </motion.h1>
        {/* <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-foreground/75"
        >
          Učitavanje...
        </motion.span> */}
      </motion.div>
    </div>
  );
}

import { ArrowUpRightIcon, PlayIcon } from "lucide-react";
import { motion } from "motion/react";

import mobileDark from "@/assets/mobile-dark.png";
import mobileLight from "@/assets/mobile-light.png";
import { BorderBeam } from "@/components/custom/border-beam";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth, useTheme } from "@/hooks";
import { cn } from "@/lib/utils";
import { ENDPOINTS } from "@/utils/constants/endpoints";
import { Link } from "@tanstack/react-router";

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const { theme } = useTheme();

  const heading = "Mini Poslovi";
  const subheading = "Nađi. Uradi. Zaradi.";
  const description =
    "Jednostavno rješenje za traženje i pružanje malih poslova.";

  return (
    <section className={"py-10 pt-8 sm:py-16 sm:pt-16 w-full relative"}>
      <SectionBackground />
      {/* </div> */}
      <div className="container w-full mx-auto max-w-screen-2xl flex flex-col md:items-start items-stretch justify-between gap-x-8 gap-y-12 md:flex-row px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col gap-7 lg:w-2/3 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <div className="font-bold tracking-tight flex flex-col text-foreground text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              <h1 className="sm:mb-0 mb-1">{heading}</h1>
              <h2 className="md:mt-3 text-4xl text-[28px] sm:text-[38px] md:text-5xl lg:text-6xl sm:font-medium font-medium bg-clip-text bg-gradient-to-b from-foreground/90 to-gray-500 text-transparent dark:from-foreground/75 dark:to-gray-500 sm:tracking-tighter tracking-tight">
                {subheading}
              </h2>
            </div>
            <p className="text-base text-muted-foreground md:text-lg lg:text-xl leading-relaxed">
              {description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div
              className={cn(
                "flex flex-row items-start gap-5 lg:gap-7 relative",
                !isAuthenticated &&
                  "sm:justify-start justify-center w-full sm:[&>a]:flex-0 [&>a]:flex-1"
              )}
            >
              <Link to={ENDPOINTS.BROWSE_JOB_ADS}>
                <Button className="rounded-md sm:h-11 sm:px-8! px-6! sm:text-base shadow-md transition-colors relative w-full sm:w-auto">
                  <ArrowUpRightIcon className="size-5!" />
                  Započnite
                </Button>
              </Link>
              {!isAuthenticated && (
                <Link to={ENDPOINTS.REGISTER}>
                  <Button
                    className="rounded-md sm:h-11 sm:px-8! px-6! sm:text-base shadow-md transition-colors relative w-full sm:w-auto"
                    variant="outline"
                  >
                    <BorderBeam variant="outline" duration={5} size={60} />
                    <PlayIcon className="size-5!" />
                    Registrujte se
                  </Button>
                </Link>
              )}

              {!isAuthenticated && (
                <svg
                  width="232"
                  height="187"
                  viewBox="0 0 232 187"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-20 translate-y-24 -bottom-24 lg:block hidden"
                >
                  <path
                    d="M16.0439 185.417C49.6136 191.49 126.317 125.391 121.762 74.1373C116.069 10.0708 21.1127 34.9571 48.82 93.2459C76.5273 151.535 220.975 140.213 214.47 25.6005"
                    stroke="var(--primary)"
                    strokeOpacity="0.5"
                    strokeLinecap="round"
                    strokeDasharray="10 10"
                    strokeDashoffset="0"
                    opacity="1"
                  ></path>
                  <path
                    d="M221.9 21.2326L212.919 13.8813L205.567 22.8631"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="1"
                    pathLength="1"
                    strokeDashoffset="0px"
                    strokeDasharray="1px 1px"
                  ></path>
                </svg>
              )}
            </div>
          </motion.div>
        </div>

        <div className="relative flex flex-row lg:mx-10 gap-2 sm:self-start self-center">
          {/* BADGES */}
          <div className="relative py-16 lg:block hidden">
            {[
              {
                text: "Jednostavno",
                className: "top-14 -right-2 rotate-[10deg]",
              },
              {
                text: "Brzo i lako",
                className: "top-1/3 -right-6 rotate-[-12deg]",
              },
              {
                text: "Besplatno",
                className: "top-1/2 -right-0 rotate-[6deg]",
              },
              {
                text: "Sigurno",
                className: "top-[65%] -right-6 rotate-[-8deg]",
              },
              {
                text: "Bez komplikacija",
                className: "bottom-28 -right-3 rotate-[12deg]",
              },
              {
                text: "24/7 dostupno",
                className: "bottom-14 -right-5 rotate-[-6deg]",
              },
            ].map((badge, i) => (
              <motion.div
                key={badge.text}
                className={`absolute ${badge.className}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.4 + i * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                style={{
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: "3s",
                  animationIterationCount: "infinite",
                }}
              >
                <Badge
                  variant="outline"
                  className="hover:scale-105 transition-all duration-300"
                >
                  {badge.text}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* PHONE */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative self-center flex flex-row"
          >
            <div className="absolute top-5 left-1/2 h-[92%]! w-[69%]! -translate-x-[52%] overflow-hidden rounded-[35px]">
              <img
                src={theme == "dark" ? mobileDark : mobileLight}
                alt={"Screenshot"}
                className="size-full object-cover object-[50%_0%]"
              />
            </div>

            <img
              className="relative z-10"
              src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mockups/phone-2.png"
              width={340}
              height={500}
              alt="iphone"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SectionBackground = () => {
  return (
    <>
      <div
        className={cn(
          "absolute inset-0 bg-background",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_35%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_35%,transparent)_1px,transparent_1px)]"
        )}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
    </>
  );
};

export default HeroSection;

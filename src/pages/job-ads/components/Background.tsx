import Particles from "@/components/custom/particles";
import { useIsMobile } from "@/hooks";

export default function Background() {
  const isMobile = useIsMobile();
  return (
    <>
      <Particles
        className="absolute inset-0"
        quantity={isMobile ? 50 : 200}
        ease={isMobile ? 20 : 80}
        refresh
      />
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="from-primary/60 to-secondary/20 absolute top-0 left-1/2 sm:size-[500px] size-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br dark:opacity-20 opacity-50 blur-3xl" />

        <div className="from-primary/60 to-secondary/20 fixed bottom-0 left-1/2 sm:h-[400px] sm:w-[1000px] size-[250px] -translate-x-1/2 translate-y-1/2 rounded-full bg-gradient-to-br dark:opacity-5 opacity-20 blur-3xl" />
      </div>
    </>
  );
}

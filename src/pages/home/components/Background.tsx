import DotPattern from "@/components/custom/dot-pattern";
import Particles from "@/components/custom/particles";
import { cn } from "@/lib/utils";

type BackgroundProps = {
  width?: number;
  height?: number;
};

export default function Background({
  width = 48,
  height = 48,
}: BackgroundProps) {
  return (
    <>
      <div className="inset-0 absolute bg-primary/50 dark:bg-primary/30 opacity-5 -z-10" />
      <DotPattern
        width={width}
        height={height}
        cx={5}
        cy={1}
        cr={1}
        className={cn(
          "[mask-image:radial-gradient(ellipse,rgba(0,0,0,0.3)_30%,black_50%)]",
          "dark:fill-slate-700"
        )}
      />
      <Particles
        className="absolute inset-0"
        quantity={100}
        ease={80}
        refresh
      />
    </>
  );
}

import { cn } from "@/lib/utils";

type FormHeaderProps = {
  title: string;
  subtitle: string;
  className?: string;
};

export default function FormHeader(props: FormHeaderProps) {
  return (
    <div
      className={cn(
        `flex flex-col gap-2 justify-center items-center sm:mb-4 mb-2`,
        props.className
      )}
    >
      <h1 className="sm:text-3xl text-3xl font-bold text-center bg-gradient-to-r dark:from-primary from-primary/75 dark:to-primary/50 to-primary bg-clip-text tracking-tighter text-transparent">
        {props.title}
      </h1>
      <p className="text-center text-[13px] sm:text-sm text-muted-foreground">
        {props.subtitle}
      </p>
    </div>
  );
}

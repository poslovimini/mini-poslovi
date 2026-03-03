import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "lucide-react";
import { useCallback } from "react";

export interface ThemeToggleButtonProps {
  theme?: "light" | "dark";
  showLabel?: boolean;
  className?: string;
}
export const ThemeToggleButton = ({
  showLabel = false,
  className,
}: ThemeToggleButtonProps) => {
  const { switchTheme, theme } = useTheme();

  const handleClick = useCallback(() => {
    switchTheme();
  }, [theme]);

  return (
    <Button
      variant="secondary"
      size={showLabel ? "default" : "sm"}
      onClick={handleClick}
      className={cn(
        "relative overflow-hidden transition-all  text-primary size-8",
        showLabel && "gap-2",
        className
      )}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? (
        <SunIcon className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <MoonIcon className="h-[1.2rem] w-[1.2rem]" />
      )}
      {showLabel && (
        <span className="text-sm">
          {theme === "light" ? "Tamna" : "Svijetla"}
        </span>
      )}
    </Button>
  );
};

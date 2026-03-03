import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { JobAdCategory } from "../../types";
import { JobAdCategories } from "../../utils";

type CategoryTabsProps = {
  category?: JobAdCategory;
  onChangeCategory: (value: JobAdCategory) => void;
  className?: string;
};

export default function CategoryTabs({
  category,
  onChangeCategory,
  className,
}: CategoryTabsProps) {
  const categories = [...JobAdCategories];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-start w-full",
        className
      )}
    >
      <ScrollArea className="mx-auto w-[min(calc(100dvw-32px),1400px)]">
        <Tabs
          value={category?.toString()}
          onValueChange={(value) => onChangeCategory(Number(value))}
        >
          <div className={"flex flex-row relative w-full"}>
            <TabsList className="mx-auto pb-1.5 flex flex-row flex-nowrap justify-between items-stretch sm:gap-4 h-auto bg-transparent border-b border-border/50 rounded-none shadow-none">
              {categories.map((tab) => {
                const isActive = category === tab.id;
                const Icon = tab.Icon;

                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id?.toString()}
                    className={cn(
                      "relative rounded-full flex flex-col gap-1.5",
                      "rounded-3xl shadow-none! sm:min-w-40 min-w-32 sm:py-2 py-2 sm:px-2 px-8 border-0 text-muted-foreground bg-transparent!",
                      isActive && "text-foreground"
                    )}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {isActive && (
                      <>
                        <motion.div
                          layoutId="clickedbutton"
                          transition={{
                            type: "spring",
                            bounce: 0.3,
                            duration: 0.6,
                          }}
                          className={cn(
                            "absolute inset-0 backdrop-blur-sm rounded-full -z-10",
                            "bg-secondary/50 dark:bg-secondary/25 rounded-3xl"
                          )}
                        />
                        <span className="border-b-2 w-12 border-primary/75 absolute -bottom-2" />
                      </>
                    )}
                    <div
                      className={cn(
                        "transition-transform duration-200",
                        isActive && "scale-110"
                      )}
                    >
                      <Icon
                        className="sm:size-8 size-6 mr-2"
                        strokeWidth={1.15}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium text-center leading-tight max-w-28 text-wrap"
                      )}
                    >
                      {tab.label}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </Tabs>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </div>
  );
}

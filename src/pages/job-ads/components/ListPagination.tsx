import { Card } from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

export const ListPagination = ({
  page = 1,
  totalPages = 1,
  onPageChange,
  className,
}: {
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}) => {
  const changePage = (p: number) => {
    onPageChange?.(p);
  };

  const pages: (number | "...")[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className={cn("flex justify-center z-10", className)}>
      <Card className="flex flex-row items-center gap-1 text-card-foreground rounded-full border shadow-lg sm:p-1 p-0.5 px-1">
        <Pagination>
          <PaginationContent>
            <PaginationItem
              onClick={() => changePage(Math.max(1, page - 1))}
              className={cn(
                "[&_>_a]:rounded-full [&_>_a]:sm:h-9 [&_>_a]:h-8 cursor-pointer",
                page <= 1 && "opacity-40 pointer-events-none"
              )}
            >
              <PaginationPrevious />
            </PaginationItem>

            {pages.map((p, idx) =>
              p === "..." ? (
                <PaginationItem key={`e-${idx}`}>
                  <PaginationEllipsis className="text-foreground/75" />
                </PaginationItem>
              ) : (
                <PaginationItem
                  key={`p-${p}`}
                  onClick={() => changePage(p as number)}
                  className="[&_>_a]:rounded-full [&_>_a]:sm:size-9 [&_>_a]:size-8 cursor-pointer"
                >
                  <PaginationLink isActive={p === page}>{p}</PaginationLink>
                </PaginationItem>
              )
            )}

            <PaginationItem
              onClick={() => changePage(Math.min(totalPages, page + 1))}
              className={cn(
                "[&_>_a]:rounded-full [&_>_a]:sm:h-9 [&_>_a]:h-8 cursor-pointer",
                page >= totalPages && "opacity-40 pointer-events-none"
              )}
            >
              <PaginationNext />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Card>
    </div>
  );
};

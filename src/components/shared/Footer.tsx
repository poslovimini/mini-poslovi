import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="sticky z-50 py-4 md:px-8 shadow-sm bg-background bottom-0 w-full border-t border-border/80">
      <div className="flex gap-10 justify-center items-center">
        <div className="space-y-1">
          <h4 className="text-sm font-medium leading-none">
            Mini Poslovi @ 2025
          </h4>
        </div>
        <Separator orientation="vertical" className="h-6! hidden sm:block" />
        <div className="items-end flex-col text-sm hidden sm:flex">
          <p className="text-xs">Kontakt</p>
          <p className="text-[13px] font-medium">poslovimini@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}

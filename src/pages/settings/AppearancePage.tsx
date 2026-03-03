import { ScrollArea } from "@/components/ui/scroll-area";
import AppearanceForm from "./components/AppearanceForm";
import { Separator } from "@/components/ui/separator";

export default function AppearancePage() {
  return (
    <div className="space-y-6 overflow-hidden flex flex-col sm:p-0 pl-4 py-5">
      <div className="pr-4">
        <h3 className="text-lg font-medium">Izgled i jezik aplikacije</h3>
        <p className="text-sm text-muted-foreground">
          Prilagodite izgled i jezik aplikacije. Automatski se prebacujte između
          svetle i tamne teme i birajte jezik po želji.
        </p>
      </div>
      <Separator className="block sm:hidden" />

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4 pb-6">
          <AppearanceForm />
        </ScrollArea>
      </div>
    </div>
  );
}

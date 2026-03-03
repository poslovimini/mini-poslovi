import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import SecurityPasswordCard from "./components/SecurityPasswordCard";

export default function SecurityPage() {
  return (
    <div className="space-y-6 overflow-hidden flex flex-col sm:p-0 pl-4 py-5">
      <div className="pr-4">
        <h3 className="text-lg font-medium">Sigurnost naloga</h3>
        <p className="text-sm text-muted-foreground">
          Upravljajte sigurnosnim postavkama svog naloga. Promijenite lozinku i
          upravljajte načinima prijave.
        </p>
      </div>
      <Separator className="block sm:hidden" />

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4 pb-6">
          <div className="max-w-screen-md flex flex-col gap-6">
            <SecurityPasswordCard />

            {/* <Card>
              <CardHeader>
                <CardTitle>2-Step verification</CardTitle>
                <Badge variant="secondary" className="">
                  Coming soon
                </Badge>
                <CardDescription>
                  Your account holds great value to hackers. Enable two-step
                  verification to safeguard your account!
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15">
                      <span className="text-sm font-semibold text-primary">
                        G
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium">Google Prijava</h4>
                      <p className="text-muted-foreground text-sm">
                        Prijavite se na Vaš nalog putem Google SSO
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700"
                  >
                    Omogućena
                  </Badge>
                </div>
              </CardContent>
            </Card> */}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

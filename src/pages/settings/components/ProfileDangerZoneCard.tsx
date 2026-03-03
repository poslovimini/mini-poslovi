import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Trash2Icon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useGetUserDetails } from "../hooks/useGetUserDetails";
import { useDeleteUser } from "../hooks/useDeleteUser";
import { useAuth } from "@/hooks";
import { useNavigate } from "@tanstack/react-router";
import { ENDPOINTS } from "@/utils/constants/endpoints";

export default function ProfileDangerZoneCard() {
  const [open, setOpen] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const { isLoading } = useGetUserDetails();
  const deleteUser = useDeleteUser();

  const handleDelete = async () => {
    await deleteUser.mutateAsync(undefined, {
      onSuccess: async () => {
        toast.success("Vaš nalog je uspješno obrisan.");
        await auth.onLogout();
        navigate({ to: ENDPOINTS.HOME });
      },
    });
    setOpen(false);
  };

  return (
    <>
      <Card className="border-destructive/50 mb-6">
        
        
        <CardContent className="pb-4">
          <div className="flex flex-wrap gap-2.5 items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base">Obriši nalog</Label>
              <p className="text-muted-foreground text-sm">
                Trajno briše tvoj nalog i sve povezane podatke
              </p>
            </div>
            <Button
              disabled={isLoading}
              variant="destructive"
              onClick={() => setOpen(true)}
            >
              <Trash2Icon className="mr-2 h-4 w-4" />
              Obriši nalog
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Da li ste sigurni?</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            Ova radnja je <strong>nepovratna</strong>. Ako obrišete svoj nalog,
            svi vaši podaci biće trajno izgubljeni.
          </p>

          <DialogFooter className="mt-4">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Odustani
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Obriši nalog
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

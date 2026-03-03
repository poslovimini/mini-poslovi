import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import DeleteAlertDialog from "@/components/custom/delete-alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@tanstack/react-router";
import { MoreHorizontalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { useDeleteJobAd } from "../../hooks/useDeleteJobAd";
import { JobAdStatus, type ManagedJobAd } from "../../types";
import { toast } from "sonner";
import { useAuth } from "@/hooks";
import { JobStatusMap } from "../../utils";
import { useChangeJobAdStatus } from "../../hooks/useChangeJobAdStatus";

type ManageJobAdPopupProps = {
  item: ManagedJobAd;
  className?: string;
};

export default function ManageJobAdPopup({
  item,
  className,
}: ManageJobAdPopupProps) {
  const { isAdmin } = useAuth();
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [status, setStatus] = useState(item.status);
  const changeJobAd = useChangeJobAdStatus(item.adId);

  const handleChangeJobAdStatus = async (value: string) => {
    const status = parseInt(value) as JobAdStatus;
    await changeJobAd.mutateAsync({ status });
    setStatus(status);
  };

  const availableStatuses = isAdmin
    ? [
        JobAdStatus.Available,
        JobAdStatus.Reserved,
        JobAdStatus.Completed,
        JobAdStatus.Deleted,
        JobAdStatus.Restricted,
      ]
    : [JobAdStatus.Available, JobAdStatus.Reserved, JobAdStatus.Completed];

  return (
    <div className={cn("self-end block", className)}>
      <Popover onOpenChange={setPopupOpen} open={isPopupOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="">
            <MoreHorizontalIcon className="h-5" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-auto p-5 min-w-[360px] min-h-[200px] flex"
        >
          <div className="flex-1 flex flex-col">
            <h4 className="leading-none text-base font-semibold tracking-tight mb-1.5">
              Upravljajte oglasom
            </h4>
            <p className="text-sm">Odaberite akciju za "{item.title}"</p>

            <div className="flex items-center justify-start gap-2.5 mt-4 mb-3">
              <Label htmlFor="status-select" className="text-sm font-medium">
                Status oglasa:
              </Label>
              <Select
                value={String(status)}
                onValueChange={handleChangeJobAdStatus}
              >
                <SelectTrigger
                  size="sm"
                  id="status-select"
                  className="min-w-[180px] flex-1"
                >
                  <SelectValue placeholder="Odaberite status" />
                </SelectTrigger>
                <SelectContent>
                  {availableStatuses.map((status) => (
                    <SelectItem key={status} value={String(status)}>
                      {JobStatusMap.get(status)?.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 mt-auto">
              <Link
                to={`/job-ads/$adId/edit`}
                params={{ adId: item.adId }}
                className="flex-1 font-normal"
              >
                <Button variant="secondary" size="sm" className="w-full">
                  <PencilIcon />
                  Uredite oglas
                </Button>
              </Link>
              {!isAdmin && <RemoveJobAd adId={item.adId} />}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

type RemoveJobAdProps = {
  adId: string;
};

const RemoveJobAd = ({ adId }: RemoveJobAdProps) => {
  const deleteJobAd = useDeleteJobAd();
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    await deleteJobAd.mutateAsync(adId, {
      onSuccess: () => {
        toast.info("Oglas je uspješno obrisan.");
      },
    });
    setOpen(false);
  };

  return (
    <DeleteAlertDialog
      isLoading={deleteJobAd.isPending}
      isOpen={open}
      onOpenChange={setOpen}
      onConfirm={handleDelete}
      title="Da li ste sigurni?"
      subtitle="Ovaj postupak ne može da se opozove. Oglas i sav njegov sadržaj će biti trajno obrisan."
    >
      <Button
        variant="outline"
        size="sm"
        className="flex-1 h-8 font-normal text-destructive border-destructive dark:border-destructive hover:text-destructive hover:bg-destructive/5 dark:hover:bg-destructive/5 dark:bg-transparent"
      >
        <Trash2Icon />
        Obrišite oglas
      </Button>
    </DeleteAlertDialog>
  );
};

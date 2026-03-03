import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";
import { Spinner } from "@/components/ui/spinner";

type DeleteAlertDialogProps = {
  isLoading: boolean;
  children: ReactNode;
  isOpen: boolean;
  onOpenChange: (value: boolean) => void;
  onConfirm: () => void;
  title?: string;
  subtitle?: string;
};

export default function DeleteAlertDialog(props: DeleteAlertDialogProps) {
  return (
    <AlertDialog open={props.isOpen} onOpenChange={props.onOpenChange}>
      <AlertDialogTrigger asChild>{props.children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{props.title}</AlertDialogTitle>
          <AlertDialogDescription>{props.subtitle}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-3">
          <AlertDialogCancel>Odustani</AlertDialogCancel>
          <Button
            disabled={props.isLoading}
            onClick={props.onConfirm}
            variant="destructive"
            type="submit"
          >
            {props.isLoading && <Spinner />}
            Nastavi
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

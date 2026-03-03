import { ScrollArea } from "@/components/ui/scroll-area";
import Background from "./components/Background";
import UpsertJobAdForm from "./components/upsert/UpsertJobAdForm";
import { useCreateJobAd, type CreateJobAdSchema } from "./hooks/useCreateJobAd";
import { toast } from "sonner";

export default function CreateJobAdPage() {
  const createJobAd = useCreateJobAd();

  const handleCreateJobAd = async (data: CreateJobAdSchema) => {
    await createJobAd.mutateAsync(data, {
      onSuccess: () => {
        toast.info("Oglas je uspješno kreiran!");
      },
    });
  };

  return (
    <ScrollArea className="flex-1 z-20">
      <Background />
      <div className="relative h-full flex flex-col w-full">
        <div className="max-w-3xl w-full mx-auto sm:py-10 z-10">
          <UpsertJobAdForm
            pending={createJobAd.isPending}
            onSubmit={handleCreateJobAd}
          />
        </div>
      </div>
    </ScrollArea>
  );
}

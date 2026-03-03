import { ScrollArea } from "@/components/ui/scroll-area";
import Background from "./components/Background";
import { EditJobAdSection } from "./components/upsert/EditJobAdSection";
import { useUpdateJobAd, type UpdateJobAdSchema } from "./hooks/useUpdateJobAd";
import { toast } from "sonner";

type EditJobAdPageProps = {
  jobAdId: string;
};

export default function UpdateJobAdPage({ jobAdId }: EditJobAdPageProps) {
  const updateJobAd = useUpdateJobAd(jobAdId);

  const handleUpdateJobAd = async (data: UpdateJobAdSchema) => {
    await updateJobAd.mutateAsync(data, {
      onSuccess: () => {
        toast.success("Oglas je uspješno ažuriran.");
      },
    });
    console.log(data);
  };

  return (
    <ScrollArea className="flex-1 z-20">
      <Background />
      <EditJobAdSection
        jobAdId={jobAdId}
        pending={updateJobAd.isPending}
        onUpdateJobAd={handleUpdateJobAd}
      />
    </ScrollArea>
  );
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "@tanstack/react-router";
import { GhostIcon } from "lucide-react";
import { useGetJobAd } from "../../hooks/useGetJobAd";
import type { UpdateJobAdSchema } from "../../hooks/useUpdateJobAd";
import UpsertJobAdForm from "./UpsertJobAdForm";
import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";

type EditJobAdSectionProps = {
  jobAdId: string;
  pending?: boolean;
  onUpdateJobAd: (jobAd: UpdateJobAdSchema) => void;
};

export const EditJobAdSection = ({
  jobAdId,
  pending,
  onUpdateJobAd,
}: EditJobAdSectionProps) => {
  const jobAd = useGetJobAd(jobAdId);

  if (jobAd.isLoading)
    return (
      <UpsertFormContainer>
        <UpsertJobAdFormLoader />
      </UpsertFormContainer>
    );

  if (!jobAd.data && !jobAd.isLoading) return <JobAdNotFoundPlaceholder />;

  return (
    <div className="relative h-full flex flex-col w-full">
      <UpsertFormContainer>
        <UpsertJobAdForm
          pending={pending}
          jobAd={jobAd.data}
          onSubmit={onUpdateJobAd}
        />
      </UpsertFormContainer>
    </div>
  );
};

const UpsertFormContainer = ({ children }: { children: ReactNode }) => {
  return (
    <div className="max-w-3xl w-full mx-auto sm:py-10 z-10">{children}</div>
  );
};

const UpsertJobAdFormLoader = () => {
  return (
    <Card className="shadow-lg border border-border/70 sm:rounded-xl rounded-none">
      <CardHeader>
        <CardTitle className="">
          <Skeleton className="h-8 w-64" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-80 mt-1" />
        </CardDescription>
      </CardHeader>

      <Separator />

      <CardContent className="flex flex-col">
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-28 w-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2 mt-2">
            <Skeleton className="h-4 w-24" />
            <div className="flex sm:flex-row flex-col gap-3 mt-2">
              <Skeleton className="h-20 w-full sm:w-1/3 rounded-xl" />
              <Skeleton className="h-20 w-full sm:w-1/3 rounded-xl" />
              <Skeleton className="h-20 w-full sm:w-1/3 rounded-xl" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </CardContent>

      <Separator />
      <CardFooter className="flex justify-end gap-3">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 w-32" />
      </CardFooter>
    </Card>
  );
};

const JobAdNotFoundPlaceholder = () => {
  const router = useRouter();

  return (
    <Empty className="py-12 mt-6">
      <EmptyHeader className="max-w-md">
        <EmptyMedia variant="icon" className="mb-0 p-6 bg-accent">
          <GhostIcon className="size-7" strokeWidth={1.15} />
        </EmptyMedia>
        <EmptyTitle>Oglas nije pronađen</EmptyTitle>
        <EmptyDescription>
          Oglas kojem pokušavate pristupiti ne postoji, možda je obrisan ili
          više nije dostupan.
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>
        <Button
          onClick={() => {
            router.history.back();
          }}
        >
          Vratite se nazad
        </Button>
      </EmptyContent>
    </Empty>
  );
};

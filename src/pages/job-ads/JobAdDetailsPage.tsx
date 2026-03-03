import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn, formatDate } from "@/lib/utils";
import {
  BriefcaseIcon,
  CircleQuestionMarkIcon,
  DollarSignIcon,
  MapPinIcon,
  PhoneIcon,
  PinIcon,
  TagIcon,
  UserIcon,
} from "lucide-react";
import Background from "./components/Background";
import { getJobAdStatusBadge } from "./components/manage/JobAdListItem";
import { useGetJobAdDetails } from "./hooks/useGetJobAdDetails";
import { JobAdPriceType } from "./types";
import { JobAdPriceMap, JobCategoryMap, JobStatusMap } from "./utils";
import { Spinner } from "@/components/ui/spinner";

type JobAdDetailsPageProps = {
  jobAdId: string;
};

export default function JobAdDetailsPage({ jobAdId }: JobAdDetailsPageProps) {
  const jobAd = useGetJobAdDetails(jobAdId);
  const item = jobAd.data;

  if (jobAd.isLoading) return <JobAdDetailsLoader />;
  if (!item) return null;

  const jobCategory = JobCategoryMap.get(item.category);
  const jobStatus = JobStatusMap.get(item.status);
  const jobPriceType = JobAdPriceMap.get(item.priceType);
  if (!jobCategory || !jobStatus || !jobPriceType) return null;

  return (
    <ScrollArea className="flex-1 z-20">
      <Background />
      <div className="container max-w-screen-2xl mx-auto py-8 px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant={getJobAdStatusBadge(jobStatus.id)}>
                  {jobStatus.label}
                </Badge>
                {item.isHighlighted && (
                  <Badge variant="outline">
                    <PinIcon className="rotate-45" />
                    Izdvojen oglas
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-balance mb-2">
                {item.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                Objavljeno {formatDate(item.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="space-y-6">
          <div className="grid lg:grid-cols-7 gap-6">
            <Card className="lg:col-span-3 z-10">
              <CardHeader>
                <CardTitle>Osnovne informacije</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <BriefcaseIcon className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Kategorija</p>
                    <p className="font-medium">{jobCategory.label}</p>
                  </div>
                </div>
                <Separator className="bg-border/60" />
                <div className="flex items-center gap-3">
                  <DollarSignIcon className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Način plaćanja
                    </p>
                    <p className="font-medium">{jobPriceType.label}</p>
                  </div>
                </div>
                {item.price && (
                  <>
                    <Separator className="bg-border/60" />
                    <div className="flex items-center gap-3">
                      <TagIcon className="size-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Cijena</p>
                        <p className="font-medium text-xl">
                          {item.price}
                          <span className="text-base text-foreground/80">
                            {" "}
                            KM
                            {item.priceType === JobAdPriceType.PerHour && (
                              <span className="text-base text-foreground/80">
                                /sat
                              </span>
                            )}
                          </span>
                        </p>
                      </div>
                    </div>
                  </>
                )}
                <Separator className="bg-border/60" />

                <div className="flex items-center gap-3">
                  <CircleQuestionMarkIcon className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Status objave
                    </p>
                    <p className="font-medium">{jobStatus.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-4 z-10">
              <CardHeader>
                <CardTitle>Ostale informacije</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-5">
                <div className="">
                  <h3 className="font-medium mb-3">Datum objave</h3>
                  <div className="flexflex-col gap-1 leading-none">
                    <p className="">{formatDate(item.createdAt)}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Lokacija posla</h3>
                  <div className="flex flex-row gap-1 leading-none">
                    <p className="">{item.location},</p>
                    <p className="text-muted-foreground text-[15px]">
                      {item.address}
                    </p>
                  </div>
                </div>
                <p
                  className={cn(
                    "text-foreground/85 leading-relaxed whitespace-pre-wrap",
                    !item.description &&
                      "text-muted-foreground italic text-[15px]"
                  )}
                >
                  {item.description || "Nema opisa."}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-8 gap-6">
            <Card className="lg:col-span-4 z-10">
              <CardHeader>
                <CardTitle>Informacije o oglašivaču</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <UserIcon className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ime</p>
                      <p className="font-normal">{item.userDisplayName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <PhoneIcon className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Telefon</p>
                      <a
                        href={`tel:${item.contactPhone}`}
                        className="font-normal hover:underline"
                      >
                        {item.contactPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <MapPinIcon className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Mjesto</p>
                      <p className="font-normal">{item.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <BriefcaseIcon className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Član od</p>
                      <p className="font-normal">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>

              <Separator className="mt-auto" />
              <CardFooter className="self-end">
                <Button disabled variant="outline">
                  Pogledaj profil (uskoro)
                </Button>
              </CardFooter>
            </Card>

            <Card className="lg:col-span-4 z-10">
              <CardHeader>
                <div className="flex flex-row gap-2.5 items-center">
                  <CardTitle>Prijava za posao</CardTitle>
                  <Badge variant="secondary">Uskoro dostupno</Badge>
                </div>
                <CardDescription>
                  Pošaljite prijavu i objasnite zašto ste pravi izbor za ovaj
                  posao.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 opacity-60 pointer-events-none">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Vaša prijava</label>
                  <textarea
                    className="border-input dark:bg-input/30 flex min-h-32 w-full rounded-md border bg-transparent px-3 py-2 text-sm"
                    placeholder="Opišite svoje iskustvo i zašto ste zainteresovani za ovaj posao..."
                    disabled
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimalno 50 karaktera
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Vaša cijena</label>
                    <input
                      type="number"
                      className="border-input dark:bg-input/30 h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm"
                      placeholder="250"
                      disabled
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Dostupnost</label>
                    <select
                      className="border-input dark:bg-input/30 h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm"
                      disabled
                    >
                      <option>Izaberite dostupnost</option>
                    </select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="self-end">
                <Button disabled>Pošalji prijavu</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}

const JobAdDetailsLoader = () => {
  return (
    <div className="h-full w-full flex items-center justify-center gap-1.5">
      <Spinner />
      Učitavanje...
    </div>
  );
};

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageOffIcon, UploadIcon, XIcon } from "lucide-react";
import { useGetUserDetails } from "../hooks/useGetUserDetails";

export default function ProfileAvatarCard() {
  const userInfo = useGetUserDetails();

  if (userInfo.isLoading) return <ProfileAvatarCardSkeleton />;

  return (
    <Card className="pointer-events-none opacity-40">
      <ProfileAvatarCardHeader />
      <CardContent className="">
        <div className="flex flex-row flex-wrap w-fit items-center gap-3 relative">
          <Avatar className="size-18">
            <AvatarImage src={userInfo.data?.avatar} alt="Profile" />
            <AvatarFallback className="bg-muted/50">
              <ImageOffIcon
                className="text-foreground size-6"
                strokeWidth={1.35}
              />
            </AvatarFallback>
          </Avatar>

          <ButtonGroup>
            <Button variant="secondary" size="sm" className="border">
              <UploadIcon />
              Dodaj sliku
            </Button>
            <Button variant="outline" size="sm">
              <XIcon />
              Ukloni
            </Button>
          </ButtonGroup>
        </div>
      </CardContent>
    </Card>
  );
}

const ProfileAvatarCardHeader = () => (
  <CardHeader>
    <CardTitle>Profilni Avatar (uskoro)</CardTitle>
    <CardDescription>
      Avatar je tvoja profilna slika. Svi koji posjete tvoj profil moći će da je
      vide.
    </CardDescription>
  </CardHeader>
);

const ProfileAvatarCardSkeleton = () => {
  return (
    <Card className="pointer-events-none opacity-40">
      <ProfileAvatarCardHeader />
      <CardContent>
        <div className="flex flex-row flex-wrap w-fit items-center gap-3 relative">
          <Skeleton className="size-18 rounded-full" />
          <Skeleton className="h-8 w-36 " />
        </div>
      </CardContent>
    </Card>
  );
};

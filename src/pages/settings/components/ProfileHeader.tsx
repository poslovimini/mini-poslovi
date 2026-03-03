import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getInitials } from "@/lib/utils";
import { CalendarIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { toast } from "sonner";
import { useGetUserDetails } from "../hooks/useGetUserDetails";
import { UserRolesMap } from "@/pages/users/utils";

export default function ProfileHeader() {
  const userInfo = useGetUserDetails();

  if (userInfo.isLoading) return <ProfileHeaderSkeleton />;

  const data = userInfo.data;

  if (!data) {
    toast.error("Nije moguće učitati podatke o korisniku");
    return;
  }

  const userRole = UserRolesMap.get(data.role);

  return (
    <div className="flex flex-col items-start gap-x-6 gap-y-4 md:flex-row md:items-start">
      <Avatar className="sm:size-28 size-28 border">
        <AvatarImage src={data.avatar} alt="Profile" />
        <AvatarFallback className="text-2xl bg-muted/60">
          {getInitials(data.displayName ?? "")}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-1">
        <div className="flex flex-wrap gap-2 flex-row items-center">
          <h1 className="text-2xl font-bold">{data.displayName}</h1>
          {userRole && <Badge variant="secondary">{userRole.label}</Badge>}
        </div>
        <div className="text-foreground/90 flex items-end flex-wrap gap-x-4 gap-y-2 text-[15px]">
          <div className="flex items-center gap-1">
            <MailIcon className="size-4" />
            {data.email}
          </div>
          {data.location && (
            <div className="flex items-center gap-1">
              <MapPinIcon className="size-4" />
              {data.location}
            </div>
          )}
          {data.phoneNumber && (
            <div className="flex items-center gap-1">
              <PhoneIcon className="size-4" />
              {data.phoneNumber}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-[13px] mt-2.5">
          <CalendarIcon className="size-3.5" />
          {formatDate(data.joinDate)} (datum kreiranja)
        </div>
      </div>
    </div>
  );
}

const ProfileHeaderSkeleton = () => {
  return (
    <div className="flex flex-col items-start gap-x-6 gap-y-4 md:flex-row md:items-start">
      <div>
        <Skeleton className="sm:size-28 size-28 rounded-full" />
      </div>
      <div className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-2 flex-row items-center">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-5 w-16 rounded-md" />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[15px]">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-5 w-40" />
        </div>
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  );
};

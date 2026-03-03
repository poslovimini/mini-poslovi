import { Separator } from "@/components/ui/separator";
import ProfileAvatarCard from "./components/ProfileAvatarCard";
import ProfileHeader from "./components/ProfileHeader";
import ProfileInfoCard from "./components/ProfileInfoCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import ProfileDangerZoneCard from "./components/ProfileDangerZoneCard";

export default function ProfilePage() {
  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-y-8 sm:p-0 px-4 py-5">
        <ProfileHeader />
        <Separator className="block sm:hidden" />
        <div className="max-w-screen-md flex flex-col gap-6">
          <ProfileAvatarCard />
          <ProfileInfoCard />
          <ProfileDangerZoneCard />
        </div>
      </div>
    </ScrollArea>
  );
}

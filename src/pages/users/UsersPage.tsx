import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { PlusIcon, SearchIcon } from "lucide-react";
import UsersList from "./components/UsersList";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CreateUserDialog } from "./components/CreateUserDialog";

export default function UsersPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <div className="relative h-full flex flex-col w-full">
      <div className="w-full flex flex-col max-w-screen-2xl sm:px-5 px-4 sm:py-8 py-5 mx-auto h-full relative ">
        <UsersPageHeader />
        <div className="flex flex-col flex-1 w-full gap-5 h-full overflow-hidden p-0.5">
          <div className="w-full flex flex-row flex-wrap sm:justify-start justify-end gap-x-4 gap-y-2">
            <InputGroup className="sm:min-w-md sm:max-w-md w-full">
              <InputGroupInput disabled placeholder="Search..." type="search" />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>
            <Button
              variant="secondary"
              onClick={() => setIsCreateDialogOpen(true)}
            >
              <PlusIcon /> Dodajte korisnika
            </Button>
          </div>

          <ScrollArea className="w-full sm:max-w-xl overflow-auto">
            <UsersList onCreateUser={() => setIsCreateDialogOpen(true)} />
          </ScrollArea>
        </div>

        <CreateUserDialog
          open={isCreateDialogOpen}
          onOpenChange={setIsCreateDialogOpen}
        />
      </div>
    </div>
  );
}

const UsersPageHeader = () => (
  <>
    <div className="space-y-1">
      <h2 className="sm:text-xl text-lg text-foreground font-semibold">
        Upravljajte korisnicima
      </h2>
      <p className="text-muted-foreground sm:text-sm text-[13px]">
        Upravljajte korisničkim dozvolama i kontrolišite njihov pristup sistemu
      </p>
    </div>
    <Separator className="my-6 w-full" />
  </>
);

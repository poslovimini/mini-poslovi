import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { UsersRoundIcon } from "lucide-react";
import { useGetUsers } from "../hooks/useGetUsers";
import UserListItem from "./UserListItem";

type UsersListProps = {
  onCreateUser: () => void;
};

export default function UsersList({ onCreateUser }: UsersListProps) {
  const users = useGetUsers();

  return (
    <div className="h-full w-full overlow-y-auto">
      <div className="flex flex-col gap-4">
        {users.isLoading ? (
          <UsersListLoader />
        ) : !users.data?.length ? (
          <EmptyUsersPlaceholder onCreateNewUser={onCreateUser} />
        ) : (
          users.data.map((item) => (
            <UserListItem key={item.userId} user={item} />
          ))
        )}
      </div>
    </div>
  );
}

const UsersListLoader = () => {
  const numOfItems = 10;
  const loadingItems = Array.from({ length: numOfItems }, (_, index) => index);

  return (
    <div className="flex flex-col gap-2">
      {loadingItems.map((item) => (
        <div
          key={item}
          className="flex flex-row justify-end gap-2 w-full border rounded-lg py-4 px-4 transition-colors"
        >
          <Skeleton className="h-12 w-14 rounded-full" />
          <div className="flex flex-row w-full">
            <div className="flex flex-col gap-2 w-full mt-1">
              <div className="flex flex-row gap-2">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-5 w-1/12" />
              </div>

              <Skeleton className="h-6 w-1/3" />
            </div>
            <div className="self-start w-1/3 flex flex-row gap-1">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const EmptyUsersPlaceholder = ({
  onCreateNewUser,
  isCreating,
}: {
  onCreateNewUser: () => void;
  isCreating?: boolean;
}) => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <UsersRoundIcon />
      </EmptyMedia>
      <EmptyTitle>Nema korisnika</EmptyTitle>
      <EmptyDescription>
        Trenutno ne postoji nijedan korisnik koji odgovara vašim kriterijumima
        pretrage.
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button disabled={isCreating} onClick={onCreateNewUser}>
        Kreirajte novog korisnika
      </Button>
    </EmptyContent>
  </Empty>
);

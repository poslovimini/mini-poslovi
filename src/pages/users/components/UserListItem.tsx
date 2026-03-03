"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn, formatDate } from "@/lib/utils";
import {
  MailIcon,
  PencilIcon,
  SaveIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  UserIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";
import { useUpdateUser, type UpdateUserRequest } from "../hooks/useUpdateUser";
import type { User } from "../types";
import { UserRoles, UserRolesMap } from "../utils";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

type UserListItemProps = {
  user: User;
};

export default function UserListItem({ user }: UserListItemProps) {
  const userRole = UserRolesMap.get(user.role);
  if (!userRole) return null;

  const [isEditing, setEditing] = useState(false);
  const [isEnabled, setEnabled] = useState(user.isEnabled);
  const [role, setRole] = useState<(typeof UserRoles)[number]>(userRole);

  const updateUser = useUpdateUser(user.userId);

  const handleSave = () => {
    const payload: UpdateUserRequest = {
      isEnabled,
      role: role.id,
    };

    updateUser.mutate(payload, {
      onSuccess: () => setEditing(false),
    });
  };

  const handleCancel = () => {
    setEditing(false);
    setEnabled(user.isEnabled);
    setRole(userRole);
  };

  return (
    <Card
      className={cn(
        "flex flex-col w-full gap-3 p-4 px-5 shadow-md transition-colors",
        !user.isEnabled && "opacity-80"
      )}
    >
      <div className="flex flex-row items-start justify-between gap-3 w-full">
        <div className="flex flex-row items-start gap-3">
          <Avatar className="size-14">
            <AvatarFallback>
              <UserIcon className="size-7 text-accent-foreground" />
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <p className="font-medium">{user.displayName}</p>

            {user.email && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MailIcon className="h-3.5 w-3.5" />
                <span>{user.email}</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-flex">
                        {user.emailConfirmed ? (
                          <ShieldCheckIcon className="h-4 w-4 text-green-600" />
                        ) : (
                          <ShieldAlertIcon className="h-4 w-4 text-muted-foreground" />
                        )}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        {user.emailConfirmed
                          ? "Nalog je verifikovan"
                          : "Nalog nije verifikovan"}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            )}

            <p className="text-xs text-muted-foreground mt-1">
              Datum kreiranja: {formatDate(user.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (isEditing ? handleSave() : setEditing(true))}
            disabled={updateUser.isPending}
            className="h-8 px-2.5"
          >
            {isEditing ? (
              updateUser.isPending ? (
                <Spinner />
              ) : (
                <SaveIcon className="h-4 w-4 text-primary" />
              )
            ) : (
              <PencilIcon className="h-4 w-4" />
            )}
          </Button>

          {isEditing && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={handleCancel}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!isEditing ? (
          <Badge
            variant={isEnabled ? "secondary" : "destructive"}
            className="h-6 px-2.5"
          >
            {isEnabled ? "Aktivan" : "Blokiran"}
          </Badge>
        ) : (
          <div className="flex items-center gap-2 border border-border rounded-md px-3 h-8!">
            <span className="text-xs font-medium">Status:</span>
            <Switch checked={isEnabled} onCheckedChange={setEnabled} />
            <span className="text-xs text-muted-foreground">
              {isEnabled ? "Aktivan" : "Blokiran"}
            </span>
          </div>
        )}
        {!isEditing ? (
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-muted-foreground">Rola:</span>
            <span className="font-medium">{userRole?.label}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium">Rola:</span>
            <Select
              value={role.value}
              onValueChange={(v) => {
                const role = UserRolesMap.get(parseInt(v));
                if (role != null) setRole(role);
              }}
            >
              <SelectTrigger className="h-8! w-[140px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {UserRoles.map((role) => (
                  <SelectItem key={role.id} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </Card>
  );
}

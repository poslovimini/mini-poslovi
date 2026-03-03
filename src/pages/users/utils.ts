import { arrayToMap } from "@/lib/utils";
import { UserRole } from "./types";

export const UserRoles = [
  { id: UserRole.Regular, label: "Korisnik", value: String(UserRole.Regular) },
  { id: UserRole.Admin, label: "Admin", value: String(UserRole.Admin) },
];

export const UserRolesMap = arrayToMap(UserRoles, (x) => [x.id, x]);

export enum UserRole {
  Regular = 1,
  Admin = 2,
}

export type User = {
  userId: string;
  displayName: string;
  role: UserRole;
  email?: string;
  emailConfirmed: boolean;
  isEnabled: boolean;
  createdAt: string;
};

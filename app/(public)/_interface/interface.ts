export type Role = "TENANT" | "LANDLORD" | "ADMIN";

export type UserStatus = "UNBAN" | "BAN";

export interface IUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;

  occupation?: string | null;
  age?: number | null;
  profileImage?: string | null;
  country?: string | null;
  state?: string | null;
  stripeCustomerId?: string | null;

  status?: UserStatus | null;

  createdAt: string;
  updatedAt: string;
}

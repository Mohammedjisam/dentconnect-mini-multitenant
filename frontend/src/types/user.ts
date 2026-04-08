import type { Role } from "./auth";

export interface TenantUser {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}

export interface CreateUserPayload {
  fullName: string;
  email: string;
  password: string;
  role: Role;
}
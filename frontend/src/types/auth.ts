export type Role = "admin" | "receptionist" | "doctor";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  tenantSlug: string;
  tenantName?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  tenantSlug: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
  tenant?: {
    name?: string;
    slug?: string;
  };
}
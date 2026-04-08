export interface SuperAdminUser {
  id: string;
  fullName: string;
  email: string;
}

export interface SuperAdminSession {
  token: string;
  user: SuperAdminUser;
}

export interface SuperAdminLoginPayload {
  email: string;
  password: string;
}

export interface SuperAdminLoginResponse {
  token: string;
  user: SuperAdminUser;
}

export interface CreateOrganizationPayload {
  name: string;
  slug: string;
  adminName: string;
  adminEmail: string;
  adminPassword: string;
}

export interface PlatformUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  createdAt?: string;
}

export interface PlatformOrganizationSummary {
  id: string;
  name: string;
  slug: string;
  dbName?: string;
  createdAt?: string;
  updatedAt?: string;
  userCount: number;
}

export interface OrganizationUsersResponse {
  organization: PlatformOrganizationSummary | null;
  users: PlatformUser[];
}
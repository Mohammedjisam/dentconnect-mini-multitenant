import axios from "axios";
import { extractPayload } from "../utils/api";
import { getSuperAdminToken } from "../storage/superAdminStorage";
import type {
  CreateOrganizationPayload,
  OrganizationUsersResponse,
  PlatformOrganizationSummary,
  PlatformUser,
  SuperAdminLoginPayload,
  SuperAdminLoginResponse,
  SuperAdminUser,
} from "../types/platform";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const platformClient = axios.create({
  baseURL: API_BASE_URL,
});

platformClient.interceptors.request.use((config) => {
  const token = getSuperAdminToken();

  config.headers = config.headers || {};

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

function normalizeSuperAdminUser(raw: any): SuperAdminUser {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    fullName: String(raw?.fullName ?? ""),
    email: String(raw?.email ?? ""),
  };
}

function normalizePlatformUser(raw: any): PlatformUser {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    fullName: String(raw?.fullName ?? raw?.name ?? ""),
    email: String(raw?.email ?? ""),
    role: String(raw?.role ?? ""),
    createdAt: raw?.createdAt ? String(raw.createdAt) : undefined,
  };
}

function normalizeOrganization(raw: any): PlatformOrganizationSummary {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    name: String(raw?.name ?? ""),
    slug: String(raw?.slug ?? ""),
    dbName: raw?.dbName ? String(raw.dbName) : undefined,
    createdAt: raw?.createdAt ? String(raw.createdAt) : undefined,
    updatedAt: raw?.updatedAt ? String(raw.updatedAt) : undefined,
    userCount: Number(
      raw?.userCount ??
        raw?.totalUsers ??
        (Array.isArray(raw?.users) ? raw.users.length : 0)
    ),
  };
}

export async function loginSuperAdminApi(
  payload: SuperAdminLoginPayload
): Promise<SuperAdminLoginResponse> {
  const response = await platformClient.post("/platform/super-admin/login", {
    email: payload.email,
    password: payload.password,
  });

  const raw = extractPayload<any>(response.data);

  return {
    token: String(raw?.token ?? ""),
    user: normalizeSuperAdminUser(raw?.user),
  };
}

export async function listOrganizationSummariesApi(): Promise<
  PlatformOrganizationSummary[]
> {
  const response = await platformClient.get("/platform/organizations/summary");
  const payload = extractPayload<any>(response.data);

  const items = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.organizations)
    ? payload.organizations
    : Array.isArray(payload?.items)
    ? payload.items
    : [];

  return items.map(normalizeOrganization);
}

export async function createOrganizationApi(
  payload: CreateOrganizationPayload
): Promise<PlatformOrganizationSummary> {
  const response = await platformClient.post("/platform/organizations", payload);
  const raw = extractPayload<any>(response.data);

  return normalizeOrganization(raw);
}

export async function getOrganizationUsersBySlugApi(
  slug: string
): Promise<OrganizationUsersResponse> {
  const response = await platformClient.get(
    `/platform/organizations/${slug}/users`
  );
  const payload = extractPayload<any>(response.data);

  const rawOrganization =
    payload?.organization ?? payload?.org ?? payload?.tenant ?? null;

  const rawUsers = Array.isArray(payload?.users)
    ? payload.users
    : Array.isArray(payload?.items)
    ? payload.items
    : Array.isArray(payload)
    ? payload
    : [];

  return {
    organization: rawOrganization ? normalizeOrganization(rawOrganization) : null,
    users: rawUsers.map(normalizePlatformUser),
  };
}
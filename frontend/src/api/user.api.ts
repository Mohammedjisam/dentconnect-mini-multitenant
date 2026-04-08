import { apiClient } from "./client";
import type { CreateUserPayload, TenantUser } from "../types/user";
import { extractPayload } from "../utils/api";

function normalizeUser(raw: any): TenantUser {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    fullName: String(raw?.fullName ?? ""),
    email: String(raw?.email ?? ""),
    role: raw?.role ?? "doctor",
  };
}

export async function listUsersApi(): Promise<TenantUser[]> {
  const response = await apiClient.get("/users");
  const payload = extractPayload<any>(response.data);

  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.items)
    ? payload.items
    : Array.isArray(payload?.users)
    ? payload.users
    : [];

  return list.map(normalizeUser);
}

export async function createUserApi(payload: CreateUserPayload): Promise<TenantUser> {
  const response = await apiClient.post("/users", payload);
  return normalizeUser(extractPayload<any>(response.data));
}
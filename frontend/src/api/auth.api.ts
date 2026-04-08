import axios from "axios";
import type { LoginPayload, LoginResponse } from "../types/auth";
import type { AuthUser } from "../types/auth";
import { extractPayload } from "../utils/api";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function normalizeUser(raw: any): AuthUser {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    fullName: String(raw?.fullName ?? ""),
    email: String(raw?.email ?? ""),
    role: raw?.role ?? "doctor",
  };
}

export async function loginApi(payload: LoginPayload): Promise<LoginResponse> {
  const response = await axios.post(
    `${API_BASE_URL}/auth/login`,
    {
      email: payload.email,
      password: payload.password,
    },
    {
      headers: {
        "x-tenant-slug": payload.tenantSlug,
      },
    }
  );

  const raw = extractPayload<any>(response.data);

  return {
    token: String(raw?.token ?? ""),
    user: normalizeUser(raw?.user),
    tenant: raw?.tenant
      ? {
          name: raw.tenant.name,
          slug: raw.tenant.slug,
        }
      : undefined,
  };
}
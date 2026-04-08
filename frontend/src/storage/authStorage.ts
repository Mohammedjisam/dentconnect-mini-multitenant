import type { AuthSession, AuthUser } from "../types/auth";

const TOKEN_KEY = "dentconnect_token";
const USER_KEY = "dentconnect_user";
const TENANT_SLUG_KEY = "dentconnect_tenant_slug";
const TENANT_NAME_KEY = "dentconnect_tenant_name";

export function saveAuthSession(session: AuthSession) {
  localStorage.setItem(TOKEN_KEY, session.token);
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
  localStorage.setItem(TENANT_SLUG_KEY, session.tenantSlug);

  if (session.tenantName) {
    localStorage.setItem(TENANT_NAME_KEY, session.tenantName);
  } else {
    localStorage.removeItem(TENANT_NAME_KEY);
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TENANT_SLUG_KEY);
  localStorage.removeItem(TENANT_NAME_KEY);
}

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function getTenantSlug(): string {
  return localStorage.getItem(TENANT_SLUG_KEY) || "";
}

export function setTenantSlug(slug: string) {
  localStorage.setItem(TENANT_SLUG_KEY, slug);
}

export function getTenantName(): string {
  return localStorage.getItem(TENANT_NAME_KEY) || "";
}

export function getCurrentUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getToken() && getCurrentUser() && getTenantSlug());
}
import type { SuperAdminSession, SuperAdminUser } from "../types/platform";

const SUPER_ADMIN_TOKEN_KEY = "dentconnect_super_admin_token";
const SUPER_ADMIN_USER_KEY = "dentconnect_super_admin_user";

export function saveSuperAdminSession(session: SuperAdminSession) {
  localStorage.setItem(SUPER_ADMIN_TOKEN_KEY, session.token);
  localStorage.setItem(SUPER_ADMIN_USER_KEY, JSON.stringify(session.user));
}

export function clearSuperAdminSession() {
  localStorage.removeItem(SUPER_ADMIN_TOKEN_KEY);
  localStorage.removeItem(SUPER_ADMIN_USER_KEY);
}

export function getSuperAdminToken(): string {
  return localStorage.getItem(SUPER_ADMIN_TOKEN_KEY) || "";
}

export function getSuperAdminUser(): SuperAdminUser | null {
  const raw = localStorage.getItem(SUPER_ADMIN_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as SuperAdminUser;
  } catch {
    return null;
  }
}

export function isSuperAdminAuthenticated(): boolean {
  return Boolean(getSuperAdminToken() && getSuperAdminUser());
}
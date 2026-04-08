import type { Role } from "../types/auth";

export function canManageUsers(role?: Role) {
  return role === "admin";
}

export function canCreatePatients(role?: Role) {
  return role === "admin" || role === "receptionist";
}

export function canViewPatients(role?: Role) {
  return role === "admin" || role === "receptionist" || role === "doctor";
}
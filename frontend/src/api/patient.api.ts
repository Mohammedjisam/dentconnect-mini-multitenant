import { apiClient } from "./client";
import type { CreatePatientPayload, Patient } from "../types/patient";
import { extractPayload } from "../utils/api";

function normalizePatient(raw: any): Patient {
  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    fullName: String(raw?.fullName ?? ""),
    age: Number(raw?.age ?? 0),
    gender: raw?.gender ?? "other",
    phone: String(raw?.phone ?? ""),
    address: String(raw?.address ?? ""),
  };
}

export async function listPatientsApi(): Promise<Patient[]> {
  const response = await apiClient.get("/patients");
  const payload = extractPayload<any>(response.data);

  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.items)
    ? payload.items
    : Array.isArray(payload?.patients)
    ? payload.patients
    : [];

  return list.map(normalizePatient);
}

export async function createPatientApi(payload: CreatePatientPayload): Promise<Patient> {
  const response = await apiClient.post("/patients", payload);
  return normalizePatient(extractPayload<any>(response.data));
}
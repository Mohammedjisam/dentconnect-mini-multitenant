import { z } from "zod";
import { TenantRequest } from "../../middleware/resolveTenant";
import { getTenantConnection } from "../../core/tenant/tenantConnectionManager";
import { getTenantModels } from "../../core/tenant/tenantModelFactory";

const createPatientSchema = z.object({
  fullName: z.string().min(2, "Patient name is required").trim(),
  age: z.number().min(0, "Valid age is required"),
  gender: z.enum(["male", "female", "other"]),
  phone: z.string().min(3, "Phone is required").trim(),
  address: z.string().optional().default(""),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;

function buildPatientCode(count: number) {
  return `PT-${String(count + 1).padStart(4, "0")}`;
}

export async function createPatient(
  req: TenantRequest,
  rawInput: CreatePatientInput
) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  if (!req.user) {
    throw new Error("User context missing");
  }

  const input = createPatientSchema.parse(rawInput);

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { Patient } = getTenantModels(tenantConnection);

  const count = await Patient.countDocuments();
  const patientId = buildPatientCode(count);

  const patient = await Patient.create({
    patientId,
    fullName: input.fullName,
    age: input.age,
    gender: input.gender,
    phone: input.phone,
    address: input.address,
    createdBy: req.user.id,
  });

  return {
    id: String(patient._id),
    patientId: patient.patientId,
    fullName: patient.fullName,
    age: patient.age,
    gender: patient.gender,
    phone: patient.phone,
    address: patient.address,
    createdBy: patient.createdBy,
    createdAt: patient.createdAt,
    updatedAt: patient.updatedAt,
  };
}

export async function listPatients(req: TenantRequest) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { Patient } = getTenantModels(tenantConnection);

  const patients = await Patient.find().sort({ createdAt: -1 }).lean();

  return patients.map((patient) => ({
    id: String(patient._id),
    patientId: patient.patientId,
    fullName: patient.fullName,
    age: patient.age,
    gender: patient.gender,
    phone: patient.phone,
    address: patient.address,
    createdBy: patient.createdBy,
    createdAt: patient.createdAt,
    updatedAt: patient.updatedAt,
  }));
}

export async function getPatientById(req: TenantRequest, patientId: string) {
  if (!req.tenant) {
    throw new Error("Tenant context missing");
  }

  const tenantConnection = await getTenantConnection(
    req.tenant.slug,
    req.tenant.dbUri
  );

  const { Patient } = getTenantModels(tenantConnection);

  const patient = await Patient.findById(patientId).lean();

  if (!patient) {
    throw new Error("Patient not found");
  }

  return {
    id: String(patient._id),
    patientId: patient.patientId,
    fullName: patient.fullName,
    age: patient.age,
    gender: patient.gender,
    phone: patient.phone,
    address: patient.address,
    createdBy: patient.createdBy,
    createdAt: patient.createdAt,
    updatedAt: patient.updatedAt,
  };
}
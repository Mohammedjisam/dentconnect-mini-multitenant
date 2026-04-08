import { Response } from "express";
import { TenantRequest } from "../../middleware/resolveTenant";
import {
  createPatient,
  getPatientById,
  listPatients,
} from "./patient.service";

export async function createPatientHandler(req: TenantRequest, res: Response) {
  try {
    const patient = await createPatient(req, req.body);

    return res.status(201).json({
      success: true,
      message: "Patient created successfully",
      data: patient,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to create patient",
    });
  }
}

export async function listPatientsHandler(req: TenantRequest, res: Response) {
  try {
    const patients = await listPatients(req);

    return res.status(200).json({
      success: true,
      message: "Patients fetched successfully",
      data: patients,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to fetch patients",
    });
  }
}

export async function getPatientByIdHandler(
  req: TenantRequest,
  res: Response
) {
  try {
    const idParam = req.params.id;

    if (!idParam || Array.isArray(idParam)) {
      return res.status(400).json({
        success: false,
        message: "Valid patient id is required",
      });
    }

    const patient = await getPatientById(req, idParam);

    return res.status(200).json({
      success: true,
      message: "Patient fetched successfully",
      data: patient,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error?.message || "Failed to fetch patient",
    });
  }
}
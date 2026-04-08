import { Request, Response } from "express";
import { createSuperAdmin, loginSuperAdmin } from "./superAdmin.service";

export async function createSuperAdminHandler(req: Request, res: Response) {
  try {
    const superAdmin = await createSuperAdmin(req.body);

    return res.status(201).json({
      success: true,
      message: "Super admin created successfully",
      data: superAdmin,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to create super admin",
    });
  }
}

export async function loginSuperAdminHandler(req: Request, res: Response) {
  try {
    const result = await loginSuperAdmin(req.body);

    return res.status(200).json({
      success: true,
      message: "Super admin login successful",
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to login super admin",
    });
  }
}
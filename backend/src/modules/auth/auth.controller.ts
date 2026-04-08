import { Response } from "express";
import { TenantRequest } from "../../middleware/resolveTenant";
import { loginTenantUser } from "./auth.service";

export async function loginHandler(req: TenantRequest, res: Response) {
  try {
    const result = await loginTenantUser(req, req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Login failed",
    });
  }
}
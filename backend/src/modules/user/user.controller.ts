import { Response } from "express";
import { TenantRequest } from "../../middleware/resolveTenant";
import { createTenantUser, listTenantUsers } from "./user.service";

export async function createUserHandler(req: TenantRequest, res: Response) {
  try {
    const user = await createTenantUser(req, req.body);

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to create user",
    });
  }
}

export async function listUsersHandler(req: TenantRequest, res: Response) {
  try {
    const users = await listTenantUsers(req);

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to fetch users",
    });
  }
}
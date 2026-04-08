import { Request, Response, NextFunction } from "express";
import { Organization } from "../modules/platform/organization.model";

export interface TenantInfo {
  id: string;
  name: string;
  slug: string;
  dbName: string;
  dbUri: string;
  status: "active" | "inactive";
}

export interface TenantRequest extends Request {
  tenant?: TenantInfo;
  user?: {
    id: string;
    email: string;
    fullName: string;
    role: "admin" | "receptionist" | "doctor";
    tenantSlug: string;
  };
}

export async function resolveTenant(
  req: TenantRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const tenantSlug = req.header("x-tenant-slug")?.trim().toLowerCase();

    if (!tenantSlug) {
      return res.status(400).json({
        success: false,
        message: "x-tenant-slug header is required",
      });
    }

    const organization = await Organization.findOne({
      slug: tenantSlug,
      status: "active",
    }).lean();

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Tenant not found or inactive",
      });
    }

    req.tenant = {
      id: String(organization._id),
      name: organization.name,
      slug: organization.slug,
      dbName: organization.dbName,
      dbUri: organization.dbUri,
      status: organization.status,
    };

    next();
  } catch (error) {
    next(error);
  }
}
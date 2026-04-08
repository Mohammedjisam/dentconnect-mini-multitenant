import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { TenantRequest } from "./resolveTenant";

interface JwtPayload {
  id: string;
  email: string;
  fullName: string;
  role: "admin" | "receptionist" | "doctor";
  tenantSlug: string;
  iat: number;
  exp: number;
}

export function requireAuth(
  req: TenantRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.header("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token is required",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    if (!req.tenant) {
      return res.status(400).json({
        success: false,
        message: "Tenant context missing",
      });
    }

    if (decoded.tenantSlug !== req.tenant.slug) {
      return res.status(401).json({
        success: false,
        message: "Token tenant does not match request tenant",
      });
    }

    req.user = {
      id: decoded.id,
      email: decoded.email,
      fullName: decoded.fullName,
      role: decoded.role,
      tenantSlug: decoded.tenantSlug,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface SuperAdminRequest extends Request {
  superAdmin?: {
    id: string;
    email: string;
    fullName: string;
    type: "super_admin";
  };
}

interface SuperAdminJwtPayload {
  id: string;
  email: string;
  fullName: string;
  type: "super_admin";
  iat: number;
  exp: number;
}

export function requireSuperAdmin(
  req: SuperAdminRequest,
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

    const decoded = jwt.verify(token, env.JWT_SECRET) as SuperAdminJwtPayload;

    if (decoded.type !== "super_admin") {
      return res.status(403).json({
        success: false,
        message: "Super admin access required",
      });
    }

    req.superAdmin = {
      id: decoded.id,
      email: decoded.email,
      fullName: decoded.fullName,
      type: "super_admin",
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}
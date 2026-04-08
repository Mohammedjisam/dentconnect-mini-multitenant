import { Request, Response } from "express";
import {
  createOrganization,
  getOrganizationUsersBySlug,
  listOrganizations,
  listOrganizationsWithAllUsers,
  listOrganizationsWithSummary,
} from "./organization.service";

export async function createOrganizationHandler(req: Request, res: Response) {
  try {
    const organization = await createOrganization(req.body);

    return res.status(201).json({
      success: true,
      message: "Organization and tenant admin created successfully",
      data: organization,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error?.message || "Failed to create organization",
    });
  }
}

export async function listOrganizationsHandler(_req: Request, res: Response) {
  try {
    const organizations = await listOrganizations();

    return res.status(200).json({
      success: true,
      message: "Organizations fetched successfully",
      data: organizations,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "Failed to fetch organizations",
    });
  }
}

export async function listOrganizationsSummaryHandler(
  _req: Request,
  res: Response
) {
  try {
    const organizations = await listOrganizationsWithSummary();

    return res.status(200).json({
      success: true,
      message: "Organization summaries fetched successfully",
      data: organizations,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "Failed to fetch organization summaries",
    });
  }
}

export async function getOrganizationUsersHandler(req: Request, res: Response) {
  try {
    const slug = req.params.slug;

    if (!slug || Array.isArray(slug)) {
      return res.status(400).json({
        success: false,
        message: "Valid organization slug is required",
      });
    }

    const result = await getOrganizationUsersBySlug(slug);

    return res.status(200).json({
      success: true,
      message: "Organization users fetched successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error?.message || "Failed to fetch organization users",
    });
  }
}

export async function listOrganizationsWithAllUsersHandler(
  _req: Request,
  res: Response
) {
  try {
    const organizations = await listOrganizationsWithAllUsers();

    return res.status(200).json({
      success: true,
      message: "Organizations with users fetched successfully",
      data: organizations,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "Failed to fetch organizations with users",
    });
  }
}
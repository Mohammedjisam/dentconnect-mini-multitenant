import { Router } from "express";
import {
  createOrganizationHandler,
  getOrganizationUsersHandler,
  listOrganizationsHandler,
  listOrganizationsSummaryHandler,
  listOrganizationsWithAllUsersHandler,
} from "./organization.controller";
import { requireSuperAdmin } from "../../middleware/requireSuperAdmin";

const router = Router();

router.post("/", requireSuperAdmin, createOrganizationHandler);
router.get("/", requireSuperAdmin, listOrganizationsHandler);
router.get("/summary", requireSuperAdmin, listOrganizationsSummaryHandler);
router.get("/all-users", requireSuperAdmin, listOrganizationsWithAllUsersHandler);
router.get("/:slug/users", requireSuperAdmin, getOrganizationUsersHandler);

export default router;
import { Router } from "express";
import {
  createPatientHandler,
  getPatientByIdHandler,
  listPatientsHandler,
} from "./patient.controller";
import { resolveTenant } from "../../middleware/resolveTenant";
import { requireAuth } from "../../middleware/requireAuth";
import { permit } from "../../middleware/permit";

const router = Router();

router.use(resolveTenant);
router.use(requireAuth);

router.post("/", permit("admin", "receptionist"), createPatientHandler);
router.get("/", permit("admin", "receptionist", "doctor"), listPatientsHandler);
router.get(
  "/:id",
  permit("admin", "receptionist", "doctor"),
  getPatientByIdHandler
);

export default router;
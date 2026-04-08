import { Router } from "express";
import {
  createSuperAdminHandler,
  loginSuperAdminHandler,
} from "./superAdmin.controller";

const router = Router();

router.post("/seed", createSuperAdminHandler);
router.post("/login", loginSuperAdminHandler);

export default router;
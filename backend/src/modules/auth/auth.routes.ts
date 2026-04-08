import { Router } from "express";
import { loginHandler } from "./auth.controller";
import { resolveTenant } from "../../middleware/resolveTenant";

const router = Router();

router.post("/login", resolveTenant, loginHandler);

export default router;
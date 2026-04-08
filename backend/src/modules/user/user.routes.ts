import { Router } from "express";
import { createUserHandler, listUsersHandler } from "./user.controller";
import { resolveTenant } from "../../middleware/resolveTenant";
import { requireAuth } from "../../middleware/requireAuth";
import { permit } from "../../middleware/permit";

const router = Router();

router.use(resolveTenant);
router.use(requireAuth);

router.post("/", permit("admin"), createUserHandler);
router.get("/", permit("admin"), listUsersHandler);

export default router;
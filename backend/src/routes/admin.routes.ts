import { Router } from "express";
import adminController from "../controllers/admin.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireAdmin } from "../middlewares/role.middleware.js";

const router = Router();

router.post(
  "/users",
  authenticate,
  requireAdmin,
  adminController.createEmployee
);

export default router;

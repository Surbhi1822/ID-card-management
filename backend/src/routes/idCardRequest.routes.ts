import { Router } from "express";
import idCardRequestController from "../controllers/idCardRequest.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { requireAdmin } from "../middlewares/role.middleware.js";

const router = Router();

// Employee routes
router.post(
  "/",
  authenticate,
  idCardRequestController.createRequest
);

router.get(
  "/my",
  authenticate,
  idCardRequestController.getMyRequests
);

router.post(
  "/:id/print",
  authenticate,
  idCardRequestController.printIdCard
);


// Admin routes
router.get(
  "/admin",
  authenticate,
  requireAdmin,
  idCardRequestController.getAllRequests
);

router.patch(
  "/admin/:id/status",
  authenticate,
  requireAdmin,
  idCardRequestController.updateStatus
);

export default router;

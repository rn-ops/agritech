import { Router } from "express";
import * as adminController from "../../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.use(requireAuth, requireRole("admin"));
router.get("/users", asyncHandler(adminController.listUsers));
router.patch("/users/:id/role", asyncHandler(adminController.updateUserRole));
router.get("/orders", asyncHandler(adminController.listOrders));
router.patch("/orders/:id/status", asyncHandler(adminController.updateOrderStatus));
router.get("/reports", asyncHandler(adminController.reports));

export default router;

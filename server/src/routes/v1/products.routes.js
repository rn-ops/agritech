import { Router } from "express";
import * as productController from "../../controllers/product.controller.js";
import { requireAuth, requireRole } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.get("/", asyncHandler(productController.listProducts));
router.post("/", requireAuth, requireRole("admin"), asyncHandler(productController.createProduct));
router.patch(
  "/:id",
  requireAuth,
  requireRole("admin"),
  asyncHandler(productController.updateProduct),
);
router.delete(
  "/:id",
  requireAuth,
  requireRole("admin"),
  asyncHandler(productController.deactivateProduct),
);

export default router;

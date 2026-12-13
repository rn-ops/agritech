import { Router } from "express";
import * as orderController from "../../controllers/order.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(orderController.listOrders));
router.post("/", asyncHandler(orderController.createOrder));
router.get("/:id", asyncHandler(orderController.getOrder));

export default router;

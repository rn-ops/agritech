import { Router } from "express";
import * as farmController from "../../controllers/farm.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.use(requireAuth);
router.patch("/:id", asyncHandler(farmController.updateCrop));
router.delete("/:id", asyncHandler(farmController.deleteCrop));

export default router;

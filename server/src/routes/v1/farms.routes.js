import { Router } from "express";
import * as farmController from "../../controllers/farm.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(farmController.listFarms));
router.post("/", asyncHandler(farmController.createFarm));
router.patch("/:id", asyncHandler(farmController.updateFarm));
router.delete("/:id", asyncHandler(farmController.deleteFarm));
router.get("/:farmId/crops", asyncHandler(farmController.listCrops));
router.post("/:farmId/crops", asyncHandler(farmController.createCrop));

export default router;

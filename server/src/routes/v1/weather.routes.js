import { Router } from "express";
import { currentWeather } from "../../controllers/weather.controller.js";
import { asyncHandler } from "../../utils/async-handler.js";

const router = Router();

router.get("/current", asyncHandler(currentWeather));

export default router;

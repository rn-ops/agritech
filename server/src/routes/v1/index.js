import { Router } from "express";
import adminRoutes from "./admin.routes.js";
import authRoutes from "./auth.routes.js";
import cropsRoutes from "./crops.routes.js";
import farmsRoutes from "./farms.routes.js";
import healthRoutes from "./health.routes.js";
import ordersRoutes from "./orders.routes.js";
import productsRoutes from "./products.routes.js";
import weatherRoutes from "./weather.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/farms", farmsRoutes);
router.use("/crops", cropsRoutes);
router.use("/products", productsRoutes);
router.use("/orders", ordersRoutes);
router.use("/weather", weatherRoutes);
router.use("/admin", adminRoutes);

export default router;

import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";
import apiRoutes from "./routes/v1/index.js";

const app = express();
const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.use("/api/v1", apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;

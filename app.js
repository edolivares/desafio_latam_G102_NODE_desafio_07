import express from "express";
import cors from "cors";
import equiposRoutes from "./routes/equipos.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { loggerMiddleware } from "./middlewares/logger.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use("/equipos", equiposRoutes);
app.use("/login", authRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Esta ruta no existe" });
});

export default app;

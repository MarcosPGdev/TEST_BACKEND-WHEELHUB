import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source";
import userRoutes from "./modules/user/user.routes";
import swaggerUi from "swagger-ui-express";
import fs from "node:fs";
import path from "node:path";

dotenv.config();

const app = express();
const port = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Swagger UI
const swaggerFile = path.join(__dirname, "../swagger.yaml");
const swaggerDoc = fs.readFileSync(swaggerFile, "utf8");
app.use("/docs", swaggerUi.serve, swaggerUi.setup(undefined, {
	swaggerOptions: {
		url: "/swagger.yaml"
	}
}));

// Servimos el YAML para swagger-ui-express (desde dist al build)
app.get("/swagger.yaml", (_req, res) => {
  res.type("text/yaml").send(swaggerDoc);
});

// Rutas
app.use(userRoutes);

// Health opcional
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// Arranque tras inicializar la DB
AppDataSource.initialize()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 API ready on http://localhost:${port}`);
      console.log(`📘 Swagger on http://localhost:${port}/docs`);
    });
  })
  .catch((err) => {
    console.error("❌ DB init error:", err);
    process.exit(1);
  });

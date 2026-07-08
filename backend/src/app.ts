import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import uploadRoutes from "./routes/upload.routes";
import importRoutes from "./routes/import.routes";

const app = express();

app.use(helmet());
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use("/api/upload", uploadRoutes);
app.use("/api/import", importRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "GrowEasy AI Importer API is running 🚀",
  });
});

export default app;
import express from "express";
import cors from "cors";
import MenuRoutes from "./routes/MenuRoutes.js";

const app = express();

app.use(
  cors({
    origin: "http://192.168.1.8:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/getMenu", MenuRoutes);

export default app;

import express from "express";
import MenuRoutes from "./routes/MenuRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/getMenu", MenuRoutes);

export default app;

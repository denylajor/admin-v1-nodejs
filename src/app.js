import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/Auth/AuthRoutes.js";
import MenuRoutes from "./routes/Menu/MenuRoutes.js";
import UserRoutes from "./routes/User/UserRoute.js";

const app = express();

app.use(
  cors({
    origin:[
      "http://192.168.1.7:5173",
      "http://192.168.1.7:5174"
    ],
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/Auth", AuthRoutes);
app.use("/api/MasterMenu", MenuRoutes);
app.use("/api/MasterUser", UserRoutes);

export default app;

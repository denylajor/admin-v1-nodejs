import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/Auth/AuthRoutes.js";
import GroupUkerRoutes from "./routes/GroupUker/GroupUkerRoutes.js";
import MenuRoutes from "./routes/Menu/MenuRoutes.js";
import UserRoutes from "./routes/User/UserRoute.js";
import PermissionRoutes from "./routes/Permission/PermissionRoutes.js";
import UnitKerjaRoutes from "./routes/UnitKerja/UnitKerjaRoutes.js";

const app = express();

app.use(
  cors({
    origin: [
      // "http://192.168.1.8:5173",
      "http://192.168.100.216:5174",
    ],
    credentials: true,
  }),
);

app.use(express.json());

//Auth
app.use("/api/Auth", AuthRoutes);
//GroupUker
app.use("/api/GroupUker", GroupUkerRoutes);
//MasterMenu
app.use("/api/MasterMenu", MenuRoutes);
//MasterUser
app.use("/api/MasterUser", UserRoutes);
//Permission
app.use("/api/Permission", PermissionRoutes);
//UnitKerja
app.use("/api/UnitKerja", UnitKerjaRoutes);

export default app;

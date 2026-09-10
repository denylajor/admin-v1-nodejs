import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/Auth/AuthRoutes.js";
import GroupUkerRoutes from "./routes/GroupUker/GroupUkerRoutes.js";
import MenuRoutes from "./routes/Menu/MenuRoutes.js";
import UserRoutes from "./routes/User/UserRoute.js";
import PermissionRoutes from "./routes/Permission/PermissionRoutes.js";
import UnitKerjaRoutes from "./routes/UnitKerja/UnitKerjaRoutes.js";
import DivisiRoutes from "./routes/Divisi/DivisiRoutes.js";
import BagianRoutes from "./routes/Bagian/BagianRoutes.js";
import JabatanRoutes from "./routes/Jabatan/JabatanRoutes.js";

const app = express();

app.use(
  cors({
    origin: [
      // "http://192.168.20.69:5173",
      "http://127.0.0.1:5174",
    ],
    credentials: true,
  }),
);

app.use(express.json());

//Auth
app.use("/api/Auth", AuthRoutes);
//MasterMenu
app.use("/api/MasterMenu", MenuRoutes);
//GroupUker
app.use("/api/GroupUker", GroupUkerRoutes);
//UnitKerja
app.use("/api/UnitKerja", UnitKerjaRoutes);
//Divisi
app.use("/api/Divisi", DivisiRoutes);
//Bagian
app.use("/api/Bagian", BagianRoutes);
//Jabatan
app.use("/api/Jabatan", JabatanRoutes);
//MasterUser
app.use("/api/MasterUser", UserRoutes);
//Permission
app.use("/api/Permission", PermissionRoutes);

export default app;

import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import JabatanController from "../../controllers/Jabatan/JabatanController.js";

const router = express.Router();
router.get("/", AuthMiddleware, JabatanController.getAllJabatan);
router.get(
  "/getJabatanById/:id",
  AuthMiddleware,
  JabatanController.getJabatanById,
);
router.post("/addJabatan", AuthMiddleware, JabatanController.addJabatan);
router.patch(
  "/updateJabatan/:id",
  AuthMiddleware,
  JabatanController.updateJabatan,
);
router.delete(
  "/deleteJabatan/:id",
  AuthMiddleware,
  JabatanController.deleteJabatan,
);

export default router;

import express from "express";
import UnitKerjaController from "../../controllers/UnitKerja/UnitKerjaController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get("/", AuthMiddleware, UnitKerjaController.getUnitKerja);
router.get(
  "/UnitKerjaById/:id",
  AuthMiddleware,
  UnitKerjaController.UnitKerjaById,
);
router.post("/AddUnitKerja", AuthMiddleware, UnitKerjaController.AddUnitKerja);
router.patch(
  "/EditUnitKerja/:id",
  AuthMiddleware,
  UnitKerjaController.EditUnitKerja,
);
router.delete(
  "/DeleteUnitKerja/:id",
  AuthMiddleware,
  UnitKerjaController.DeleteUnitKerja,
);

export default router;

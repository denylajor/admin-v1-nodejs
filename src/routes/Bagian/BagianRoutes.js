import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import BagianController from "../../controllers/Bagian/BagianController.js";

const router = express.Router();
router.get("/", AuthMiddleware, BagianController.getAllBagian);
router.get(
  "/getBagianById/:id",
  AuthMiddleware,
  BagianController.getBagianById,
);
router.post("/addBagian", AuthMiddleware, BagianController.addBagian);
router.patch(
  "/updateBagian/:id",
  AuthMiddleware,
  BagianController.updateBagian,
);
router.delete(
  "/deleteBagian/:id",
  AuthMiddleware,
  BagianController.deleteBagian,
);

export default router;

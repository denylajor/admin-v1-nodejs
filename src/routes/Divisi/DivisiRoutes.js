import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import DivisiController from "../../controllers/Divisi/DivisiController.js";

const router = express.Router();
router.get("/", AuthMiddleware, DivisiController.getAllDivisi);
router.get(
  "/getDivisiById/:id",
  AuthMiddleware,
  DivisiController.getDivisiById,
);

export default router;

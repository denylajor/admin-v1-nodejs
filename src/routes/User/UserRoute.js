import express from "express";
import UserController from "../../controllers/User/UserController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get("/", AuthMiddleware, UserController.getAllUser);
router.post("/addMasterUser", AuthMiddleware, UserController.addMasterUser);
router.patch(
  "/updateMasterUser/:id",
  AuthMiddleware,
  UserController.updateMasterUser,
);
router.get(
  "/getMasterUserById/:id",
  AuthMiddleware,
  UserController.getMasterUserById,
);
router.get(
  "/cekUsername/:username",
  AuthMiddleware,
  UserController.cekUsername,
);
router.patch("/isActive/:id", AuthMiddleware, UserController.isActive);
router.delete("/deleteUser/:id", AuthMiddleware, UserController.deleteUser);

export default router;

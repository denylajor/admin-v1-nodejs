import express from "express";
import UserController from "../../controllers/User/UserController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get("/", AuthMiddleware, UserController.getAllUser);
// router.post("/addMenu", UserController.addMenu);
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
router.patch("/isActive/:id", AuthMiddleware, UserController.isActive);
// router.delete("/deleteMenu/:id", UserController.deleteMenu);

export default router;

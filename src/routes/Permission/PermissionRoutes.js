import express from "express";
import PermissionController from "../../controllers/Permission/PermissionController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get(
  "/getAllMenuByUser/:id",
  AuthMiddleware,
  PermissionController.getAllMenuByUser,
);
router.get(
  "/:id",
  AuthMiddleware,
  PermissionController.getPermissionParentMenu,
);
router.get(
  "/PermissionUserSetting/getAllPermissionMenu/:idJabatan",
  AuthMiddleware,
  PermissionController.PermissionUserSetting,
);
router.patch(
  "/PermissionUserSetting/updatePermissionUser/:idJabatan",
  AuthMiddleware,
  PermissionController.updatePermissionUser,
);
export default router;

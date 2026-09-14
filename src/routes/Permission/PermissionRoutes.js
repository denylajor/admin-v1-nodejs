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
  "/PermissionUserSetting/getAllPermissionMenu",
  AuthMiddleware,
  PermissionController.PermissionUserSetting,
);
export default router;

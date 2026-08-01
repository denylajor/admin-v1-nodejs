import express from "express";
import PermissionController from "../../controllers/Permission/PermissionController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get(
  "/:id",
  AuthMiddleware,
  PermissionController.getPermissionParentMenu,
);

export default router;

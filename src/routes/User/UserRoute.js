import express from "express";
import UserController from "../../controllers/User/UserController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get("/", AuthMiddleware, UserController.getAllUser);
router.patch("/isActive/:id", AuthMiddleware, UserController.isActive);
// router.post("/addMenu", UserController.addMenu);
// router.get("/getMenuById/:id", UserController.getMenuById);
// router.delete("/deleteMenu/:id", UserController.deleteMenu);

export default router;

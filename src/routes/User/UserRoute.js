import express from "express";
import UserController from "../../controllers/User/UserController.js";

const router = express.Router();
router.get("/", UserController.getAllUser);
// router.post("/addMenu", UserController.addMenu);
// router.get("/getMenuById/:id", UserController.getMenuById);
// router.delete("/deleteMenu/:id", UserController.deleteMenu);

export default router;

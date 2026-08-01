import express from "express";
import MenuController from "../../controllers/Menu/MenuController.js";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
router.get("/", AuthMiddleware, MenuController.getAllMenu);
router.get("/getParentMenu", AuthMiddleware, MenuController.getParentMenu);
router.post("/addMenu", AuthMiddleware, MenuController.addMenu);
router.get("/getMenuById/:id", AuthMiddleware, MenuController.getMenuById);
router.patch("/updateMenu/:id", AuthMiddleware, MenuController.updateMenu);
router.delete("/deleteMenu/:id", AuthMiddleware, MenuController.deleteMenu);

export default router;

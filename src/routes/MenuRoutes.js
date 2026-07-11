import express from "express";
import MenuController from "../controllers/MenuController.js";

const router = express.Router();
router.get("/", MenuController.getAllMenus);
router.get("/getParentMenu", MenuController.getParentMenus);

export default router;

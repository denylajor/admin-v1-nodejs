import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import GroupUkerController from "../../controllers/GroupUker/GroupUkerController.js";

const router = express.Router();
router.get("/", AuthMiddleware, GroupUkerController.getAllGroupUker);
router.post("/addGroupUker", AuthMiddleware, GroupUkerController.addGroupUker);
// router.get("/getMenuById/:id", AuthMiddleware, GroupUkerController.getMenuById);
// router.patch("/updateMenu/:id", AuthMiddleware, GroupUkerController.updateMenu);
// router.delete("/deleteMenu/:id", AuthMiddleware, GroupUkerController.deleteMenu);

export default router;

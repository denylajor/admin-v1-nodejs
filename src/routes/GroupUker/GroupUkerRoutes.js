import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import GroupUkerController from "../../controllers/GroupUker/GroupUkerController.js";

const router = express.Router();
router.get("/", AuthMiddleware, GroupUkerController.getAllGroupUker);
router.post("/addGroupUker", AuthMiddleware, GroupUkerController.addGroupUker);
router.get(
  "/getGroupUkerbyId/:id",
  AuthMiddleware,
  GroupUkerController.getGroupUkerbyId,
);
router.patch(
  "/updatedGroupUker/:id",
  AuthMiddleware,
  GroupUkerController.updatedGroupUker,
);
router.delete(
  "/deleteGroupUker/:id",
  AuthMiddleware,
  GroupUkerController.deleteGroupUker,
);

export default router;

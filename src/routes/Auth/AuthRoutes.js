import express from "express";
import AuthController from "../../controllers/Auth/AuthController.js";

const router = express.Router();

router.post("/Login", AuthController.login);

export default router;

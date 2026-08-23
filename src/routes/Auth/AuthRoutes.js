import express from "express";
import AuthController from "../../controllers/Auth/AuthController.js";
import { authSchema } from "../../validations/Auth/AuthValidation.js";
import { validate } from "../../middlewares/ValidateMiddleware.js";

const router = express.Router();

router.post("/Login", validate(authSchema), AuthController.login);

export default router;

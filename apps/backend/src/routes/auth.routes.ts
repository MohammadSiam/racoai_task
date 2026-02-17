import { Router } from "express";
import { registerSchema, loginSchema } from "@repo/shared";
import { validate } from "../middleware/validate";
import { auth } from "../middleware/auth";
import * as authController from "../controllers/auth.controller";

const router = Router();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post("/logout", auth, authController.logout);
router.get("/me", auth, authController.me);

export default router;

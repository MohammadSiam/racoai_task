import { Router } from "express";
import { updateUserRoleSchema, UserRole } from "@repo/shared";
import { auth } from "../middleware/auth";
import { roleGuard } from "../middleware/role";
import { validate } from "../middleware/validate";
import * as userController from "../controllers/user.controller";

const router = Router();

router.use(auth, roleGuard(UserRole.ADMIN));

router.get("/", userController.getUsers);
router.get("/:id", userController.getUserById);
router.patch("/:id/role", validate(updateUserRoleSchema), userController.updateUserRole);

export default router;

import { Router } from "express";
import {
  createProjectSchema,
  updateProjectSchema,
  updateProjectStatusSchema,
  assignProjectSchema,
  UserRole,
} from "@repo/shared";
import { auth } from "../middleware/auth";
import { roleGuard } from "../middleware/role";
import { validate } from "../middleware/validate";
import * as projectController from "../controllers/project.controller";

const router = Router();

router.get("/", auth, projectController.getProjects);
router.get("/:id", auth, projectController.getProjectById);
router.post(
  "/",
  auth,
  roleGuard(UserRole.BUYER),
  validate(createProjectSchema),
  projectController.createProject,
);
router.put(
  "/:id",
  auth,
  roleGuard(UserRole.BUYER),
  validate(updateProjectSchema),
  projectController.updateProject,
);
router.patch(
  "/:id/assign",
  auth,
  roleGuard(UserRole.BUYER),
  validate(assignProjectSchema),
  projectController.assignProject,
);
router.patch(
  "/:id/status",
  auth,
  validate(updateProjectStatusSchema),
  projectController.updateProjectStatus,
);

export default router;

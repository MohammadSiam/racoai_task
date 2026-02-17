import { Router } from "express";
import {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
} from "@repo/shared";
import { auth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import * as taskController from "../controllers/task.controller";

const router = Router();

// Tasks nested under /projects/:id/tasks
router.get("/:id/tasks", auth, taskController.getTasks);
router.post(
  "/:id/tasks",
  auth,
  validate(createTaskSchema),
  taskController.createTask,
);
router.get("/:id/tasks/:taskId", auth, taskController.getTaskById);
router.put(
  "/:id/tasks/:taskId",
  auth,
  validate(updateTaskSchema),
  taskController.updateTask,
);
router.patch(
  "/:id/tasks/:taskId/status",
  auth,
  validate(updateTaskStatusSchema),
  taskController.updateTaskStatus,
);

export default router;

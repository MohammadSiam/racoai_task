import { Router } from "express";
import { createRequestSchema, UserRole } from "@repo/shared";
import { auth } from "../middleware/auth";
import { roleGuard } from "../middleware/role";
import { validate } from "../middleware/validate";
import * as requestController from "../controllers/request.controller";

const router = Router();

// All request routes are nested under /projects/:id/requests
router.get(
  "/:id/requests",
  auth,
  requestController.getRequests,
);
router.post(
  "/:id/requests",
  auth,
  roleGuard(UserRole.PROBLEM_SOLVER),
  validate(createRequestSchema),
  requestController.createRequest,
);
router.patch(
  "/:id/requests/:requestId/accept",
  auth,
  roleGuard(UserRole.BUYER),
  requestController.acceptRequest,
);
router.patch(
  "/:id/requests/:requestId/reject",
  auth,
  roleGuard(UserRole.BUYER),
  requestController.rejectRequest,
);
router.delete(
  "/:id/requests/:requestId",
  auth,
  roleGuard(UserRole.PROBLEM_SOLVER),
  requestController.withdrawRequest,
);

export default router;

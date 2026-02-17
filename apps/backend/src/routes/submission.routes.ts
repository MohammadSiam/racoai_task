import { Router } from "express";
import { reviewSubmissionSchema, UserRole } from "@repo/shared";
import { auth } from "../middleware/auth";
import { roleGuard } from "../middleware/role";
import { validate } from "../middleware/validate";
import { upload } from "../middleware/upload";
import * as submissionController from "../controllers/submission.controller";

const router = Router();

// Submissions nested under /tasks/:id/submissions
router.get("/:id/submissions", auth, submissionController.getSubmissions);
router.post(
  "/:id/submissions",
  auth,
  roleGuard(UserRole.PROBLEM_SOLVER),
  upload.single("file"),
  submissionController.createSubmission,
);
router.get(
  "/:id/submissions/:submissionId/download",
  auth,
  submissionController.downloadSubmission,
);
router.patch(
  "/:id/submissions/:submissionId/review",
  auth,
  roleGuard(UserRole.BUYER),
  validate(reviewSubmissionSchema),
  submissionController.reviewSubmission,
);

export default router;

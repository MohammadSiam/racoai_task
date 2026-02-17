import { Router } from "express";
import { profileSchema } from "@repo/shared";
import { auth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import * as profileController from "../controllers/profile.controller";

const router = Router();

router.get("/", auth, profileController.getMyProfile);
router.post("/", auth, validate(profileSchema), profileController.createOrUpdateProfile);
router.put("/", auth, validate(profileSchema), profileController.createOrUpdateProfile);
router.get("/:userId", auth, profileController.getProfileByUserId);

export default router;

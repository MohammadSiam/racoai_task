import { Request, Response } from "express";
import * as profileService from "../services/profile.service";
import { sendSuccess } from "../utils/api-response";
import { param } from "../utils/params";

export async function getMyProfile(req: Request, res: Response) {
  const profile = await profileService.getProfile(req.user!.id);
  sendSuccess(res, profile);
}

export async function getProfileByUserId(req: Request, res: Response) {
  const profile = await profileService.getProfile(param(req.params.userId));
  sendSuccess(res, profile);
}

export async function createOrUpdateProfile(req: Request, res: Response) {
  const profile = await profileService.createOrUpdateProfile(req.user!.id, req.body);
  sendSuccess(res, profile, "Profile saved");
}

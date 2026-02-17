import { AppDataSource } from "../config/database";
import { Profile } from "../entities/Profile";
import { ApiError } from "../utils/api-error";
import type { ProfileInput } from "@repo/shared";

const profileRepo = () => AppDataSource.getRepository(Profile);

export async function getProfile(userId: string) {
  const profile = await profileRepo().findOne({
    where: { userId },
    relations: ["user"],
  });
  if (!profile) {
    throw ApiError.notFound("Profile not found");
  }
  return profile;
}

export async function createOrUpdateProfile(userId: string, input: ProfileInput) {
  let profile = await profileRepo().findOneBy({ userId });

  if (profile) {
    Object.assign(profile, input);
  } else {
    profile = profileRepo().create({ ...input, userId });
  }

  return profileRepo().save(profile);
}

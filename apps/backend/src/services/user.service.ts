import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { ApiError } from "../utils/api-error";
import { getPagination } from "../utils/pagination";
import type { UserRole } from "@repo/shared";

const userRepo = () => AppDataSource.getRepository(User);

export async function getUsers(query: { page?: string; limit?: string }) {
  const { page, limit, skip } = getPagination(query);
  const [users, total] = await userRepo().findAndCount({
    skip,
    take: limit,
    order: { createdAt: "DESC" },
  });
  return { users, total, page, limit };
}

export async function getUserById(id: string) {
  const user = await userRepo().findOneBy({ id });
  if (!user) {
    throw ApiError.notFound("User not found");
  }
  return user;
}

export async function updateUserRole(id: string, role: UserRole) {
  const user = await userRepo().findOneBy({ id });
  if (!user) {
    throw ApiError.notFound("User not found");
  }
  user.role = role;
  return userRepo().save(user);
}

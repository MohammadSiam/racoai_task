import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/database";
import { User } from "../entities/User";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";
import type { RegisterInput, LoginInput } from "@repo/shared";

const userRepo = () => AppDataSource.getRepository(User);

export async function register(input: RegisterInput) {
  const existing = await userRepo().findOneBy({ email: input.email });
  if (existing) {
    throw ApiError.conflict("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);
  const user = userRepo().create({
    ...input,
    password: hashedPassword,
  });

  const saved = await userRepo().save(user);
  const { password: _, ...userWithoutPassword } = saved as User & { password: string };
  return userWithoutPassword;
}

export async function login(input: LoginInput) {
  const user = await userRepo()
    .createQueryBuilder("user")
    .addSelect("user.password")
    .where("user.email = :email", { email: input.email })
    .getOne();

  if (!user) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(input.password, user.password);
  if (!isMatch) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn as jwt.SignOptions["expiresIn"] },
  );

  const { password: _, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
}

export async function getMe(userId: string) {
  const user = await userRepo().findOneBy({ id: userId });
  if (!user) {
    throw ApiError.notFound("User not found");
  }
  return user;
}

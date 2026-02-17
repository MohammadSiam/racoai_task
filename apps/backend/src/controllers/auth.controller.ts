import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { sendSuccess } from "../utils/api-response";

export async function register(req: Request, res: Response) {
  const user = await authService.register(req.body);
  sendSuccess(res, user, "Registration successful", 201);
}

export async function login(req: Request, res: Response) {
  const { user, token } = await authService.login(req.body);
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
  sendSuccess(res, user, "Login successful");
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie("token", { path: "/" });
  sendSuccess(res, null, "Logged out");
}

export async function me(req: Request, res: Response) {
  const user = await authService.getMe(req.user!.id);
  sendSuccess(res, user);
}

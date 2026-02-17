import { Request, Response } from "express";
import * as userService from "../services/user.service";
import { sendSuccess, sendPaginated } from "../utils/api-response";
import { param } from "../utils/params";

export async function getUsers(req: Request, res: Response) {
  const { users, total, page, limit } = await userService.getUsers(req.query as Record<string, string>);
  sendPaginated(res, users, total, page, limit);
}

export async function getUserById(req: Request, res: Response) {
  const user = await userService.getUserById(param(req.params.id));
  sendSuccess(res, user);
}

export async function updateUserRole(req: Request, res: Response) {
  const user = await userService.updateUserRole(param(req.params.id), req.body.role);
  sendSuccess(res, user, "Role updated");
}

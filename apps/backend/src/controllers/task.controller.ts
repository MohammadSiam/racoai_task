import { Request, Response } from "express";
import * as taskService from "../services/task.service";
import { sendSuccess } from "../utils/api-response";
import { param } from "../utils/params";

export async function getTasks(req: Request, res: Response) {
  const tasks = await taskService.getTasksByProject(param(req.params.id));
  sendSuccess(res, tasks);
}

export async function getTaskById(req: Request, res: Response) {
  const task = await taskService.getTaskById(param(req.params.taskId));
  sendSuccess(res, task);
}

export async function createTask(req: Request, res: Response) {
  const task = await taskService.createTask(param(req.params.id), req.user!.id, req.body);
  sendSuccess(res, task, "Task created", 201);
}

export async function updateTask(req: Request, res: Response) {
  const task = await taskService.updateTask(param(req.params.taskId), req.user!.id, req.body);
  sendSuccess(res, task, "Task updated");
}

export async function updateTaskStatus(req: Request, res: Response) {
  const task = await taskService.updateTaskStatus(
    param(req.params.taskId),
    req.user!.id,
    req.body.status,
  );
  sendSuccess(res, task, "Task status updated");
}

import { Request, Response } from "express";
import * as projectService from "../services/project.service";
import { sendSuccess, sendPaginated } from "../utils/api-response";
import { param } from "../utils/params";

export async function getProjects(req: Request, res: Response) {
  const { projects, total, page, limit } = await projectService.getProjects(
    req.query as Record<string, string>,
  );
  sendPaginated(res, projects, total, page, limit);
}

export async function getProjectById(req: Request, res: Response) {
  const project = await projectService.getProjectById(param(req.params.id));
  sendSuccess(res, project);
}

export async function createProject(req: Request, res: Response) {
  const project = await projectService.createProject(req.user!.id, req.body);
  sendSuccess(res, project, "Project created", 201);
}

export async function updateProject(req: Request, res: Response) {
  const project = await projectService.updateProject(
    param(req.params.id),
    req.user!.id,
    req.body,
  );
  sendSuccess(res, project, "Project updated");
}

export async function assignProject(req: Request, res: Response) {
  const project = await projectService.assignProject(
    param(req.params.id),
    req.user!.id,
    req.body.solverId,
  );
  sendSuccess(res, project, "Project assigned");
}

export async function updateProjectStatus(req: Request, res: Response) {
  const project = await projectService.updateProjectStatus(
    param(req.params.id),
    req.user!.id,
    req.body.status,
  );
  sendSuccess(res, project, "Status updated");
}

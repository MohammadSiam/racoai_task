import { AppDataSource } from "../config/database";
import { ProjectRequest } from "../entities/ProjectRequest";
import { Project } from "../entities/Project";
import { ApiError } from "../utils/api-error";
import { ProjectStatus, RequestStatus } from "@repo/shared";

const requestRepo = () => AppDataSource.getRepository(ProjectRequest);
const projectRepo = () => AppDataSource.getRepository(Project);

export async function getRequestsByProject(projectId: string) {
  return requestRepo().find({
    where: { projectId },
    relations: ["solver"],
    order: { createdAt: "DESC" },
  });
}

export async function createRequest(
  projectId: string,
  solverId: string,
  message: string,
) {
  const project = await projectRepo().findOneBy({ id: projectId });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  if (project.status !== ProjectStatus.OPEN) {
    throw ApiError.badRequest("Project is not open for requests");
  }

  const existing = await requestRepo().findOneBy({ projectId, solverId });
  if (existing) {
    throw ApiError.conflict("You have already submitted a request for this project");
  }

  const request = requestRepo().create({ projectId, solverId, message });
  return requestRepo().save(request);
}

export async function updateRequestStatus(
  requestId: string,
  buyerId: string,
  status: RequestStatus,
) {
  const request = await requestRepo().findOne({
    where: { id: requestId },
    relations: ["project"],
  });
  if (!request) {
    throw ApiError.notFound("Request not found");
  }
  if (request.project.buyerId !== buyerId) {
    throw ApiError.forbidden("Only the project buyer can manage requests");
  }

  request.status = status;
  return requestRepo().save(request);
}

export async function withdrawRequest(requestId: string, solverId: string) {
  const request = await requestRepo().findOneBy({ id: requestId, solverId });
  if (!request) {
    throw ApiError.notFound("Request not found");
  }
  if (request.status !== RequestStatus.PENDING) {
    throw ApiError.badRequest("Can only withdraw pending requests");
  }

  await requestRepo().remove(request);
}

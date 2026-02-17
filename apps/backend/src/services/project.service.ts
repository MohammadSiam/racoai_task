import { AppDataSource } from "../config/database";
import { Project } from "../entities/Project";
import { ApiError } from "../utils/api-error";
import { getPagination } from "../utils/pagination";
import { ProjectStatus } from "@repo/shared";
import type { CreateProjectInput, UpdateProjectInput } from "@repo/shared";

const projectRepo = () => AppDataSource.getRepository(Project);

export async function getProjects(query: {
  page?: string;
  limit?: string;
  status?: string;
  buyerId?: string;
  solverId?: string;
}) {
  const { page, limit, skip } = getPagination(query);
  const qb = projectRepo()
    .createQueryBuilder("project")
    .leftJoinAndSelect("project.buyer", "buyer")
    .leftJoinAndSelect("project.assignedSolver", "solver");

  if (query.status) {
    qb.andWhere("project.status = :status", { status: query.status });
  }
  if (query.buyerId) {
    qb.andWhere("project.buyerId = :buyerId", { buyerId: query.buyerId });
  }
  if (query.solverId) {
    qb.andWhere("project.assignedSolverId = :solverId", {
      solverId: query.solverId,
    });
  }

  qb.orderBy("project.createdAt", "DESC").skip(skip).take(limit);

  const [projects, total] = await qb.getManyAndCount();
  return { projects, total, page, limit };
}

export async function getProjectById(id: string) {
  const project = await projectRepo().findOne({
    where: { id },
    relations: ["buyer", "assignedSolver", "tasks"],
  });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  return project;
}

export async function createProject(buyerId: string, input: CreateProjectInput) {
  const project = projectRepo().create({
    ...input,
    buyerId,
    deadline: input.deadline ? new Date(input.deadline) : null,
  });
  return projectRepo().save(project);
}

export async function updateProject(
  id: string,
  buyerId: string,
  input: UpdateProjectInput,
) {
  const project = await projectRepo().findOneBy({ id });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  if (project.buyerId !== buyerId) {
    throw ApiError.forbidden("You can only update your own projects");
  }

  if (input.deadline !== undefined) {
    project.deadline = input.deadline ? new Date(input.deadline) : null;
    delete (input as Record<string, unknown>).deadline;
  }
  Object.assign(project, input);
  return projectRepo().save(project);
}

export async function assignProject(id: string, buyerId: string, solverId: string) {
  const project = await projectRepo().findOneBy({ id });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  if (project.buyerId !== buyerId) {
    throw ApiError.forbidden("You can only assign your own projects");
  }
  if (project.status !== ProjectStatus.OPEN) {
    throw ApiError.badRequest("Project is not open for assignment");
  }

  project.assignedSolverId = solverId;
  project.status = ProjectStatus.ASSIGNED;
  return projectRepo().save(project);
}

export async function updateProjectStatus(
  id: string,
  userId: string,
  status: ProjectStatus,
) {
  const project = await projectRepo().findOneBy({ id });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  if (project.buyerId !== userId && project.assignedSolverId !== userId) {
    throw ApiError.forbidden("You do not have permission to update this project");
  }

  project.status = status;
  return projectRepo().save(project);
}

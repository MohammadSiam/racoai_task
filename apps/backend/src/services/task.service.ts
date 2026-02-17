import { AppDataSource } from "../config/database";
import { Task } from "../entities/Task";
import { Project } from "../entities/Project";
import { ApiError } from "../utils/api-error";
import type { CreateTaskInput, UpdateTaskInput } from "@repo/shared";
import { TaskStatus } from "@repo/shared";

const taskRepo = () => AppDataSource.getRepository(Task);
const projectRepo = () => AppDataSource.getRepository(Project);

export async function getTasksByProject(projectId: string) {
  return taskRepo().find({
    where: { projectId },
    relations: ["createdBy"],
    order: { order: "ASC", createdAt: "ASC" },
  });
}

export async function getTaskById(taskId: string) {
  const task = await taskRepo().findOne({
    where: { id: taskId },
    relations: ["createdBy", "project", "submissions"],
  });
  if (!task) {
    throw ApiError.notFound("Task not found");
  }
  return task;
}

export async function createTask(
  projectId: string,
  createdById: string,
  input: CreateTaskInput,
) {
  const project = await projectRepo().findOneBy({ id: projectId });
  if (!project) {
    throw ApiError.notFound("Project not found");
  }
  if (project.assignedSolverId !== createdById && project.buyerId !== createdById) {
    throw ApiError.forbidden("Only the assigned solver or buyer can create tasks");
  }

  const task = taskRepo().create({
    ...input,
    projectId,
    createdById,
    dueDate: input.dueDate ? new Date(input.dueDate) : null,
  });
  return taskRepo().save(task);
}

export async function updateTask(taskId: string, userId: string, input: UpdateTaskInput) {
  const task = await taskRepo().findOne({
    where: { id: taskId },
    relations: ["project"],
  });
  if (!task) {
    throw ApiError.notFound("Task not found");
  }
  if (
    task.project.assignedSolverId !== userId &&
    task.project.buyerId !== userId
  ) {
    throw ApiError.forbidden("You do not have permission to update this task");
  }

  if (input.dueDate !== undefined) {
    task.dueDate = input.dueDate ? new Date(input.dueDate) : null;
    delete (input as Record<string, unknown>).dueDate;
  }
  Object.assign(task, input);
  return taskRepo().save(task);
}

export async function updateTaskStatus(
  taskId: string,
  userId: string,
  status: TaskStatus,
) {
  const task = await taskRepo().findOne({
    where: { id: taskId },
    relations: ["project"],
  });
  if (!task) {
    throw ApiError.notFound("Task not found");
  }
  if (
    task.project.assignedSolverId !== userId &&
    task.project.buyerId !== userId
  ) {
    throw ApiError.forbidden("You do not have permission to update this task");
  }

  task.status = status;
  return taskRepo().save(task);
}

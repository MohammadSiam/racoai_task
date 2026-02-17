import { AppDataSource } from "../config/database";
import { Submission } from "../entities/Submission";
import { Task } from "../entities/Task";
import { ApiError } from "../utils/api-error";
import { SubmissionStatus, TaskStatus } from "@repo/shared";

const submissionRepo = () => AppDataSource.getRepository(Submission);
const taskRepo = () => AppDataSource.getRepository(Task);

export async function getSubmissionsByTask(taskId: string) {
  return submissionRepo().find({
    where: { taskId },
    relations: ["submittedBy"],
    order: { createdAt: "DESC" },
  });
}

export async function createSubmission(
  taskId: string,
  submittedById: string,
  file: Express.Multer.File,
  notes?: string,
) {
  const task = await taskRepo().findOne({
    where: { id: taskId },
    relations: ["project"],
  });
  if (!task) {
    throw ApiError.notFound("Task not found");
  }
  if (task.project.assignedSolverId !== submittedById) {
    throw ApiError.forbidden("Only the assigned solver can submit");
  }

  const submission = submissionRepo().create({
    taskId,
    submittedById,
    filePath: file.path,
    originalFileName: file.originalname,
    fileSize: file.size,
    notes: notes || null,
  });

  task.status = TaskStatus.SUBMITTED;
  await taskRepo().save(task);

  return submissionRepo().save(submission);
}

export async function getSubmissionById(id: string) {
  const submission = await submissionRepo().findOne({
    where: { id },
    relations: ["submittedBy", "task", "task.project"],
  });
  if (!submission) {
    throw ApiError.notFound("Submission not found");
  }
  return submission;
}

export async function reviewSubmission(
  id: string,
  reviewerId: string,
  status: SubmissionStatus,
  reviewNotes?: string,
) {
  const submission = await submissionRepo().findOne({
    where: { id },
    relations: ["task", "task.project"],
  });
  if (!submission) {
    throw ApiError.notFound("Submission not found");
  }
  if (submission.task.project.buyerId !== reviewerId) {
    throw ApiError.forbidden("Only the project buyer can review submissions");
  }

  submission.status = status;
  submission.reviewNotes = reviewNotes || null;

  if (status === SubmissionStatus.ACCEPTED) {
    submission.task.status = TaskStatus.ACCEPTED;
  } else if (status === SubmissionStatus.REJECTED) {
    submission.task.status = TaskStatus.REJECTED;
  }
  await taskRepo().save(submission.task);

  return submissionRepo().save(submission);
}

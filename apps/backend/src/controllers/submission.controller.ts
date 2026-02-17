import { Request, Response } from "express";
import path from "path";
import * as submissionService from "../services/submission.service";
import { sendSuccess } from "../utils/api-response";
import { param } from "../utils/params";

export async function getSubmissions(req: Request, res: Response) {
  const submissions = await submissionService.getSubmissionsByTask(param(req.params.id));
  sendSuccess(res, submissions);
}

export async function createSubmission(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ success: false, error: "File is required" });
  }
  const submission = await submissionService.createSubmission(
    param(req.params.id),
    req.user!.id,
    req.file,
    req.body.notes,
  );
  sendSuccess(res, submission, "Submission uploaded", 201);
}

export async function downloadSubmission(req: Request, res: Response) {
  const submission = await submissionService.getSubmissionById(param(req.params.submissionId));
  const absolutePath = path.resolve(submission.filePath);
  res.download(absolutePath, submission.originalFileName);
}

export async function reviewSubmission(req: Request, res: Response) {
  const submission = await submissionService.reviewSubmission(
    param(req.params.submissionId),
    req.user!.id,
    req.body.status,
    req.body.reviewNotes,
  );
  sendSuccess(res, submission, "Submission reviewed");
}

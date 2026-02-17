import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error";
import { sendError } from "../utils/api-response";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ApiError) {
    return sendError(res, err.message, err.statusCode);
  }

  if (err.message === "Only ZIP files are allowed") {
    return sendError(res, err.message, 400);
  }

  console.error("Unhandled error:", err);
  return sendError(res, "Internal server error", 500);
}

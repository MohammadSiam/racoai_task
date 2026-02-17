import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { ApiError } from "../utils/api-error";

interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export function auth(req: Request, _res: Response, next: NextFunction) {
  const token = req.cookies?.token;

  if (!token) {
    throw ApiError.unauthorized("No token provided");
  }

  try {
    const decoded = jwt.verify(token, env.jwt.secret) as JwtPayload;
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role as import("@repo/shared").UserRole,
    };
    next();
  } catch {
    throw ApiError.unauthorized("Invalid token");
  }
}

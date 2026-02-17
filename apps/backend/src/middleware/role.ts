import { Request, Response, NextFunction } from "express";
import { UserRole } from "@repo/shared";
import { ApiError } from "../utils/api-error";

export function roleGuard(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw ApiError.unauthorized();
    }

    if (!roles.includes(req.user.role)) {
      throw ApiError.forbidden("You do not have permission to access this resource");
    }

    next();
  };
}

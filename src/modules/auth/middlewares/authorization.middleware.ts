import { NextFunction, Request, Response } from "express";
import { UserRole } from "../../../common/constants/user-role.const";
import { ForbiddenError, UnauthorizedError } from "../../../common/errors";
import { AuthMessages } from "../auth.messages";

export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user)
      throw new UnauthorizedError(AuthMessages.AUTHENTICATION_REQUIRED);

    if (!allowedRoles.includes(req.user.role))
      throw new ForbiddenError(AuthMessages.PERMISSION_DENIED);

    next();
  };
};

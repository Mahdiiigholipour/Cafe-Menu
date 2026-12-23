import type { NextFunction, Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { UserRole } from "../../../src/common/constants/user-role.const";
import { ForbiddenError, UnauthorizedError } from "../../../src/common/errors";
import { AuthUser } from "../../../src/common/interfaces/auth-user.interface";
import { authorize } from "../../../src/modules/auth/middlewares/authorization.middleware";

describe("authorize middleware", () => {
  let req: Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    req = {} as Request;

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Response;

    next = vi.fn();
  });

  it("should return 401 if user is not authenticated", () => {
    const middleware = authorize(UserRole.ADMIN);

    expect(() => middleware(req, res, next)).toThrow(UnauthorizedError);

    expect(next).not.toHaveBeenCalled();
  });

  it("should return 403 if user does not have an allowed role", () => {
    req.user = {
      role: UserRole.ADMIN,
      id: "1",
      username: "user",
    } as AuthUser as Request["user"];

    const middleware = authorize(UserRole.SUPER_ADMIN);

    expect(() => middleware(req, res, next)).toThrow(ForbiddenError);

    expect(next).not.toHaveBeenCalled();
  });

  it("should call next if user has an allowed role", () => {
    req.user = {
      role: UserRole.SUPER_ADMIN,
      id: "1",
      username: "user",
    } as AuthUser as Request["user"];

    const middleware = authorize(UserRole.SUPER_ADMIN);

    middleware(req, res, next);

    expect(next).toHaveBeenCalledOnce();
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it("should allow user if their role matches one of multiple allowed roles", () => {
    req.user = {
      role: UserRole.ADMIN,
      id: "1",
      username: "user",
    } as AuthUser as Request["user"];

    const middleware = authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN);

    middleware(req, res, next);

    expect(next).toHaveBeenCalledOnce();
  });

  it("should throw ForbiddenError if no roles are allowed", () => {
    req.user = {
      role: UserRole.ADMIN,
      id: "1",
      username: "user",
    } as AuthUser as Request["user"];

    const middleware = authorize();

    expect(() => middleware(req, res, next)).toThrow(ForbiddenError);

    expect(next).not.toHaveBeenCalled();
  });
});

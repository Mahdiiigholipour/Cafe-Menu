import { Request } from "express";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { ValidationError } from "../../../src/common/errors/http/validation.error";
import { validate } from "../../../src/common/middlewares/validate.middleware";
describe("validate middleware", () => {
  it("stores parsed and transformed body, params and query in res.locals", async () => {
    const req = {
      body: { name: "  Latte " },
      params: { id: "abc" },
      query: { active: "false" },
    } as unknown as Request;
    const res = { locals: {} } as unknown as any;
    const next = vi.fn();
    const middleware = validate({
      body: z.object({ name: z.string().trim() }),
      params: z.object({ id: z.string() }),
      query: z.object({
        active: z
          .enum(["true", "false"])
          .transform((value) => value === "true"),
      }),
    });

    await middleware(req, res, next);
    expect(res.locals).toEqual({
      validatedBody: { name: "Latte" },
      validatedParams: { id: "abc" },
      validatedQuery: { active: false },
    });
    expect(next).toHaveBeenCalledOnce();
  });

  it("does not call next when validation fails", async () => {
    const req = {
      body: { name: 123 },
      params: {},
      query: {},
    } as unknown as any;
    const res = { locals: {} } as unknown as any;
    const next = vi.fn();
    const middleware = validate({ body: z.object({ name: z.string() }) });

    await expect(middleware(req, res, next)).rejects.toBeInstanceOf(
      ValidationError,
    );
    expect(res.locals).toEqual({});
    expect(next).not.toHaveBeenCalled();
  });
});

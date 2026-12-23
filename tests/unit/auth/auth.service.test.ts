import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthService } from "../../../src/modules/auth/auth.service";
import { UnauthorizedError } from "../../../src/common/errors";
import * as password from "../../../src/common/utils/password.util";
import * as token from "../../../src/common/utils/token.util";

describe("AuthService.login", () => {
  const users = { findByUsername: vi.fn() };
  const service = new AuthService(users as any);

  beforeEach(() => vi.clearAllMocks());

  it("returns an access token and safe user data for valid credentials", async () => {
    users.findByUsername.mockResolvedValue({ id: "user-1", username: "admin", password: "hash", isActive: true });
    vi.spyOn(password, "comparePassword").mockResolvedValue(true);
    vi.spyOn(token, "signAccessToken").mockReturnValue("signed-token");

    await expect(service.login({ username: "admin", password: "secret123" } as any)).resolves.toEqual({
      accessToken: "signed-token",
      user: { id: "user-1", username: "admin" },
    });
    expect(token.signAccessToken).toHaveBeenCalledWith("user-1");
  });

  it("uses a dummy hash when the username does not exist", async () => {
    users.findByUsername.mockResolvedValue(null);
    const compare = vi.spyOn(password, "comparePassword").mockResolvedValue(false);
    await expect(service.login({ username: "missing", password: "secret123" } as any)).rejects.toBeInstanceOf(UnauthorizedError);
    expect(compare).toHaveBeenCalled();
  });

  it("rejects incorrect passwords and inactive accounts", async () => {
    users.findByUsername.mockResolvedValue({ id: "user-1", username: "admin", password: "hash", isActive: true });
    vi.spyOn(password, "comparePassword").mockResolvedValue(false);
    await expect(service.login({ username: "admin", password: "wrongpass" } as any)).rejects.toBeInstanceOf(UnauthorizedError);

    users.findByUsername.mockResolvedValue({ id: "user-1", username: "admin", password: "hash", isActive: false });
    vi.spyOn(password, "comparePassword").mockResolvedValue(true);
    await expect(service.login({ username: "admin", password: "secret123" } as any)).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

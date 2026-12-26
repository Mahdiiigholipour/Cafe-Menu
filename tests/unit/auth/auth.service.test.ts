import { beforeEach, describe, expect, it, vi } from "vitest";
import { DUMMY_PASSWORD_HASH } from "../../../src/common/constants/dummy-password-hash.const";
import { UserRole } from "../../../src/common/constants/user-role.const";
import { UnauthorizedError } from "../../../src/common/errors";
import * as password from "../../../src/common/utils/password.util";
import * as token from "../../../src/common/utils/token.util";
import { AuthService } from "../../../src/modules/auth/auth.service";
import { LoginDto } from "../../../src/modules/auth/schemas/login.schema";

describe("AuthService.login", () => {
  const users = { findByUsername: vi.fn() };
  const service = new AuthService(users as any);
  const loginCredentials: LoginDto = {
    username: "admin",
    password: "secret123",
  };

  beforeEach(() => vi.clearAllMocks());

  it("returns an access token and safe user data for valid credentials", async () => {
    users.findByUsername.mockResolvedValue({
      id: "user-1",
      username: "admin",
      role: UserRole.ADMIN,
      password: "hash",
      isActive: true,
    });
    vi.spyOn(password, "comparePassword").mockResolvedValue(true);
    vi.spyOn(token, "signAccessToken").mockReturnValue("signed-token");

    await expect(service.login(loginCredentials)).resolves.toEqual({
      accessToken: "signed-token",
      user: { id: "user-1", username: "admin", role: UserRole.ADMIN },
    });
    expect(token.signAccessToken).toHaveBeenCalledWith(
      "user-1",
      UserRole.ADMIN,
    );
  });

  it("uses a dummy hash when the username does not exist", async () => {
    users.findByUsername.mockResolvedValue(null);
    const compare = vi
      .spyOn(password, "comparePassword")
      .mockResolvedValue(false);
    await expect(service.login(loginCredentials)).rejects.toBeInstanceOf(
      UnauthorizedError,
    );
    expect(compare).toHaveBeenCalledWith(
      loginCredentials.password,
      DUMMY_PASSWORD_HASH,
    );
  });

  it("rejects login with an incorrect password", async () => {
    users.findByUsername.mockResolvedValue({
      id: "user-1",
      username: "admin",
      password: "hash",
      role: UserRole.ADMIN,
      isActive: true,
    });
    vi.spyOn(password, "comparePassword").mockResolvedValue(false);
    await expect(
      service.login({ username: "admin", password: "wrong password" }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it("rejects login for inactive accounts", async () => {
    users.findByUsername.mockResolvedValue({
      id: "user-1",
      username: "admin",
      password: "hash",
      role: UserRole.ADMIN,
      isActive: false,
    });
    vi.spyOn(password, "comparePassword").mockResolvedValue(true);
    await expect(service.login(loginCredentials)).rejects.toBeInstanceOf(
      UnauthorizedError,
    );
  });
});

import { describe, expect, it } from "vitest";
import { comparePassword, hashPassword, isValidBcryptPassword } from "../../../src/common/utils/password.util";
import { signAccessToken, verifyAccessToken } from "../../../src/common/utils/token.util";
import { UnauthorizedError } from "../../../src/common/errors";

describe("password utilities", () => {
  it("checks bcrypt's 72-byte limit, including multibyte characters", () => {
    expect(isValidBcryptPassword("a".repeat(72))).toBe(true);
    expect(isValidBcryptPassword("a".repeat(73))).toBe(false);
    expect(isValidBcryptPassword("ا".repeat(37))).toBe(false);
  });

  it("hashes passwords and compares the original password", async () => {
    const hash = await hashPassword("secret-password");
    expect(hash).not.toBe("secret-password");
    await expect(comparePassword("secret-password", hash)).resolves.toBe(true);
    await expect(comparePassword("wrong-password", hash)).resolves.toBe(false);
  });
});

describe("JWT utilities", () => {
  it("signs and verifies an access token", () => {
    const token = signAccessToken("user-123");
    expect(verifyAccessToken(token)).toEqual({ sub: "user-123" });
  });

  it("rejects malformed or tampered tokens", () => {
    expect(() => verifyAccessToken("not-a-jwt")).toThrow(UnauthorizedError);
    const token = signAccessToken("user-123");
    expect(() => verifyAccessToken(token + "tampered")).toThrow(UnauthorizedError);
  });
});

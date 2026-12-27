import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConflictError, NotFoundError } from "../../../src/common/errors";
import * as passwords from "../../../src/common/utils/password.util";
import { UsersService } from "../../../src/modules/users/users.service";

describe("UsersService", () => {
  const repository = {
    findByUsername: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    findAll: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };
  const service = new UsersService(repository as any);
  const user = {
    id: "user-1",
    username: "admin",
    password: "hash",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => vi.clearAllMocks());

  it("hashes passwords and never returns password hashes", async () => {
    repository.findByUsername.mockResolvedValue(null);
    vi.spyOn(passwords, "hashPassword").mockResolvedValue("hashed-password");
    repository.create.mockImplementation(async (data) => ({
      ...user,
      ...data,
    }));
    const result = await service.create({
      username: "admin",
      password: "secret123",
    } as any);
    expect(repository.create).toHaveBeenCalledWith({
      username: "admin",
      password: "hashed-password",
      isActive: true,
    });
    expect(result).not.toHaveProperty("password");
  });

  it("rejects duplicate usernames", async () => {
    repository.findByUsername.mockResolvedValue(user);
    await expect(
      service.create({ username: "admin", password: "secret123" }),
    ).rejects.toBeInstanceOf(ConflictError);
  });

  it("maps user lists without sensitive fields", async () => {
    repository.findAll.mockResolvedValue([user]);
    const result = await service.list();
    expect(result[0]).not.toHaveProperty("password");
  });

  it("updates password only after hashing and supports deactivation", async () => {
    repository.findById.mockResolvedValue({ ...user });
    vi.spyOn(passwords, "hashPassword").mockResolvedValue("new-hash");
    repository.update.mockImplementation(async (value) => value);
    const result = await service.update("user-1", {
      password: "new-password",
      isActive: false,
    });
    expect(repository.update).toHaveBeenCalledWith(
      expect.objectContaining({ password: "new-hash", isActive: false }),
    );
    expect(result).not.toHaveProperty("password");
  });

  it("rejects duplicate username changes", async () => {
    repository.findById.mockResolvedValue({ ...user });
    repository.findByUsername.mockResolvedValue({ ...user, id: "other" });
    await expect(
      service.update("user-1", { username: "other" }),
    ).rejects.toBeInstanceOf(ConflictError);
  });

  it("throws for missing users and deletes existing users", async () => {
    repository.findById.mockResolvedValue(null);
    await expect(service.getById("missing")).rejects.toBeInstanceOf(
      NotFoundError,
    );
    repository.findById.mockResolvedValue(user);
    await service.delete("user-1");
    expect(repository.delete).toHaveBeenCalledWith("user-1");
  });
});

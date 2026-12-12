import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CategoriesService } from "../../../src/modules/categories/categories.service";
import { ConflictError, NotFoundError } from "../../../src/common/errors";
import env from "../../../src/config/env";
import { deleteUploadedFile } from "../../../src/common/utils/file.util";

vi.mock("../../../src/common/utils/file.util", () => ({ deleteUploadedFile: vi.fn() }));

describe("CategoriesService", () => {
  const repository = {
    findAll: vi.fn(), findById: vi.fn(), findByName: vi.fn(),
    create: vi.fn(), update: vi.fn(), delete: vi.fn(),
    countProductsByCategoryId: vi.fn(), updateImage: vi.fn(),
  };
  const service = new CategoriesService(repository as any);
  const category = { id: "category-1", name: "Coffee", description: null, image: null, isActive: true, createdAt: new Date(), updatedAt: new Date() };

  beforeEach(() => vi.clearAllMocks());

  it("maps list results to response DTOs and forwards active filter", async () => {
    repository.findAll.mockResolvedValue([category]);
    const result = await service.list(false);
    expect(repository.findAll).toHaveBeenCalledWith({ isActive: false });
    expect(result[0]).not.toHaveProperty("password");
    expect(result[0]).toMatchObject({ id: category.id, name: "Coffee" });
  });

  it("throws when category does not exist", async () => {
    repository.findById.mockResolvedValue(null);
    await expect(service.getById("missing")).rejects.toBeInstanceOf(NotFoundError);
  });

  it("prevents duplicate category creation", async () => {
    repository.findByName.mockResolvedValue(category);
    await expect(service.create({ name: "Coffee", description: null } as any)).rejects.toBeInstanceOf(ConflictError);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("creates a category when its name is unique", async () => {
    repository.findByName.mockResolvedValue(null);
    repository.create.mockResolvedValue(category);
    await expect(service.create({ name: "Coffee", description: null } as any)).resolves.toMatchObject({ id: "category-1" });
  });

  it("updates only supplied fields and checks renamed duplicates case-insensitively", async () => {
    repository.findById.mockResolvedValue({ ...category });
    repository.update.mockImplementation(async (value) => value);
    await expect(service.update("category-1", { isActive: false } as any)).resolves.toMatchObject({ isActive: false });
    expect(repository.findByName).not.toHaveBeenCalled();

    repository.findById.mockResolvedValue({ ...category });
    repository.findByName.mockResolvedValue({ id: "other", name: "Tea" });
    await expect(service.update("category-1", { name: "Tea" } as any)).rejects.toBeInstanceOf(ConflictError);
  });

  it("refuses to delete categories that still contain products", async () => {
    repository.findById.mockResolvedValue(category);
    repository.countProductsByCategoryId.mockResolvedValue(2);
    await expect(service.delete("category-1")).rejects.toBeInstanceOf(ConflictError);
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it("deletes an empty category", async () => {
    repository.findById.mockResolvedValue(category);
    repository.countProductsByCategoryId.mockResolvedValue(0);
    await service.delete("category-1");
    expect(repository.delete).toHaveBeenCalledWith(category);
  });

  it("updates category images and removes the previous file after persistence", async () => {
    repository.findById.mockResolvedValue({ ...category, image: "old.png" });
    repository.updateImage.mockImplementation(async (entity, image) => ({ ...entity, image }));
    const uploadedPath = path.resolve(env.UPLOADS_DIR, "categories/new.png");

    await expect(service.updateImage("category-1", uploadedPath)).resolves.toMatchObject({ image: path.join("categories", "new.png") });
    expect(repository.updateImage).toHaveBeenCalledWith(expect.objectContaining({ id: "category-1" }), path.join("categories", "new.png"));
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.png");
  });

  it("removes an existing category image and skips deletion when no image exists", async () => {
    repository.findById.mockResolvedValue({ ...category, image: null });
    await expect(service.removeImage("category-1")).resolves.toBeUndefined();
    expect(repository.updateImage).not.toHaveBeenCalled();

    repository.findById.mockResolvedValue({ ...category, image: "old.png" });
    repository.updateImage.mockImplementation(async (entity, image) => ({ ...entity, image }));
    await expect(service.removeImage("category-1")).resolves.toMatchObject({ image: null });
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.png");
  });
});

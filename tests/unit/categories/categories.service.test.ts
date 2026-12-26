import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConflictError, NotFoundError } from "../../../src/common/errors";
import { deleteUploadedFile } from "../../../src/common/utils/file.util";
import env from "../../../src/config/env";
import { CategoriesService } from "../../../src/modules/categories/categories.service";
vi.mock("../../../src/common/utils/file.util.ts", () => ({
  deleteUploadedFile: vi.fn(),
}));

describe("CategoriesService", () => {
  const repository = {
    findAll: vi.fn(),
    findById: vi.fn(),
    findByPersianName: vi.fn(),
    findByEnglishName: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    countProductsByCategoryId: vi.fn(),
  };

  const service = new CategoriesService(repository as any);

  const category = {
    id: "category-1",
    persianName: "قهوه",
    englishName: "coffee",
    description: null,
    image: null,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const otherCategory = {
    id: "category-2",
    persianName: "چای",
    englishName: "tea",
    description: null,
    image: null,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => vi.clearAllMocks());

  it("maps list result to response DTOs and forwards active filter", async () => {
    repository.findAll.mockResolvedValue([category]);

    const result = await service.list(false);

    expect(repository.findAll).toHaveBeenCalledWith({ isActive: false });
    expect(result[0]).toMatchObject({
      id: category.id,
      persianName: "قهوه",
      englishName: "coffee",
    });
  });

  it("throws when category does not exist", async () => {
    const missingId = "missing";
    repository.findById.mockResolvedValue(null);

    await expect(service.getById(missingId)).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(repository.findById).toHaveBeenCalledWith(missingId);
  });

  it("prevents duplicate persian category creation", async () => {
    const persianName = "قهوه";
    const englishName = "coffee";

    repository.findByPersianName.mockResolvedValue(category);
    repository.findByEnglishName.mockResolvedValue(null);

    await expect(
      service.create({
        persianName,
        englishName,
        description: null,
      } as any),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.create).not.toHaveBeenCalled();
    expect(repository.findByPersianName).toHaveBeenCalledWith(persianName);
    expect(repository.findByEnglishName).toHaveBeenCalledWith(englishName);
  });

  it("prevents duplicate english category creation", async () => {
    const persianName = "قهوه";
    const englishName = "coffee";

    repository.findByPersianName.mockResolvedValue(null);
    repository.findByEnglishName.mockResolvedValue(category);

    await expect(
      service.create({
        persianName,
        englishName,
        description: null,
      } as any),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.create).not.toHaveBeenCalled();
    expect(repository.findByPersianName).toHaveBeenCalledWith(persianName);
    expect(repository.findByEnglishName).toHaveBeenCalledWith(englishName);
  });

  it("creates a category when its names are unique", async () => {
    const persianName = "قهوه";
    const englishName = "coffee";

    repository.findByPersianName.mockResolvedValue(null);
    repository.findByEnglishName.mockResolvedValue(null);
    repository.create.mockResolvedValue(category);

    await expect(
      service.create({
        persianName,
        englishName,
        description: null,
      } as any),
    ).resolves.toMatchObject({
      id: "category-1",
      persianName: "قهوه",
      englishName: "coffee",
    });

    expect(repository.findByPersianName).toHaveBeenCalledWith(persianName);
    expect(repository.findByEnglishName).toHaveBeenCalledWith(englishName);
    expect(repository.create).toHaveBeenCalled();
  });

  it("updates only supplied fields", async () => {
    repository.findById.mockResolvedValue(category);
    repository.update.mockImplementation(async (value) => value);

    await expect(
      service.update("category-1", { isActive: false } as any),
    ).resolves.toMatchObject({ isActive: false });

    expect(repository.findById).toHaveBeenCalledWith("category-1");
    expect(repository.update).toHaveBeenCalled();
  });

  it("allows keeping the current category names without triggering duplicate errors", async () => {
    repository.findById.mockResolvedValue(category);
    repository.update.mockImplementation(async (value) => value);

    await expect(
      service.update(category.id, {
        persianName: category.persianName,
        englishName: category.englishName,
        description: "something",
      }),
    ).resolves.toMatchObject({ description: "something" });

    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.findByEnglishName).not.toHaveBeenCalled();
    expect(repository.findByPersianName).not.toHaveBeenCalled();
    expect(repository.update).toHaveBeenCalled();
  });

  it("throws a conflict error when renamed persian category names belong to another category", async () => {
    repository.findById.mockResolvedValue(category);
    repository.findByPersianName.mockResolvedValue(otherCategory);

    await expect(
      service.update(category.id, { persianName: otherCategory.persianName }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.findByPersianName).toHaveBeenCalledWith(
      otherCategory.persianName,
    );
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("throws a conflict error when renamed english category names belong to another category", async () => {
    repository.findById.mockResolvedValue(category);
    repository.findByEnglishName.mockResolvedValue(otherCategory);

    await expect(
      service.update(category.id, { englishName: otherCategory.englishName }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.findByEnglishName).toHaveBeenCalledWith(
      otherCategory.englishName,
    );
    expect(repository.update).not.toHaveBeenCalled();
  });

  it("refuses to delete categories that still contain products", async () => {
    repository.findById.mockResolvedValue(category);
    repository.countProductsByCategoryId.mockResolvedValue(3);

    await expect(service.delete(category.id)).rejects.toBeInstanceOf(
      ConflictError,
    );

    expect(repository.delete).not.toHaveBeenCalled();
    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.countProductsByCategoryId).toHaveBeenCalledWith(
      category.id,
    );
  });

  it("deletes an empty category", async () => {
    repository.findById.mockResolvedValue(category);
    repository.countProductsByCategoryId.mockResolvedValue(0);

    await service.delete(category.id);

    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.countProductsByCategoryId).toHaveBeenCalledWith(
      category.id,
    );
    expect(repository.delete).toHaveBeenCalledWith(category);
  });

  it("updates category images and removes the previous file after persistence", async () => {
    repository.findById.mockResolvedValue({ ...category, image: "old.webp" });
    repository.update.mockImplementation(async (value) => value);

    const uploadedPath = path.resolve(env.UPLOADS_DIR, "categories/new.webp");

    await expect(
      service.updateImage(category.id, uploadedPath),
    ).resolves.toMatchObject({ image: path.join("categories", "new.webp") });

    expect(repository.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: category.id,
        image: path.join("categories", "new.webp"),
      }),
    );
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.webp");
  });

  it("removes an existing category image and skips deletion when no image exists", async () => {
    repository.findById.mockResolvedValue({ ...category, image: null });

    await expect(service.removeImage(category.id)).resolves.toBeUndefined();

    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(repository.update).not.toHaveBeenCalled();

    repository.findById.mockResolvedValue({ ...category, image: "old.webp" });
    repository.update.mockImplementation(async (value) => value);

    await expect(service.removeImage(category.id)).resolves.toMatchObject({
      image: null,
    });
    expect(repository.findById).toHaveBeenCalledWith(category.id);
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.webp");
  });
});

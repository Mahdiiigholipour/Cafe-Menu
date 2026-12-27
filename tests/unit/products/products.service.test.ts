import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConflictError, NotFoundError } from "../../../src/common/errors";
import { deleteUploadedFile } from "../../../src/common/utils/file.util";
import env from "../../../src/config/env";
import { ProductsService } from "../../../src/modules/products/products.service";

vi.mock("../../../src/common/utils/file.util", () => ({
  deleteUploadedFile: vi.fn(),
}));

describe("ProductsService", () => {
  const products = {
    findAll: vi.fn(),
    findById: vi.fn(),
    findByName: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  };
  const categories = { getById: vi.fn() };
  const service = new ProductsService(products as any, categories as any);
  const product = {
    id: "product-1",
    englishName: "Latte",
    persianName: null,
    price: 180,
    description: null,
    image: null,
    isActive: true,
    categoryId: "category-1",
    category: { id: "category-1", englishName: "Coffee", persianName: null },
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => vi.clearAllMocks());

  it("maps product list responses and forwards filters", async () => {
    products.findAll.mockResolvedValue([product]);
    await expect(service.list({ search: "latte" })).resolves.toMatchObject([
      { id: "product-1", category: { englishName: "Coffee" } },
    ]);
    expect(products.findAll).toHaveBeenCalledWith({ search: "latte" });
  });

  it("throws when a product is missing", async () => {
    products.findById.mockResolvedValue(null);
    await expect(service.getById("missing")).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it("rejects duplicate english names before creating", async () => {
    products.findByName.mockResolvedValue(product);
    await expect(
      service.create({
        englishName: "Latte",
        persianName: null,
        categoryId: "category-1",
        description: null,
        price: 100,
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(products.findByName("Latte", null));
    expect(categories.getById).not.toHaveBeenCalled();
    expect(products.create).not.toHaveBeenCalled();
  });

  it("rejects duplicate persian names before creating", async () => {
    products.findByName.mockResolvedValue(product);
    await expect(
      service.create({
        englishName: "Latte",
        persianName: "لته",
        categoryId: "category-1",
        description: null,
        price: 100,
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(products.findByName("Latte", "لته"));
    expect(categories.getById).not.toHaveBeenCalled();
    expect(products.create).not.toHaveBeenCalled();
  });

  it("checks category existence before creating and returns the persisted product", async () => {
    products.findByName.mockResolvedValue(null);
    categories.getById.mockResolvedValue({
      id: "category-1",
      englishName: "Coffee",
      persianName: null,
    });
    products.create.mockResolvedValue({ id: "product-1" });

    await expect(
      service.create({
        englishName: "Latte",
        categoryId: "category-1",
        persianName: null,
        description: null,
        price: 100,
      }),
    ).resolves.toMatchObject({
      id: "product-1",
      category: { id: "category-1", englishName: "Coffee", persianName: null },
    });
    expect(categories.getById).toHaveBeenCalledWith("category-1");
  });

  it("checks a new category and rejects duplicate product renames", async () => {
    products.findById.mockResolvedValue({ ...product });
    categories.getById.mockResolvedValue({ id: "category-2" });
    products.findByName.mockResolvedValue({
      id: "another-product",
      englishName: "Mocha",
      persianName: null,
    });
    await expect(
      service.update(product.id, {
        categoryId: "category-2",
        englishName: "Mocha",
      }),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(categories.getById).toHaveBeenCalledWith("category-2");
    expect(products.update).not.toHaveBeenCalled();
  });

  it("updates supplied fields and maps category summary", async () => {
    products.findById.mockResolvedValue({ ...product });
    products.update.mockImplementation(async (value) => value);
    await expect(
      service.update("product-1", { price: 220, isActive: false }),
    ).resolves.toMatchObject({
      price: 220,
      isActive: false,
      category: { id: "category-1", englishName: "Coffee" },
    });
  });

  it("updates product images and removes the previous file after persistence", async () => {
    products.findById.mockResolvedValue({ ...product, image: "old.webp" });
    products.update.mockImplementation(async (value) => value);

    const uploadedPath = path.resolve(env.UPLOADS_DIR, "products/new.webp");

    await expect(
      service.updateImage("product-1", uploadedPath),
    ).resolves.toMatchObject({ image: path.join("products", "new.webp") });
    expect(products.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "product-1",
        image: path.join("products", "new.webp"),
      }),
    );
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.webp");
  });

  it("removes a product image and skips deleting a missing previous file", async () => {
    products.findById.mockResolvedValue({ ...product, image: null });
    products.update.mockImplementation(async (value) => value);
    await expect(service.removeImage("product-1")).resolves.toMatchObject({
      image: null,
    });
    expect(deleteUploadedFile).not.toHaveBeenCalled();

    products.findById.mockResolvedValue({ ...product, image: "old.webp" });
    await service.removeImage("product-1");
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.webp");
  });
});

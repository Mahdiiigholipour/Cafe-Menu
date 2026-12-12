import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductsService } from "../../../src/modules/products/products.service";
import { ConflictError, NotFoundError } from "../../../src/common/errors";
import env from "../../../src/config/env";
import { deleteUploadedFile } from "../../../src/common/utils/file.util";

vi.mock("../../../src/common/utils/file.util", () => ({ deleteUploadedFile: vi.fn() }));

describe("ProductsService", () => {
  const products = { findAll: vi.fn(), findById: vi.fn(), findByName: vi.fn(), create: vi.fn(), update: vi.fn(), updateImage: vi.fn() };
  const categories = { getById: vi.fn() };
  const service = new ProductsService(products as any, categories as any);
  const product = { id: "product-1", name: "Latte", price: 180, description: null, image: null, isActive: true, categoryId: "category-1", category: { id: "category-1", name: "Coffee" }, createdAt: new Date(), updatedAt: new Date() };

  beforeEach(() => vi.clearAllMocks());

  it("maps product list responses and forwards filters", async () => {
    products.findAll.mockResolvedValue([product]);
    await expect(service.list({ search: "latte" } as any)).resolves.toMatchObject([{ id: "product-1", category: { name: "Coffee" } }]);
    expect(products.findAll).toHaveBeenCalledWith({ search: "latte" });
  });

  it("throws when a product is missing", async () => {
    products.findById.mockResolvedValue(null);
    await expect(service.getById("missing")).rejects.toBeInstanceOf(NotFoundError);
  });

  it("rejects duplicate names before creating", async () => {
    products.findByName.mockResolvedValue(product);
    await expect(service.create({ name: "Latte", categoryId: "category-1" } as any)).rejects.toBeInstanceOf(ConflictError);
    expect(categories.getById).not.toHaveBeenCalled();
    expect(products.create).not.toHaveBeenCalled();
  });

  it("checks category existence before creating and returns the persisted product", async () => {
    products.findByName.mockResolvedValue(null);
    categories.getById.mockResolvedValue({ id: "category-1" });
    products.create.mockResolvedValue({ id: "product-1" });
    products.findById.mockResolvedValue(product);
    await expect(service.create({ name: "Latte", categoryId: "category-1" } as any)).resolves.toMatchObject({ id: "product-1" });
    expect(categories.getById).toHaveBeenCalledWith("category-1");
    expect(products.findById).toHaveBeenCalledWith("product-1");
  });

  it("checks a new category and rejects duplicate product renames", async () => {
    products.findById.mockResolvedValue({ ...product });
    categories.getById.mockResolvedValue({ id: "category-2" });
    products.findByName.mockResolvedValue({ id: "another-product", name: "Mocha" });
    await expect(service.update("product-1", { categoryId: "category-2", name: "Mocha" } as any)).rejects.toBeInstanceOf(ConflictError);
    expect(categories.getById).toHaveBeenCalledWith("category-2");
    expect(products.update).not.toHaveBeenCalled();
  });

  it("updates supplied fields and maps category summary", async () => {
    products.findById.mockResolvedValue({ ...product });
    products.update.mockImplementation(async (value) => value);
    await expect(service.update("product-1", { price: 220, isActive: false } as any)).resolves.toMatchObject({
      price: 220, isActive: false, category: { id: "category-1", name: "Coffee" },
    });
  });

  it("updates product images and removes the previous file after persistence", async () => {
    products.findById.mockResolvedValue({ ...product, image: "old.png" });
    products.updateImage.mockImplementation(async (entity, image) => ({ ...entity, image }));
    const uploadedPath = path.resolve(env.UPLOADS_DIR, "products/new.png");

    await expect(service.updateImage("product-1", uploadedPath)).resolves.toMatchObject({ image: path.join("products", "new.png") });
    expect(products.updateImage).toHaveBeenCalledWith(expect.objectContaining({ id: "product-1" }), path.join("products", "new.png"));
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.png");
  });

  it("removes a product image and skips deleting a missing previous file", async () => {
    products.findById.mockResolvedValue({ ...product, image: null });
    products.updateImage.mockImplementation(async (entity, image) => ({ ...entity, image }));
    await expect(service.removeImage("product-1")).resolves.toMatchObject({ image: null });
    expect(deleteUploadedFile).not.toHaveBeenCalled();

    products.findById.mockResolvedValue({ ...product, image: "old.png" });
    await service.removeImage("product-1");
    expect(deleteUploadedFile).toHaveBeenCalledWith("old.png");
  });
});

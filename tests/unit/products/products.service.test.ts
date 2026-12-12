import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductsService } from "../../../src/modules/products/products.service";
import { ConflictError, NotFoundError } from "../../../src/common/errors";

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
});

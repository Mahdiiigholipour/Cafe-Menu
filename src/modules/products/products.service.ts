import path from "node:path";
import { ConflictError, NotFoundError } from "../../common/errors";
import { deleteUploadedFile } from "../../common/utils/file.util";
import env from "../../config/env";
import { CategoriesService } from "../categories/categories.service";
import { ProductEntity } from "./product.entity";
import { ProductsMessages } from "./products.messages";
import { ProductsRepository } from "./products.repository";
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from "./products.schema";
import { ProductsResponse } from "./types/products-response.interface";

export class ProductsService {
  constructor(
    private readonly repository: ProductsRepository,
    private readonly categoriesService: CategoriesService,
  ) {}

  public async list(filters?: FilterProductDto) {
    const products = await this.repository.findAll(filters);
    return products.map((product) => this.toResponse(product));
  }

  public async getById(id: string) {
    const product = await this.getEntityOrThrow(id);
    return this.toResponse(product);
  }

  public async create(data: CreateProductDto) {
    const existsProduct = await this.repository.findByName(
      data.englishName,
      data.persianName || undefined,
    );
    if (existsProduct)
      throw new ConflictError(ProductsMessages.PRODUCT_ALREADY_EXISTS);

    const category = await this.categoriesService.getById(data.categoryId);

    const created = await this.repository.create(data);
    created.category = category;

    return this.toResponse(created);
  }

  public async update(id: string, data: UpdateProductDto) {
    const product = await this.getEntityOrThrow(id);

    const englishName = data.englishName ?? product.englishName;
    const persianName = data.persianName ?? product.persianName;

    const englishNameChanged =
      englishName.toLowerCase() !== product.englishName.toLowerCase();
    const persianNameChanged =
      persianName?.toLowerCase() !== product.persianName?.toLowerCase();

    if (englishNameChanged || persianNameChanged) {
      const existsProduct = await this.repository.findByName(
        englishName,
        persianName ?? undefined,
        product.id,
      );
      if (existsProduct)
        throw new ConflictError(ProductsMessages.PRODUCT_ALREADY_EXISTS);
    }

    if (data.englishName !== undefined) product.englishName = data.englishName;
    if (data.persianName !== undefined) product.persianName = data.persianName;

    if (data.categoryId !== undefined) {
      const category = await this.categoriesService.getById(data.categoryId);
      product.categoryId = category.id;
      product.category = category;
    }

    if (data.description !== undefined) product.description = data.description;
    if (data.price !== undefined) product.price = data.price;
    if (data.isActive !== undefined) product.isActive = data.isActive;

    const updated = await this.repository.update(product);

    return this.toResponse(updated);
  }

  public async delete(id: string) {
    const product = await this.getEntityOrThrow(id);
    await this.repository.delete(product);
  }

  public async updateImage(id: string, filePath: string) {
    const product = await this.getEntityOrThrow(id);

    const relativePath = path.relative(env.UPLOADS_DIR, filePath);
    const oldImage = product.image;

    product.image = relativePath;
    const updated = await this.repository.update(product);

    if (oldImage) await deleteUploadedFile(oldImage);

    return this.toResponse(updated);
  }

  public async removeImage(id: string) {
    const product = await this.getEntityOrThrow(id);

    const oldImage = product.image;

    product.image = null;
    const updated = await this.repository.update(product);
    if (oldImage) await deleteUploadedFile(oldImage);

    return this.toResponse(updated);
  }

  private toResponse(product: ProductEntity): ProductsResponse {
    return {
      id: product.id,
      englishName: product.englishName,
      persianName: product.persianName,
      price: product.price,
      description: product.description,
      image: product.image,
      isActive: product.isActive,
      categoryId: product.categoryId,
      category: product.category
        ? {
            id: product.category.id,
            englishName: product.category.englishName,
            persianName: product.category.persianName,
          }
        : null,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  private async getEntityOrThrow(id: string) {
    const entity = await this.repository.findById(id);
    if (!entity) throw new NotFoundError(ProductsMessages.PRODUCT_NOT_FOUND);

    return entity;
  }
}

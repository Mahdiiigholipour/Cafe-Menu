import { FindOptionsWhere, Like, Not, Repository } from "typeorm";
import { ProductEntity } from "./product.entity";
import {
  CreateProductDataType,
  FilterProductDataType,
} from "./types/product-repository.types";

export class ProductsRepository {
  constructor(private readonly repository: Repository<ProductEntity>) {}

  async findById(id: string) {
    return this.repository.findOne({
      where: { id },
      relations: { category: true },
    });
  }

  async findByName(
    englishName: string,
    persianName?: string,
    excludeId?: string,
  ) {
    return this.repository.findOne({
      where: [
        { englishName, ...(excludeId && { id: Not(excludeId) }) },
        ...(persianName
          ? [{ persianName, ...(excludeId && { id: Not(excludeId) }) }]
          : []),
      ],
    });
  }

  async findAll(filters?: FilterProductDataType) {
    const baseWhere: FindOptionsWhere<ProductEntity> = {};
    if (filters?.categoryId !== undefined)
      baseWhere.categoryId = filters.categoryId;
    if (filters?.isActive !== undefined) baseWhere.isActive = filters.isActive;

    let where:
      | FindOptionsWhere<ProductEntity>
      | FindOptionsWhere<ProductEntity>[] = baseWhere;

    if (filters?.search) {
      const like = Like(`%${filters.search}%`);
      where = [
        { ...baseWhere, englishName: like },
        { ...baseWhere, persianName: like },
        { ...baseWhere, description: like },
      ];
    }

    return this.repository.find({
      where,
      relations: { category: true },
    });
  }

  async create(data: CreateProductDataType) {
    const product = this.repository.create(data);
    return this.repository.save(product);
  }

  async update(product: ProductEntity) {
    return this.repository.save(product);
  }

  async delete(product: ProductEntity) {
    return this.repository.remove(product);
  }
}

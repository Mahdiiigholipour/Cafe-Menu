import { FindOptionsWhere, Repository } from "typeorm";
import { ProductEntity } from "../products/product.entity";
import { CategoryEntity } from "./category.entity";
import { CreateCategoryDataType } from "./types/category-repository.types";

export class CategoriesRepository {
  constructor(
    private readonly repository: Repository<CategoryEntity>,
    private readonly productsRepository: Repository<ProductEntity>,
  ) {}

  async findById(id: string): Promise<CategoryEntity | null> {
    return this.repository.findOneBy({ id });
  }

  async findByEnglishName(name: string): Promise<CategoryEntity | null> {
    return this.repository.findOneBy({ englishName: name });
  }

  async findByPersianName(name: string): Promise<CategoryEntity | null> {
    return this.repository.findOneBy({ persianName: name });
  }

  async findAll(filters?: {
    isActive: boolean | undefined;
  }): Promise<CategoryEntity[] | []> {
    const where: FindOptionsWhere<CategoryEntity> = {};

    if (filters?.isActive !== undefined) where.isActive = filters.isActive;

    return this.repository.find({ where });
  }

  async create(data: CreateCategoryDataType): Promise<CategoryEntity> {
    const category = this.repository.create(data);
    return this.repository.save(category);
  }

  async update(category: CategoryEntity): Promise<CategoryEntity> {
    return this.repository.save(category);
  }

  async updateImage(
    category: CategoryEntity,
    image: string | null,
  ): Promise<CategoryEntity> {
    category.image = image;
    return this.repository.save(category);
  }

  async delete(category: CategoryEntity): Promise<CategoryEntity> {
    return this.repository.remove(category);
  }

  async countProductsByCategoryId(categoryId: string): Promise<number> {
    return this.productsRepository.countBy({ categoryId });
  }
}

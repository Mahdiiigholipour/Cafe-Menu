import { In, Repository } from "typeorm";
import { GalleryImagesEntity } from "./gallery-images.entity";

export class GalleryRepository {
  constructor(private readonly repository: Repository<GalleryImagesEntity>) {}

  async findById(id: string): Promise<GalleryImagesEntity | null> {
    return this.repository.findOneBy({ id });
  }

  async findAll(isActive?: boolean): Promise<GalleryImagesEntity[]> {
    return this.repository.find({
      where: isActive === undefined ? {} : { isActive },
      order: {
        sortOrder: "ASC",
        createdAt: "ASC",
      },
    });
  }

  async findByIds(ids: string[]): Promise<GalleryImagesEntity[]> {
    return this.repository.findBy({
      id: In(ids),
    });
  }

  async findLastBySortOrder(): Promise<GalleryImagesEntity | null> {
    return this.repository.findOne({
      where: {},
      order: {
        sortOrder: "DESC",
      },
    });
  }

  async create(
    data: Partial<GalleryImagesEntity>,
  ): Promise<GalleryImagesEntity> {
    const image = this.repository.create(data);
    return this.repository.save(image);
  }

  async update(image: GalleryImagesEntity): Promise<GalleryImagesEntity> {
    return this.repository.save(image);
  }

  async updateMany(
    images: GalleryImagesEntity[],
  ): Promise<GalleryImagesEntity[]> {
    return this.repository.save(images);
  }

  async delete(image: GalleryImagesEntity): Promise<void> {
    await this.repository.remove(image);
  }
}

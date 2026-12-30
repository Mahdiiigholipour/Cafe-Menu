import path from "node:path";
import { BadRequestError, NotFoundError } from "../../../common/errors";
import { deleteUploadedFile } from "../../../common/utils/file.util";
import env from "../../../config/env";
import { GalleryImagesEntity } from "./gallery-images.entity";
import { GalleryMessages } from "./gallery.messages";
import { GalleryRepository } from "./gallery.repository";
import {
  CreateGalleryImageDto,
  ReorderGalleryImagesDto,
  UpdateGalleryImageDto,
} from "./gallery.schema";
import { GalleryImageResponse } from "./types/gallery-image-response.interface";

export class GalleryService {
  constructor(private readonly galleryRepo: GalleryRepository) {}

  public async getActiveImages(): Promise<GalleryImageResponse[]> {
    const images = await this.galleryRepo.findAll(true);

    return images.map((image) => this.toResponse(image));
  }

  public async getAllImages(): Promise<GalleryImageResponse[]> {
    const images = await this.galleryRepo.findAll();

    return images.map((image) => this.toResponse(image));
  }

  public async getById(id: string): Promise<GalleryImageResponse> {
    const image = await this.getEntityOrThrow(id);

    return this.toResponse(image);
  }

  public async create(
    filePath: string,
    dto: CreateGalleryImageDto,
  ): Promise<GalleryImageResponse> {
    const relativePath = path.relative(env.UPLOADS_DIR, filePath);

    try {
      const lastImage = await this.galleryRepo.findLastBySortOrder();

      const image = await this.galleryRepo.create({
        image: relativePath,
        alt: dto.alt?.trim() || null,
        sortOrder: lastImage ? lastImage.sortOrder + 1 : 0,
        isActive: true,
      });

      return this.toResponse(image);
    } catch (error) {
      await deleteUploadedFile(relativePath).catch(() => undefined);
      throw error;
    }
  }

  public async update(
    id: string,
    dto: UpdateGalleryImageDto,
  ): Promise<GalleryImageResponse> {
    const image = await this.getEntityOrThrow(id);

    if (dto.alt !== undefined) {
      image.alt = dto.alt;
    }

    if (dto.isActive !== undefined) {
      image.isActive = dto.isActive;
    }

    const updated = await this.galleryRepo.update(image);

    return this.toResponse(updated);
  }

  public async replaceImage(
    id: string,
    filePath: string,
  ): Promise<GalleryImageResponse> {
    const image = await this.getEntityOrThrow(id);

    const newImagePath = path.relative(env.UPLOADS_DIR, filePath);
    const oldImagePath = image.image;

    image.image = newImagePath;

    let updated: GalleryImagesEntity;

    try {
      updated = await this.galleryRepo.update(image);
    } catch (error) {
      await deleteUploadedFile(newImagePath).catch(() => undefined);
      throw error;
    }

    await deleteUploadedFile(oldImagePath);

    return this.toResponse(updated);
  }

  public async delete(id: string): Promise<void> {
    const image = await this.getEntityOrThrow(id);
    const imagePath = image.image;

    await this.galleryRepo.delete(image);

    await deleteUploadedFile(imagePath);
  }

  public async reorder(
    dto: ReorderGalleryImagesDto,
  ): Promise<GalleryImageResponse[]> {
    const images = await this.galleryRepo.findAll();

    const requestedIds = dto.imageIds;
    const existingIds = images.map((image) => image.id);

    const isSameCollection =
      requestedIds.length === existingIds.length &&
      requestedIds.every((id) => existingIds.includes(id));

    if (!isSameCollection) {
      throw new BadRequestError(GalleryMessages.INVALID_REORDER_REQUEST);
    }

    const imagesById = new Map(images.map((image) => [image.id, image]));

    const reorderedImages = requestedIds.map((id, index) => {
      const image = imagesById.get(id)!;
      image.sortOrder = index;
      return image;
    });

    const updatedImages = await this.galleryRepo.updateMany(reorderedImages);

    return updatedImages.map((image) => this.toResponse(image));
  }

  private toResponse(image: GalleryImagesEntity): GalleryImageResponse {
    return {
      id: image.id,
      image: image.image,
      alt: image.alt,
      sortOrder: image.sortOrder,
      isActive: image.isActive,
      createdAt: image.createdAt,
      updatedAt: image.updatedAt,
    };
  }

  private async getEntityOrThrow(id: string): Promise<GalleryImagesEntity> {
    const image = await this.galleryRepo.findById(id);

    if (!image) {
      throw new NotFoundError(GalleryMessages.IMAGE_NOT_FOUND);
    }

    return image;
  }
}

import { AppDataSource } from "../../../database/data-source";
import { GalleryImagesEntity } from "./gallery-images.entity";
import { GalleryRepository } from "./gallery.repository";
import { GalleryService } from "./gallery.service";

const galleryRepository = new GalleryRepository(
  AppDataSource.getRepository(GalleryImagesEntity),
);

export const galleryService = new GalleryService(galleryRepository);

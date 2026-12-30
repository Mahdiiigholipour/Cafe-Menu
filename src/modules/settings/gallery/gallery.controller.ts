import { RequestHandler } from "express";
import { UploadsMessages } from "../../../common/constants/uploads.messages";
import { BadRequestError } from "../../../common/errors";
import { IdInParamsDto } from "../../../common/validations/id-in-params.schema";
import { GalleryMessages } from "./gallery.messages";
import {
  CreateGalleryImageDto,
  ReorderGalleryImagesDto,
  UpdateGalleryImageDto,
} from "./gallery.schema";
import { GalleryService } from "./gallery.service";

export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  getActiveImages: RequestHandler = async (_req, res) => {
    const images = await this.galleryService.getActiveImages();

    return res.status(200).json({
      success: true,
      data: images,
    });
  };

  getAllImages: RequestHandler = async (_req, res) => {
    const images = await this.galleryService.getAllImages();

    return res.status(200).json({
      success: true,
      data: images,
    });
  };

  createImage: RequestHandler = async (req, res) => {
    if (!req.file) {
      throw new BadRequestError(UploadsMessages.FILE_REQUIRED);
    }

    const dto: CreateGalleryImageDto = res.locals.validatedBody;

    const image = await this.galleryService.create(req.file.path, dto);

    return res.status(201).json({
      success: true,
      message: GalleryMessages.IMAGE_CREATED,
      data: image,
    });
  };

  updateImage: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;
    const dto: UpdateGalleryImageDto = res.locals.validatedBody;

    const image = await this.galleryService.update(params.id, dto);

    return res.status(200).json({
      success: true,
      message: GalleryMessages.IMAGE_UPDATED,
      data: image,
    });
  };

  replaceImage: RequestHandler = async (req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    if (!req.file) {
      throw new BadRequestError(UploadsMessages.FILE_REQUIRED);
    }

    const image = await this.galleryService.replaceImage(
      params.id,
      req.file.path,
    );

    return res.status(200).json({
      success: true,
      message: GalleryMessages.IMAGE_REPLACED,
      data: image,
    });
  };

  deleteImage: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    await this.galleryService.delete(params.id);

    return res.status(200).json({
      success: true,
      message: GalleryMessages.IMAGE_DELETED,
    });
  };

  reorderImages: RequestHandler = async (_req, res) => {
    const dto: ReorderGalleryImagesDto = res.locals.validatedBody;

    const images = await this.galleryService.reorder(dto);

    return res.status(200).json({
      success: true,
      message: GalleryMessages.IMAGES_REORDERED,
      data: images,
    });
  };
}

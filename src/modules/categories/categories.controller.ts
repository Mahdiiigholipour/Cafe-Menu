import { RequestHandler } from "express";
import { UploadsMessages } from "../../common/constants/uploads.messages";
import { BadRequestError } from "../../common/errors";
import { IdInParamsDto } from "../../common/validations/id-in-params.schema";
import { CategoriesMessages } from "./categories.messages";
import {
  CreateCategoryDto,
  FilterCategoriesDto,
  UpdateCategoryDto,
} from "./categories.schema";
import { CategoriesService } from "./categories.service";

export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  getCategoriesList: RequestHandler = async (_req, res) => {
    const query: FilterCategoriesDto = res.locals.validatedQuery;
    const categories = await this.categoriesService.list(query.isActive);

    return res.status(200).json({ success: true, data: categories });
  };

  getCategoryById: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;
    const category = await this.categoriesService.getById(params.id);

    return res.status(200).json({ success: true, data: category });
  };

  createCategory: RequestHandler = async (_req, res) => {
    const createDto: CreateCategoryDto = res.locals.validatedBody;
    const category = await this.categoriesService.create(createDto);

    return res.status(201).json({
      success: true,
      message: CategoriesMessages.CATEGORY_CREATED,
      data: category,
    });
  };

  updateCategory: RequestHandler = async (_req, res) => {
    const updateDto: UpdateCategoryDto = res.locals.validatedBody;
    const params: IdInParamsDto = res.locals.validatedParams;
    const category = await this.categoriesService.update(params.id, updateDto);

    return res.status(200).json({
      success: true,
      message: CategoriesMessages.CATEGORY_UPDATED,
      data: category,
    });
  };

  deleteCategory: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;
    await this.categoriesService.delete(params.id);

    return res
      .status(200)
      .json({ success: true, message: CategoriesMessages.CATEGORY_DELETED });
  };

  uploadCategoryImage: RequestHandler = async (req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    if (!req.file) throw new BadRequestError(UploadsMessages.FILE_REQUIRED);

    const category = await this.categoriesService.updateImage(
      params.id,
      req.file.path,
    );

    return res.status(200).json({
      success: true,
      message: CategoriesMessages.IMAGE_UPDATED,
      data: category,
    });
  };

  deleteCategoryImage: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    const category = await this.categoriesService.removeImage(params.id);

    return res.status(200).json({
      success: true,
      message: CategoriesMessages.IMAGE_REMOVED,
      data: category,
    });
  };
}

import { RequestHandler } from "express";
import { UploadsMessages } from "../../common/constants/uploads.messages";
import { BadRequestError } from "../../common/errors";
import { IdInParamsDto } from "../../common/validations/id-in-params.schema";
import { ProductsMessages } from "./products.messages";
import {
  CreateProductDto,
  FilterProductDto,
  UpdateProductDto,
} from "./products.schema";
import { ProductsService } from "./products.service";

export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  getProductsList: RequestHandler = async (_req, res) => {
    const query: FilterProductDto = res.locals.validatedQuery;

    const products = await this.productsService.list(query);

    return res.status(200).json({ success: true, data: products });
  };

  createProduct: RequestHandler = async (_req, res) => {
    const dto: CreateProductDto = res.locals.validatedBody;

    const product = await this.productsService.create(dto);

    return res.status(201).json({
      success: true,
      message: ProductsMessages.PRODUCT_CREATED,
      data: product,
    });
  };

  getProductById: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    const product = await this.productsService.getById(params.id);

    return res.status(200).json({ success: true, data: product });
  };

  updateProduct: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;
    const dto: UpdateProductDto = res.locals.validatedBody;

    const product = await this.productsService.update(params.id, dto);

    return res.status(200).json({
      success: true,
      message: ProductsMessages.PRODUCT_UPDATED,
      data: product,
    });
  };

  deleteProduct: RequestHandler = async (_req, res) => {
    const { id }: IdInParamsDto = res.locals.validatedParams;

    await this.productsService.delete(id);

    return res
      .status(200)
      .json({ success: true, message: ProductsMessages.PRODUCT_DELETED });
  };

  updateProductImage: RequestHandler = async (req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;
    if (!req.file) throw new BadRequestError(UploadsMessages.FILE_REQUIRED);

    const product = await this.productsService.updateImage(
      params.id,
      req.file.path,
    );

    return res.status(200).json({
      success: true,
      message: ProductsMessages.PRODUCT_IMAGE_UPDATED,
      data: product,
    });
  };

  deleteProductImage: RequestHandler = async (_req, res) => {
    const params: IdInParamsDto = res.locals.validatedParams;

    const product = await this.productsService.removeImage(params.id);
    return res.status(200).json({
      success: true,
      message: ProductsMessages.PRODUCT_IMAGE_REMOVED,
      data: product,
    });
  };
}

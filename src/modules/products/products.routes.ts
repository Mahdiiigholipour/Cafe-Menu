import { Router } from "express";
import { productsService } from ".";
import { createImageUpload } from "../../common/middlewares/upload.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../common/validations/id-in-params.schema";
import { authenticate } from "../auth";
import { ProductsController } from "./products.controller";
import {
  CreateProductSchema,
  FilterProductSchema,
  UpdateProductSchema,
} from "./products.schema";

const productsController = new ProductsController(productsService);
const upload = createImageUpload("products");
const router = Router();

router
  .route("/")
  .get(
    validate({ query: FilterProductSchema }),
    productsController.getProductsList,
  )
  .post(
    authenticate,
    validate({ body: CreateProductSchema }),
    productsController.createProduct,
  );

router.get(
  "/:id",
  authenticate,
  validate({ params: IdInParamsSchema }),
  productsController.getProductById,
);

router.patch(
  "/:id",
  authenticate,
  validate({ params: IdInParamsSchema, body: UpdateProductSchema }),
  productsController.updateProduct,
);

router.delete(
  "/:id",
  authenticate,
  validate({ params: IdInParamsSchema }),
  productsController.deleteProduct,
);

router
  .route("/:id/image")
  .post(
    authenticate,
    validate({ params: IdInParamsSchema }),
    upload.single("image"),
    productsController.updateProductImage,
  )
  .delete(
    authenticate,
    validate({ params: IdInParamsSchema }),
    productsController.deleteProductImage,
  );

export default router;

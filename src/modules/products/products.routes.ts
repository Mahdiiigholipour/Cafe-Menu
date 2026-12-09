import { Router } from "express";
import { productsService } from ".";
import { createImageUpload } from "../../common/middlewares/upload.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../common/validations/id-in-params.schema";
import { authenticate } from "../auth";
import { ProductsController } from "./products.controller";
import { CreateProductSchema } from "./schemas/create-product.schema";
import { FilterProductSchema } from "./schemas/filter-product.schema";
import { UpdateProductSchema } from "./schemas/update-product.schema";

const productsController = new ProductsController(productsService);
const upload = createImageUpload("products");
const router = Router();

router.use(authenticate);
router
  .route("/")
  .get(
    validate({ query: FilterProductSchema }),
    productsController.getProductsList,
  )
  .post(
    validate({ body: CreateProductSchema }),
    productsController.createProduct,
  );

router.get(
  "/:id",
  validate({ params: IdInParamsSchema }),
  productsController.getProductById,
);

router.patch(
  "/:id",
  validate({ params: IdInParamsSchema, body: UpdateProductSchema }),
  productsController.updateProduct,
);

router.delete(
  "/:id",
  validate({ params: IdInParamsSchema }),
  productsController.deleteProduct,
);

router
  .route("/:id/image")
  .post(
    validate({ params: IdInParamsSchema }),
    upload.single("image"),
    productsController.updateProductImage,
  )
  .delete(
    validate({ params: IdInParamsSchema }),
    productsController.deleteProductImage,
  );

export default router;

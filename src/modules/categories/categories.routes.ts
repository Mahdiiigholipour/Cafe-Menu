import { Router } from "express";
import { categoriesService } from ".";
import { createImageUpload } from "../../common/middlewares/upload.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../common/validations/id-in-params.schema";
import { authenticate } from "../auth";
import { CategoriesController } from "./categories.controller";
import {
  CreateCategorySchema,
  FilterCategoriesSchema,
  UpdateCategorySchema,
} from "./categories.schema";

const categoriesController = new CategoriesController(categoriesService);
const upload = createImageUpload("categories");
const router = Router();

router.use(authenticate);

router
  .route("/")
  .get(
    validate({ query: FilterCategoriesSchema }),
    categoriesController.getCategoriesList,
  )
  .post(
    validate({ body: CreateCategorySchema }),
    categoriesController.createCategory,
  );

router
  .route("/:id")
  .get(
    validate({ params: IdInParamsSchema }),
    categoriesController.getCategoryById,
  )
  .patch(
    validate({ body: UpdateCategorySchema, params: IdInParamsSchema }),
    categoriesController.updateCategory,
  )
  .delete(
    validate({ params: IdInParamsSchema }),
    categoriesController.deleteCategory,
  );

router
  .route("/:id/image")
  .post(
    validate({ params: IdInParamsSchema }),
    upload.single("image"),
    categoriesController.uploadCategoryImage,
  )
  .delete(
    validate({ params: IdInParamsSchema }),
    categoriesController.deleteCategoryImage,
  );

export default router;

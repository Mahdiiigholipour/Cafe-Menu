import { Router } from "express";
import { categoriesService } from ".";
import { createImageUpload } from "../../common/middlewares/upload.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../common/validations/id-in-params.schema";
import { authenticate } from "../auth";
import { CategoriesController } from "./categories.controller";
import { CreateCategorySchema } from "./schemas/create-category.schema";
import { FilterCategoriesSchema } from "./schemas/filter-categories.schema";
import { UpdateCategorySchema } from "./schemas/update-category.schema";

const categoriesController = new CategoriesController(categoriesService);
const upload = createImageUpload("categories");
const router = Router();

router.use(authenticate);
router.get(
  "/",
  validate({ query: FilterCategoriesSchema }),
  categoriesController.getCategoriesList,
);
router.post(
  "/",
  validate({ body: CreateCategorySchema }),
  categoriesController.createCategory,
);

router.get(
  "/:id",
  validate({ params: IdInParamsSchema }),
  categoriesController.getCategoryById,
);
router.patch(
  "/:id",
  validate({ body: UpdateCategorySchema, params: IdInParamsSchema }),
  categoriesController.updateCategory,
);
router.delete(
  "/:id",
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

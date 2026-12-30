import { Router } from "express";
import { UserRole } from "../../../common/constants/user-role.const";
import { createImageUpload } from "../../../common/middlewares/upload.middleware";
import { validate } from "../../../common/middlewares/validate.middleware";
import { IdInParamsSchema } from "../../../common/validations/id-in-params.schema";
import { authenticate } from "../../auth";
import { authorize } from "../../auth/middlewares/authorization.middleware";
import { GalleryController } from "./gallery.controller";
import {
  CreateGalleryImageSchema,
  ReorderGalleryImagesSchema,
  UpdateGalleryImageSchema,
} from "./gallery.schema";
import { galleryService } from "./index";

const galleryController = new GalleryController(galleryService);
const upload = createImageUpload("settings");

// Public routes
export const publicGalleryRouter = Router();

publicGalleryRouter.get("/", galleryController.getActiveImages);

// Admin routes
export const adminGalleryRouter = Router();

adminGalleryRouter.use(
  authenticate,
  authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN),
);

adminGalleryRouter.get("/", galleryController.getAllImages);

adminGalleryRouter.post(
  "/",
  upload.single("image"),
  validate({ body: CreateGalleryImageSchema }),
  galleryController.createImage,
);

// Keep this route before /:id to avoid route conflicts.
adminGalleryRouter.patch(
  "/reorder",
  validate({ body: ReorderGalleryImagesSchema }),
  galleryController.reorderImages,
);

adminGalleryRouter.patch(
  "/:id/image",
  validate({ params: IdInParamsSchema }),
  upload.single("image"),
  galleryController.replaceImage,
);

adminGalleryRouter
  .route("/:id")
  .patch(
    validate({
      params: IdInParamsSchema,
      body: UpdateGalleryImageSchema,
    }),
    galleryController.updateImage,
  )
  .delete(
    validate({ params: IdInParamsSchema }),
    galleryController.deleteImage,
  );

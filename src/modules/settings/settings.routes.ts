import { Router } from "express";
import CafeSettingsRouter from "./cafe/cafe-settings.routes";
import { publicGalleryRouter } from "./gallery/gallery.routes";
import UiSettingsRouter from "./ui/ui-settings.routes";
const router = Router();

// Public cafe settings routes
router.use("/cafe", CafeSettingsRouter);
router.use("/ui", UiSettingsRouter);
router.use("/gallery", publicGalleryRouter);

export default router;

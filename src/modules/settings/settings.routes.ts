import { Router } from "express";
import CafeSettingsRouter from "./cafe/cafe-settings.routes";

const router = Router();

// Public cafe settings routes
router.use("/cafe", CafeSettingsRouter);

export default router;

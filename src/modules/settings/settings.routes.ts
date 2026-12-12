import { Router } from "express";
import { settingsService } from ".";
import { validate } from "../../common/middlewares/validate.middleware";
import { authenticate } from "../auth";
import { SettingsController } from "./settings.controller";
import { UpdateSettingsSchema } from "./settings.schema";

const settingsController = new SettingsController(settingsService);
const router = Router();

router.use(authenticate);
router
  .route("/")
  .get(settingsController.getSettings)
  .patch(
    validate({ body: UpdateSettingsSchema }),
    settingsController.updateSettings,
  );
export default router;

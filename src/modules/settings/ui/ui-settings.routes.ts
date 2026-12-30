import { Router } from "express";
import { UserRole } from "../../../common/constants/user-role.const";
import { validate } from "../../../common/middlewares/validate.middleware";
import { authenticate } from "../../auth";
import { authorize } from "../../auth/middlewares/authorization.middleware";
import { uiSettingsService } from "./index";
import { UiSettingsController } from "./ui-settings.controller";
import { UpdateUiSettingsSchema } from "./ui-settings.schema";

const router = Router();

const uiSettingsController = new UiSettingsController(uiSettingsService);

router
  .route("/")
  .get(uiSettingsController.getUiSettings)
  .patch(
    authenticate,
    authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN),
    validate({ body: UpdateUiSettingsSchema }),
    uiSettingsController.updateUiSettings,
  );

export default router;

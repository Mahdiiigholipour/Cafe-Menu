import { Router } from "express";
import { UserRole } from "../../../common/constants/user-role.const";
import { validate } from "../../../common/middlewares/validate.middleware";
import { authenticate } from "../../auth";
import { authorize } from "../../auth/middlewares/authorization.middleware";
import { CafeSettingsController } from "./cafe-settings.controller";
import { UpdateCafeSettingsSchema } from "./cafe-settings.schema";
import { cafeSettingsService } from "./index";

const router = Router();

const cafeSettingsController = new CafeSettingsController(cafeSettingsService);

router.get("/", cafeSettingsController.getCafeSettings);

router.patch(
  "/",
  authenticate,
  authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN),
  validate({ body: UpdateCafeSettingsSchema }),
  cafeSettingsController.updateCafeSettings,
);

export default router;

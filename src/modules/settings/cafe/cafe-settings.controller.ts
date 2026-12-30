import { RequestHandler } from "express";
import { CafeSettingsMessages } from "./cafe-settings.messages";
import { UpdateCafeSettingsDto } from "./cafe-settings.schema";
import { CafeSettingsService } from "./cafe-settings.service";

export class CafeSettingsController {
  constructor(private readonly cafeSettingsService: CafeSettingsService) {}

  getCafeSettings: RequestHandler = async (_req, res) => {
    const settings = await this.cafeSettingsService.get();

    return res.status(200).json({
      success: true,
      data: settings,
    });
  };

  updateCafeSettings: RequestHandler = async (_req, res) => {
    const dto: UpdateCafeSettingsDto = res.locals.validatedBody;

    const settings = await this.cafeSettingsService.update(dto);

    return res.status(200).json({
      success: true,
      message: CafeSettingsMessages.CAFE_SETTINGS_UPDATED,
      data: settings,
    });
  };
}

import { RequestHandler } from "express";
import { UiSettingsMessages } from "./ui-settings.messages";
import { UpdateUiSettingsDto } from "./ui-settings.schema";
import { UiSettingsService } from "./ui-settings.service";

export class UiSettingsController {
  constructor(private readonly uiSettingsService: UiSettingsService) {}

  getUiSettings: RequestHandler = async (_req, res) => {
    const settings = await this.uiSettingsService.get();

    return res.status(200).json({
      success: true,
      data: settings,
    });
  };

  updateUiSettings: RequestHandler = async (_req, res) => {
    const dto: UpdateUiSettingsDto = res.locals.validatedBody;

    const settings = await this.uiSettingsService.update(dto);

    return res.status(200).json({
      success: true,
      message: UiSettingsMessages.UI_SETTINGS_UPDATED,
      data: settings,
    });
  };
}

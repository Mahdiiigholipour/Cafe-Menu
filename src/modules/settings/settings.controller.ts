import { RequestHandler } from "express";
import { SettingsMessages } from "./settings.messages";
import { UpdateSettingsDto } from "./settings.schema";
import { SettingsService } from "./settings.service";

export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  getSettings: RequestHandler = async (_req, res) => {
    const settings = await this.settingsService.get();
    return res.status(200).json({ success: true, data: settings });
  };

  updateSettings: RequestHandler = async (_req, res) => {
    const dto: UpdateSettingsDto = res.locals.validatedBody;
    const settings = await this.settingsService.update(dto);

    return res.status(200).json({
      success: true,
      message: SettingsMessages.SETTINGS_UPDATED,
      data: settings,
    });
  };
}

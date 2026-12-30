import { AppDataSource } from "../../../database/data-source";
import { UiSettingsEntity } from "./ui-settings.entity";
import { UiSettingsRepository } from "./ui-settings.repository";
import { UiSettingsService } from "./ui-settings.service";

const uiSettingsRepository = new UiSettingsRepository(
  AppDataSource.getRepository(UiSettingsEntity),
);

export const uiSettingsService = new UiSettingsService(uiSettingsRepository);

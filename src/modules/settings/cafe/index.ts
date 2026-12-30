import { AppDataSource } from "../../../database/data-source";
import { CafeSettingsEntity } from "./cafe-settings.entity";
import { CafeSettingsRepository } from "./cafe-settings.repository";
import { CafeSettingsService } from "./cafe-settings.service";

const cafeSettingsRepository = new CafeSettingsRepository(
  AppDataSource.getRepository(CafeSettingsEntity),
);

export const cafeSettingsService = new CafeSettingsService(
  cafeSettingsRepository,
);

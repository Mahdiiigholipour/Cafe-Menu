import { InternalServerError } from "../../common/errors";
import { SettingsEntity } from "./settings.entity";
import { SettingsMessages } from "./settings.messages";
import { SettingsRepository } from "./settings.repository";
import { UpdateSettingsDto } from "./settings.schema";
import { SettingsResponse } from "./types/settings-response.interface";

export class SettingsService {
  constructor(private readonly settingsRepo: SettingsRepository) {}

  public async get() {
    const settings = await this.getEntityOrThrow();
    return this.toResponse(settings);
  }

  public async update(dto: UpdateSettingsDto) {
    const settings = await this.getEntityOrThrow();

    if (dto.cafeName !== undefined) settings.cafeName = dto.cafeName;

    const updated = await this.settingsRepo.update(settings);
    return this.toResponse(updated);
  }

  private toResponse(settings: SettingsEntity): SettingsResponse {
    return {
      cafeName: settings.cafeName,
      updatedAt: settings.updatedAt,
    };
  }

  private async getEntityOrThrow() {
    const settings = await this.settingsRepo.find();
    if (!settings)
      throw new InternalServerError(SettingsMessages.SETTINGS_NOT_FOUND);

    return settings;
  }
}

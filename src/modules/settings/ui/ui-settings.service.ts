import { InternalServerError } from "../../../common/errors";
import { UiSettingsResponse } from "./types/ui-settings-response.interface";
import { UiSettingsEntity } from "./ui-settings.entity";
import { UiSettingsMessages } from "./ui-settings.messages";
import { UiSettingsRepository } from "./ui-settings.repository";
import { UpdateUiSettingsDto } from "./ui-settings.schema";

export class UiSettingsService {
  constructor(private readonly uiSettingsRepo: UiSettingsRepository) {}

  public async get(): Promise<UiSettingsResponse> {
    const settings = await this.getEntityOrThrow();

    return this.toResponse(settings);
  }

  public async update(dto: UpdateUiSettingsDto): Promise<UiSettingsResponse> {
    const settings = await this.getEntityOrThrow();

    if (dto.galleryEnabled !== undefined) {
      settings.galleryEnabled = dto.galleryEnabled;
    }

    if (dto.aboutEnabled !== undefined) {
      settings.aboutEnabled = dto.aboutEnabled;
    }

    if (dto.reservationEnabled !== undefined) {
      settings.reservationEnabled = dto.reservationEnabled;
    }

    if (dto.faqEnabled !== undefined) {
      settings.faqEnabled = dto.faqEnabled;
    }

    const updated = await this.uiSettingsRepo.update(settings);

    return this.toResponse(updated);
  }

  private toResponse(settings: UiSettingsEntity): UiSettingsResponse {
    return {
      id: settings.id,
      galleryEnabled: settings.galleryEnabled,
      aboutEnabled: settings.aboutEnabled,
      reservationEnabled: settings.reservationEnabled,
      faqEnabled: settings.faqEnabled,
      createdAt: settings.createdAt,
      updatedAt: settings.updatedAt,
    };
  }

  private async getEntityOrThrow(): Promise<UiSettingsEntity> {
    const settings = await this.uiSettingsRepo.find();

    if (!settings) {
      throw new InternalServerError(UiSettingsMessages.UI_SETTINGS_NOT_FOUND);
    }

    return settings;
  }
}

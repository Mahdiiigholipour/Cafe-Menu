import { BadRequestError, InternalServerError } from "../../../common/errors";
import { CafeSettingsEntity } from "./cafe-settings.entity";
import { CafeSettingsMessages } from "./cafe-settings.messages";
import { CafeSettingsRepository } from "./cafe-settings.repository";
import { UpdateCafeSettingsDto } from "./cafe-settings.schema";
import { CafeSettingsResponse } from "./types/cafe-settings-response.interface";

export class CafeSettingsService {
  constructor(private readonly repository: CafeSettingsRepository) {}

  public async get(): Promise<CafeSettingsResponse> {
    const settings = await this.getEntityOrThrow();

    return this.toResponse(settings);
  }

  public async update(
    dto: UpdateCafeSettingsDto,
  ): Promise<CafeSettingsResponse> {
    const settings = await this.getEntityOrThrow();

    const openingTime = dto.openingTime ?? settings.openingTime;
    const closingTime = dto.closingTime ?? settings.closingTime;

    if (openingTime === closingTime) {
      throw new BadRequestError(
        CafeSettingsMessages.OPENING_AND_CLOSING_TIME_MUST_DIFFER,
      );
    }

    if (dto.name !== undefined) settings.name = dto.name;

    if (dto.englishName !== undefined) settings.englishName = dto.englishName;

    if (dto.address !== undefined) settings.address = dto.address;

    if (dto.phone !== undefined) settings.phone = dto.phone;

    if (dto.slogan !== undefined) settings.slogan = dto.slogan;

    if (dto.instagramLink !== undefined)
      settings.instagramLink = dto.instagramLink;

    if (dto.openingTime !== undefined) settings.openingTime = dto.openingTime;

    if (dto.closingTime !== undefined) settings.closingTime = dto.closingTime;

    if (dto.logo !== undefined) settings.logo = dto.logo;

    const updated = await this.repository.update(settings);

    return this.toResponse(updated);
  }

  private toResponse(settings: CafeSettingsEntity): CafeSettingsResponse {
    return {
      id: settings.id,
      name: settings.name,
      englishName: settings.englishName,
      address: settings.address,
      phone: settings.phone,
      slogan: settings.slogan,
      instagramLink: settings.instagramLink,
      openingTime: settings.openingTime,
      closingTime: settings.closingTime,
      logo: settings.logo,
      createdAt: settings.createdAt,
      updatedAt: settings.updatedAt,
    };
  }

  private async getEntityOrThrow(): Promise<CafeSettingsEntity> {
    const settings = await this.repository.find();

    if (!settings) {
      throw new InternalServerError(
        CafeSettingsMessages.CAFE_SETTINGS_NOT_FOUND,
      );
    }

    return settings;
  }
}

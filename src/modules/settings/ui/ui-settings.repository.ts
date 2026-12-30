import { Repository } from "typeorm";
import { UiSettingsEntity } from "./ui-settings.entity";

export class UiSettingsRepository {
  constructor(private readonly repository: Repository<UiSettingsEntity>) {}

  async find(): Promise<UiSettingsEntity | null> {
    return this.repository.findOne({ where: {} });
  }

  async update(settings: UiSettingsEntity): Promise<UiSettingsEntity> {
    return this.repository.save(settings);
  }
}

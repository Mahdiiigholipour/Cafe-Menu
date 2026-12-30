import { Repository } from "typeorm";
import { CafeSettingsEntity } from "./cafe-settings.entity";

export class CafeSettingsRepository {
  constructor(private readonly repository: Repository<CafeSettingsEntity>) {}

  public async find(): Promise<CafeSettingsEntity | null> {
    return this.repository.findOne({ where: {} });
  }

  public async update(
    settings: CafeSettingsEntity,
  ): Promise<CafeSettingsEntity> {
    return this.repository.save(settings);
  }
}

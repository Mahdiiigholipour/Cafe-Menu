import { Repository } from "typeorm";
import { SettingsEntity } from "./settings.entity";

export class SettingsRepository {
  constructor(private readonly repository: Repository<SettingsEntity>) {}

  async find() {
    return this.repository.findOne({ where: {} });
  }

  async update(settings: SettingsEntity) {
    return this.repository.save(settings);
  }
}

import { Repository } from "typeorm";
import { CafeSettingsEntity } from "./cafe-settings.entity";

export class CafeSettingsRepository {
  constructor(private readonly repository: Repository<CafeSettingsEntity>) {}

  public async find() {
    return this.repository.find();
  }

  public async update(settings: CafeSettingsEntity) {
    return this.repository.save(settings);
  }
}

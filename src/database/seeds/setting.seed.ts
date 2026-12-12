import { EntityManager } from "typeorm";
import { SettingsEntity } from "../../modules/settings/settings.entity";

export async function seedSetting(manager: EntityManager) {
  const settingRepository = manager.getRepository(SettingsEntity);

  if ((await settingRepository.count()) > 0) {
    console.log("Settings already exist, skipped.");
    return;
  }

  const defaultSetting = settingRepository.create({
    cafeName: "Cafe",
  });

  await settingRepository.save(defaultSetting);
  console.log("Settings created");
}

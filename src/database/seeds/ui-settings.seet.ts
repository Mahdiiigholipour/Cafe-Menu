import { EntityManager } from "typeorm";
import { UiSettingsEntity } from "../../modules/settings/ui/ui-settings.entity";

const settingsData: Partial<UiSettingsEntity> = {
  aboutEnabled: false,
  faqEnabled: false,
  reservationEnabled: false,
  galleryEnabled: true,
};

export async function seedCafeSettings(manager: EntityManager) {
  const repository = manager.getRepository(UiSettingsEntity);

  const exists = await repository.find({});
  if (exists.length > 0) {
    console.log("UI settings already exist, skipped");
    return;
  }

  const settings = repository.create(settingsData);
  await repository.save(settings);

  console.log("UI settings seeded.");
}

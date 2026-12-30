import { EntityManager } from "typeorm";
import { CafeSettingsEntity } from "../../modules/settings/cafe/cafe-settings.entity";

const settingsData: Partial<CafeSettingsEntity> = {
  name: "بلا کافه",
  englishName: "bella cafe",
  address: "خیابان امین، روبه روی قنادی فارینا",
  openingTime: "09:00",
  closingTime: "10:00",
  instagramLink: null,
  logo: null,
  phone: null,
};

export async function seedCafeSettings(manager: EntityManager) {
  const repository = manager.getRepository(CafeSettingsEntity);

  const exists = await repository.find({});
  if (exists.length > 0) {
    console.log("Cafe settings already exist, skipped");
    return;
  }

  const settings = repository.create(settingsData);
  await repository.save(settings);

  console.log("Cafe settings seeded.");
}

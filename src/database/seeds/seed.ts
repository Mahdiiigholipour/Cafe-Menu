import { AppDataSource } from "../data-source";
import { seedAdmin } from "./admin.seed";
import { seedCafeSettings } from "./cafe-settings.seed";
import { seedCategories } from "./categories.seed";
import { seedProducts } from "./products.seed";
import { seedUiSettings } from "./ui-settings.seet";

async function seed() {
  try {
    await AppDataSource.initialize();
    await AppDataSource.transaction(async (manager) => {
      await seedAdmin(manager);
      await seedCategories(manager);
      await seedProducts(manager);
      await seedCafeSettings(manager);
      await seedUiSettings(manager);
      console.log("Database seed completed.");
    });
  } catch (err) {
    console.error("Database seed failed.", err);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) await AppDataSource.destroy();
  }
}

seed();

import { AppDataSource } from "../data-source";
import { seedAdmin } from "./admin.seed";
import { seedCategories } from "./categories.seed";
import { seedProducts } from "./products.seed";
import { seedSetting } from "./setting.seed";
import { seedStaff } from "./staff.seed";

async function seed() {
  try {
    await AppDataSource.initialize();
    await AppDataSource.transaction(async (manager) => {
      await seedAdmin(manager);
      await seedStaff(manager);
      await seedSetting(manager);
      await seedCategories(manager);
      await seedProducts(manager);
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

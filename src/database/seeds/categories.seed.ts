import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";

const categories = [
  { name: "Espresso Bar", description: "قهوه‌های اسپرسو" },
  { name: "Bella Coffee Selection", description: "انتخاب قهوه بلا" },
  { name: "Latte Collection", description: "انواع لاته" },
  { name: "Affogato & Coffee Soup", description: "آفوگاتو و سوپ قهوه" },
  { name: "Manual Brew", description: "قهوه‌های دمی" },
  { name: "Hot Chocolate & Milk", description: "نوشیدنی‌های گرم بر پایه شیر و شکلات" },
  { name: "Iced Drinks", description: "نوشیدنی‌های سرد" },
  { name: "Milkshakes", description: "شیک‌ها" },
  { name: "Mocktails", description: "ماکتل‌ها" },
  { name: "Tea & Herbal Infusions", description: "چای و دمنوش" },
] as const;

/**
 * Creates the menu categories when they do not already exist.
 * Existing categories are left unchanged to preserve manual edits.
 */
export async function seedCategories(manager: EntityManager): Promise<void> {
  const repository = manager.getRepository(CategoryEntity);

  for (const categoryData of categories) {
    const exists = await repository.existsBy({ name: categoryData.name });
    if (exists) continue;

    const category = repository.create({
      ...categoryData,
      image: null,
      isActive: true,
    });

    await repository.save(category);
  }

  console.log("Categories seeded.");
}

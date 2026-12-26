import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";

const categories = [
  { englishName: "Espresso Bar", description: "قهوه‌های اسپرسو" },
  { englishName: "Bella Coffee Selection", description: "انتخاب قهوه بلا" },
  { englishName: "Latte Collection", description: "انواع لاته" },
  { englishName: "Affogato & Coffee Soup", description: "آفوگاتو و سوپ قهوه" },
  { englishName: "Manual Brew", description: "قهوه‌های دمی" },
  {
    englishName: "Hot Chocolate & Milk",
    description: "نوشیدنی‌های گرم بر پایه شیر و شکلات",
  },
  { englishName: "Iced Drinks", description: "نوشیدنی‌های سرد" },
  { englishName: "Milkshakes", description: "شیک‌ها" },
  { englishName: "Mocktails", description: "ماکتل‌ها" },
  { englishName: "Tea & Herbal Infusions", description: "چای و دمنوش" },
] as const;

/**
 * Creates the menu categories when they do not already exist.
 * Existing categories are left unchanged to preserve manual edits.
 */
export async function seedCategories(manager: EntityManager): Promise<void> {
  const repository = manager.getRepository(CategoryEntity);

  for (const categoryData of categories) {
    const exists = await repository.existsBy({
      englishName: categoryData.description,
    });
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

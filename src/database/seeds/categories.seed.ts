import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";

const categories = [
  {
    englishName: "Espresso Bar",
    persianName: "قهوه‌های اسپرسو",
    description:
      "نوشیدنی‌های بر پایه اسپرسو، از اسپرسوی خالص تا انواع ترکیبات آن.",
  },
  {
    englishName: "Bella Coffee Selection",
    persianName: "انتخاب قهوه بلا",
    description:
      "ترکیبات و نوشیدنی‌های اختصاصی کافه بلا با طعم‌ها و دستورهای ویژه.",
  },
  {
    englishName: "Latte Collection",
    persianName: "انواع لاته",
    description: "نوشیدنی‌های ترکیبی اسپرسو و شیر با طعم‌ها و ترکیبات متنوع.",
  },
  {
    englishName: "Affogato & Coffee Soup",
    persianName: "آفوگاتو و سوپ قهوه",
    description: "دسرها و ترکیبات خاص بر پایه قهوه، بستنی و مواد خوش‌طعم.",
  },
  {
    englishName: "Manual Brew",
    persianName: "قهوه‌های دمی",
    description:
      "قهوه‌های تهیه‌شده با روش‌های دم‌آوری دستی برای تجربه طعم اصیل قهوه.",
  },
  {
    englishName: "Hot Chocolate & Milk",
    persianName: "شکلات داغ و نوشیدنی‌های شیری",
    description: "نوشیدنی‌های گرم و دلچسب بر پایه شیر، شکلات و ترکیبات مشابه.",
  },
  {
    englishName: "Iced Drinks",
    persianName: "نوشیدنی‌های سرد",
    description:
      "نوشیدنی‌های خنک و یخی مناسب روزهای گرم و علاقه‌مندان به طعم‌های تازه.",
  },
  {
    englishName: "Milkshakes",
    persianName: "میلک‌شیک‌ها",
    description:
      "نوشیدنی‌های غلیظ و خنک بر پایه شیر، بستنی و طعم‌دهنده‌های متنوع.",
  },
  {
    englishName: "Mocktails",
    persianName: "ماکتل‌ها",
    description:
      "نوشیدنی‌های ترکیبی بدون الکل با میوه‌ها، سیروپ‌ها و طعم‌های متنوع.",
  },
  {
    englishName: "Tea & Herbal Infusions",
    persianName: "چای و دمنوش",
    description:
      "انواع چای و دمنوش‌های گیاهی برای تجربه طعم‌ها و عطرهای متفاوت.",
  },
] as const;

/**
 * Creates the menu categories when they do not already exist.
 * Existing categories are left unchanged to preserve manual edits.
 */
export async function seedCategories(manager: EntityManager): Promise<void> {
  const repository = manager.getRepository(CategoryEntity);

  for (const categoryData of categories) {
    const exists = await repository.existsBy({
      englishName: categoryData.englishName,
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

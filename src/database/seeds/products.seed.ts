import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";
import { ProductEntity } from "../../modules/products/product.entity";

type ProductSeed = {
  category: string;
  englishName: string;
  price: number;
  description: string;
};

const products: ProductSeed[] = [
  // Espresso Bar
  {
    category: "Espresso Bar",
    englishName: "Espresso",
    price: 180,
    description: "اسپرسو",
  },
  {
    category: "Espresso Bar",
    englishName: "Double Espresso",
    price: 240,
    description: "اسپرسو دبل",
  },
  {
    category: "Espresso Bar",
    englishName: "Americano",
    price: 220,
    description: "آمریکانو",
  },
  {
    category: "Espresso Bar",
    englishName: "Cappuccino",
    price: 280,
    description: "کاپوچینو",
  },
  {
    category: "Espresso Bar",
    englishName: "Café Latte",
    price: 290,
    description: "کافه لاته",
  },
  {
    category: "Espresso Bar",
    englishName: "Flat White",
    price: 290,
    description: "فلت وایت",
  },
  {
    category: "Espresso Bar",
    englishName: "Macchiato",
    price: 230,
    description: "ماکیاتو",
  },
  {
    category: "Espresso Bar",
    englishName: "Cortado",
    price: 250,
    description: "کورتادو",
  },
  {
    category: "Espresso Bar",
    englishName: "Mocha",
    price: 320,
    description: "موکا",
  },
  {
    category: "Espresso Bar",
    englishName: "Caramel Macchiato",
    price: 340,
    description: "کارامل ماکیاتو",
  },
  {
    category: "Espresso Bar",
    englishName: "Espresso Con Panna",
    price: 250,
    description: "اسپرسو با خامه",
  },

  // Bella Coffee Selection
  {
    category: "Bella Coffee Selection",
    englishName: "100% Arabica",
    price: 300,
    description: "عربیکا صددرصد",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "100% Robusta",
    price: 260,
    description: "روبوستا صددرصد",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 70/30",
    price: 280,
    description: "ترکیب قهوه ۷۰/۳۰",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 50/50",
    price: 270,
    description: "ترکیب قهوه ۵۰/۵۰",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 30/70",
    price: 260,
    description: "ترکیب قهوه ۳۰/۷۰",
  },

  // Latte Collection
  {
    category: "Latte Collection",
    englishName: "Latte",
    price: 290,
    description: "لاته",
  },
  {
    category: "Latte Collection",
    englishName: "Vanilla Latte",
    price: 320,
    description: "لاته وانیل",
  },
  {
    category: "Latte Collection",
    englishName: "Caramel Latte",
    price: 330,
    description: "لاته کارامل",
  },
  {
    category: "Latte Collection",
    englishName: "Hazelnut Latte",
    price: 330,
    description: "لاته فندق",
  },
  {
    category: "Latte Collection",
    englishName: "Spanish Latte",
    price: 340,
    description: "لاته اسپانیایی",
  },
  {
    category: "Latte Collection",
    englishName: "Cinnamon Latte",
    price: 320,
    description: "لاته دارچین",
  },
  {
    category: "Latte Collection",
    englishName: "Pistachio Latte",
    price: 380,
    description: "لاته پسته",
  },

  // Affogato & Coffee Soup
  {
    category: "Affogato & Coffee Soup",
    englishName: "Affogato",
    price: 320,
    description: "آفوگاتو",
  },
  {
    category: "Affogato & Coffee Soup",
    englishName: "Coffee Soup",
    price: 350,
    description: "سوپ قهوه",
  },

  // Manual Brew
  {
    category: "Manual Brew",
    englishName: "V60",
    price: 300,
    description: "وی۶۰",
  },
  {
    category: "Manual Brew",
    englishName: "Pour Over",
    price: 300,
    description: "پور اور",
  },
  {
    category: "Manual Brew",
    englishName: "French Press",
    price: 300,
    description: "فرنچ پرس",
  },

  // Hot Chocolate & Milk
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Chocolate",
    price: 300,
    description: "هات چاکلت",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "White Chocolate",
    price: 320,
    description: "وایت چاکلت",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Masala Chai",
    price: 280,
    description: "ماسالا",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Milk",
    price: 180,
    description: "شیر گرم",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Vanilla",
    price: 250,
    description: "هات وانیلا",
  },

  // Iced Drinks
  {
    category: "Iced Drinks",
    englishName: "Iced Americano",
    price: 240,
    description: "آیس آمریکانو",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Latte",
    price: 300,
    description: "آیس لاته",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Mocha",
    price: 340,
    description: "آیس موکا",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Caramel Latte",
    price: 350,
    description: "آیس کارامل لاته",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced White Chocolate",
    price: 350,
    description: "آیس وایت چاکلت",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Coffee",
    price: 260,
    description: "آیس کافی",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Spanish Latte",
    price: 360,
    description: "آیس اسپانیایی لاته",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Pistachio Latte",
    price: 400,
    description: "آیس پسته لاته",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Matcha",
    price: 380,
    description: "آیس ماچا",
  },

  // Milkshakes
  {
    category: "Milkshakes",
    englishName: "Chocolate Milkshake",
    price: 340,
    description: "شیک شکلات",
  },
  {
    category: "Milkshakes",
    englishName: "Vanilla Milkshake",
    price: 330,
    description: "شیک وانیل",
  },
  {
    category: "Milkshakes",
    englishName: "Strawberry Milkshake",
    price: 340,
    description: "شیک توت‌فرنگی",
  },
  {
    category: "Milkshakes",
    englishName: "Nutella Milkshake",
    price: 390,
    description: "شیک نوتلا",
  },

  // Mocktails
  {
    category: "Mocktails",
    englishName: "On The Beach",
    price: 350,
    description: "آن د بیچ",
  },
  {
    category: "Mocktails",
    englishName: "Bella Sunset",
    price: 360,
    description: "بلا سانست",
  },
  {
    category: "Mocktails",
    englishName: "Classic Lemonade",
    price: 280,
    description: "لیموناد کلاسیک",
  },
  {
    category: "Mocktails",
    englishName: "Mint Lemonade",
    price: 290,
    description: "لیموناد نعنا",
  },
  {
    category: "Mocktails",
    englishName: "Blue Ocean",
    price: 360,
    description: "بلو اوشن",
  },

  // Tea & Herbal Infusions
  {
    category: "Tea & Herbal Infusions",
    englishName: "Black Tea",
    price: 150,
    description: "چای سیاه",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Green Tea",
    price: 180,
    description: "چای سبز",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Chamomile",
    price: 200,
    description: "دمنوش بابونه",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Mint Tea",
    price: 180,
    description: "دمنوش نعنا",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Cinnamon Tea",
    price: 180,
    description: "دمنوش دارچین",
  },
];

/**
 * Inserts menu products once their categories exist.
 * Existing products are not overwritten, so price changes made in the admin panel survive reseeding.
 */
export async function seedProducts(manager: EntityManager): Promise<void> {
  const categoryRepository = manager.getRepository(CategoryEntity);
  const productRepository = manager.getRepository(ProductEntity);

  const categoryNames = [
    ...new Set(products.map((product) => product.category)),
  ];
  const categories = await categoryRepository.findBy(
    categoryNames.map((englishName) => ({ englishName })),
  );
  const categoryByName = new Map(
    categories.map((category) => [category.englishName, category]),
  );

  for (const productData of products) {
    const category = categoryByName.get(productData.category);

    if (!category) {
      throw new Error(
        `Category "${productData.category}" is missing. Run seedCategories first.`,
      );
    }

    const exists = await productRepository.existsBy({
      englishName: productData.englishName,
      categoryId: category.id,
    });

    if (exists) continue;

    const product = productRepository.create({
      englishName: productData.englishName,
      price: productData.price,
      description: productData.description,
      image: null,
      isActive: true,
      categoryId: category.id,
    });

    await productRepository.save(product);
  }

  console.log("Products seeded.");
}

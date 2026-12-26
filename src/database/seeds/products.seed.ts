import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";
import { ProductEntity } from "../../modules/products/product.entity";

type ProductSeed = {
  category: string;
  name: string;
  price: number;
  description: string;
};

const products: ProductSeed[] = [
  // Espresso Bar
  {
    category: "Espresso Bar",
    name: "Espresso",
    price: 180,
    description: "اسپرسو",
  },
  {
    category: "Espresso Bar",
    name: "Double Espresso",
    price: 240,
    description: "اسپرسو دبل",
  },
  {
    category: "Espresso Bar",
    name: "Americano",
    price: 220,
    description: "آمریکانو",
  },
  {
    category: "Espresso Bar",
    name: "Cappuccino",
    price: 280,
    description: "کاپوچینو",
  },
  {
    category: "Espresso Bar",
    name: "Café Latte",
    price: 290,
    description: "کافه لاته",
  },
  {
    category: "Espresso Bar",
    name: "Flat White",
    price: 290,
    description: "فلت وایت",
  },
  {
    category: "Espresso Bar",
    name: "Macchiato",
    price: 230,
    description: "ماکیاتو",
  },
  {
    category: "Espresso Bar",
    name: "Cortado",
    price: 250,
    description: "کورتادو",
  },
  { category: "Espresso Bar", name: "Mocha", price: 320, description: "موکا" },
  {
    category: "Espresso Bar",
    name: "Caramel Macchiato",
    price: 340,
    description: "کارامل ماکیاتو",
  },
  {
    category: "Espresso Bar",
    name: "Espresso Con Panna",
    price: 250,
    description: "اسپرسو با خامه",
  },

  // Bella Coffee Selection
  {
    category: "Bella Coffee Selection",
    name: "100% Arabica",
    price: 300,
    description: "عربیکا صددرصد",
  },
  {
    category: "Bella Coffee Selection",
    name: "100% Robusta",
    price: 260,
    description: "روبوستا صددرصد",
  },
  {
    category: "Bella Coffee Selection",
    name: "Bella Blend 70/30",
    price: 280,
    description: "ترکیب قهوه ۷۰/۳۰",
  },
  {
    category: "Bella Coffee Selection",
    name: "Bella Blend 50/50",
    price: 270,
    description: "ترکیب قهوه ۵۰/۵۰",
  },
  {
    category: "Bella Coffee Selection",
    name: "Bella Blend 30/70",
    price: 260,
    description: "ترکیب قهوه ۳۰/۷۰",
  },

  // Latte Collection
  {
    category: "Latte Collection",
    name: "Latte",
    price: 290,
    description: "لاته",
  },
  {
    category: "Latte Collection",
    name: "Vanilla Latte",
    price: 320,
    description: "لاته وانیل",
  },
  {
    category: "Latte Collection",
    name: "Caramel Latte",
    price: 330,
    description: "لاته کارامل",
  },
  {
    category: "Latte Collection",
    name: "Hazelnut Latte",
    price: 330,
    description: "لاته فندق",
  },
  {
    category: "Latte Collection",
    name: "Spanish Latte",
    price: 340,
    description: "لاته اسپانیایی",
  },
  {
    category: "Latte Collection",
    name: "Cinnamon Latte",
    price: 320,
    description: "لاته دارچین",
  },
  {
    category: "Latte Collection",
    name: "Pistachio Latte",
    price: 380,
    description: "لاته پسته",
  },

  // Affogato & Coffee Soup
  {
    category: "Affogato & Coffee Soup",
    name: "Affogato",
    price: 320,
    description: "آفوگاتو",
  },
  {
    category: "Affogato & Coffee Soup",
    name: "Coffee Soup",
    price: 350,
    description: "سوپ قهوه",
  },

  // Manual Brew
  { category: "Manual Brew", name: "V60", price: 300, description: "وی۶۰" },
  {
    category: "Manual Brew",
    name: "Pour Over",
    price: 300,
    description: "پور اور",
  },
  {
    category: "Manual Brew",
    name: "French Press",
    price: 300,
    description: "فرنچ پرس",
  },

  // Hot Chocolate & Milk
  {
    category: "Hot Chocolate & Milk",
    name: "Hot Chocolate",
    price: 300,
    description: "هات چاکلت",
  },
  {
    category: "Hot Chocolate & Milk",
    name: "White Chocolate",
    price: 320,
    description: "وایت چاکلت",
  },
  {
    category: "Hot Chocolate & Milk",
    name: "Masala Chai",
    price: 280,
    description: "ماسالا",
  },
  {
    category: "Hot Chocolate & Milk",
    name: "Hot Milk",
    price: 180,
    description: "شیر گرم",
  },
  {
    category: "Hot Chocolate & Milk",
    name: "Hot Vanilla",
    price: 250,
    description: "هات وانیلا",
  },

  // Iced Drinks
  {
    category: "Iced Drinks",
    name: "Iced Americano",
    price: 240,
    description: "آیس آمریکانو",
  },
  {
    category: "Iced Drinks",
    name: "Iced Latte",
    price: 300,
    description: "آیس لاته",
  },
  {
    category: "Iced Drinks",
    name: "Iced Mocha",
    price: 340,
    description: "آیس موکا",
  },
  {
    category: "Iced Drinks",
    name: "Iced Caramel Latte",
    price: 350,
    description: "آیس کارامل لاته",
  },
  {
    category: "Iced Drinks",
    name: "Iced White Chocolate",
    price: 350,
    description: "آیس وایت چاکلت",
  },
  {
    category: "Iced Drinks",
    name: "Iced Coffee",
    price: 260,
    description: "آیس کافی",
  },
  {
    category: "Iced Drinks",
    name: "Iced Spanish Latte",
    price: 360,
    description: "آیس اسپانیایی لاته",
  },
  {
    category: "Iced Drinks",
    name: "Iced Pistachio Latte",
    price: 400,
    description: "آیس پسته لاته",
  },
  {
    category: "Iced Drinks",
    name: "Iced Matcha",
    price: 380,
    description: "آیس ماچا",
  },

  // Milkshakes
  {
    category: "Milkshakes",
    name: "Chocolate Milkshake",
    price: 340,
    description: "شیک شکلات",
  },
  {
    category: "Milkshakes",
    name: "Vanilla Milkshake",
    price: 330,
    description: "شیک وانیل",
  },
  {
    category: "Milkshakes",
    name: "Strawberry Milkshake",
    price: 340,
    description: "شیک توت‌فرنگی",
  },
  {
    category: "Milkshakes",
    name: "Nutella Milkshake",
    price: 390,
    description: "شیک نوتلا",
  },

  // Mocktails
  {
    category: "Mocktails",
    name: "On The Beach",
    price: 350,
    description: "آن د بیچ",
  },
  {
    category: "Mocktails",
    name: "Bella Sunset",
    price: 360,
    description: "بلا سانست",
  },
  {
    category: "Mocktails",
    name: "Classic Lemonade",
    price: 280,
    description: "لیموناد کلاسیک",
  },
  {
    category: "Mocktails",
    name: "Mint Lemonade",
    price: 290,
    description: "لیموناد نعنا",
  },
  {
    category: "Mocktails",
    name: "Blue Ocean",
    price: 360,
    description: "بلو اوشن",
  },

  // Tea & Herbal Infusions
  {
    category: "Tea & Herbal Infusions",
    name: "Black Tea",
    price: 150,
    description: "چای سیاه",
  },
  {
    category: "Tea & Herbal Infusions",
    name: "Green Tea",
    price: 180,
    description: "چای سبز",
  },
  {
    category: "Tea & Herbal Infusions",
    name: "Chamomile",
    price: 200,
    description: "دمنوش بابونه",
  },
  {
    category: "Tea & Herbal Infusions",
    name: "Mint Tea",
    price: 180,
    description: "دمنوش نعنا",
  },
  {
    category: "Tea & Herbal Infusions",
    name: "Cinnamon Tea",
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
      name: productData.name,
      categoryId: category.id,
    });

    if (exists) continue;

    const product = productRepository.create({
      name: productData.name,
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

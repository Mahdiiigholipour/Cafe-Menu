import { EntityManager } from "typeorm";
import { CategoryEntity } from "../../modules/categories/category.entity";
import { ProductEntity } from "../../modules/products/product.entity";

type ProductSeed = {
  category: string;
  englishName: string;
  persianName: string;
  price: number;
  description: string;
};

const products: ProductSeed[] = [
  // Espresso Bar
  {
    category: "Espresso Bar",
    englishName: "Espresso",
    persianName: "اسپرسو",
    price: 180,
    description: "قهوه غلیظ با عصاره‌گیری کوتاه.",
  },
  {
    category: "Espresso Bar",
    englishName: "Double Espresso",
    persianName: "اسپرسو دبل",
    price: 240,
    description: "دو شات اسپرسو با طعمی قوی‌تر.",
  },
  {
    category: "Espresso Bar",
    englishName: "Americano",
    persianName: "آمریکانو",
    price: 220,
    description: "اسپرسو رقیق‌شده با آب داغ.",
  },
  {
    category: "Espresso Bar",
    englishName: "Cappuccino",
    persianName: "کاپوچینو",
    price: 280,
    description: "ترکیب اسپرسو، شیر بخار داده‌شده و فوم شیر.",
  },
  {
    category: "Espresso Bar",
    englishName: "Café Latte",
    persianName: "کافه لاته",
    price: 290,
    description: "اسپرسو با شیر بخار داده‌شده و فوم لطیف.",
  },
  {
    category: "Espresso Bar",
    englishName: "Flat White",
    persianName: "فلت وایت",
    price: 290,
    description: "اسپرسو با شیر مخملی و فوم نازک.",
  },
  {
    category: "Espresso Bar",
    englishName: "Macchiato",
    persianName: "ماکیاتو",
    price: 230,
    description: "اسپرسو با مقدار کمی فوم شیر.",
  },
  {
    category: "Espresso Bar",
    englishName: "Cortado",
    persianName: "کورتادو",
    price: 250,
    description: "ترکیب متعادل اسپرسو و شیر گرم.",
  },
  {
    category: "Espresso Bar",
    englishName: "Mocha",
    persianName: "موکا",
    price: 320,
    description: "ترکیب اسپرسو، شیر و شکلات.",
  },
  {
    category: "Espresso Bar",
    englishName: "Caramel Macchiato",
    persianName: "کارامل ماکیاتو",
    price: 340,
    description: "نوشیدنی شیری با اسپرسو و طعم کارامل.",
  },
  {
    category: "Espresso Bar",
    englishName: "Espresso Con Panna",
    persianName: "اسپرسو کن پانا",
    price: 250,
    description: "اسپرسو با لایه‌ای از خامه.",
  },

  // Bella Coffee Selection
  {
    category: "Bella Coffee Selection",
    englishName: "100% Arabica",
    persianName: "عربیکا صددرصد",
    price: 300,
    description: "قهوه‌ای معطر با اسیدیته ملایم و طعمی متنوع.",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "100% Robusta",
    persianName: "روبوستا صددرصد",
    price: 260,
    description: "قهوه‌ای قوی با کافئین بالا و کرمای بیشتر.",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 70/30",
    persianName: "ترکیب بلا ۷۰/۳۰",
    price: 280,
    description: "ترکیب اختصاصی دانه‌های عربیکا و روبوستا.",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 50/50",
    persianName: "ترکیب بلا ۵۰/۵۰",
    price: 270,
    description: "ترکیب متعادل عربیکا و روبوستا.",
  },
  {
    category: "Bella Coffee Selection",
    englishName: "Bella Blend 30/70",
    persianName: "ترکیب بلا ۳۰/۷۰",
    price: 260,
    description: "ترکیبی قوی‌تر با سهم بیشتر روبوستا.",
  },

  // Latte Collection
  {
    category: "Latte Collection",
    englishName: "Latte",
    persianName: "لاته",
    price: 290,
    description: "اسپرسو با شیر گرم و فوم لطیف.",
  },
  {
    category: "Latte Collection",
    englishName: "Vanilla Latte",
    persianName: "لاته وانیل",
    price: 320,
    description: "لاته با عطر و طعم شیرین وانیل.",
  },
  {
    category: "Latte Collection",
    englishName: "Caramel Latte",
    persianName: "لاته کارامل",
    price: 330,
    description: "لاته با طعم شیرین و دلپذیر کارامل.",
  },
  {
    category: "Latte Collection",
    englishName: "Hazelnut Latte",
    persianName: "لاته فندق",
    price: 330,
    description: "لاته با عطر و طعم فندق.",
  },
  {
    category: "Latte Collection",
    englishName: "Spanish Latte",
    persianName: "لاته اسپانیایی",
    price: 340,
    description: "لاته شیرین با ترکیب اسپرسو و شیر غلیظ.",
  },
  {
    category: "Latte Collection",
    englishName: "Cinnamon Latte",
    persianName: "لاته دارچین",
    price: 320,
    description: "لاته با عطر گرم و دلنشین دارچین.",
  },
  {
    category: "Latte Collection",
    englishName: "Pistachio Latte",
    persianName: "لاته پسته",
    price: 380,
    description: "لاته با طعم خاص و کرمی پسته.",
  },

  // Affogato & Coffee Soup
  {
    category: "Affogato & Coffee Soup",
    englishName: "Affogato",
    persianName: "آفوگاتو",
    price: 320,
    description: "بستنی وانیلی همراه با اسپرسوی داغ.",
  },
  {
    category: "Affogato & Coffee Soup",
    englishName: "Coffee Soup",
    persianName: "سوپ قهوه",
    price: 350,
    description: "دسر گرم و خامه‌ای با پایه قهوه.",
  },

  // Manual Brew
  {
    category: "Manual Brew",
    englishName: "V60",
    persianName: "وی ۶۰",
    price: 300,
    description: "قهوه دمی با طعمی شفاف و عطر برجسته.",
  },
  {
    category: "Manual Brew",
    englishName: "Pour Over",
    persianName: "پور اور",
    price: 300,
    description: "قهوه تهیه‌شده با روش دم‌آوری دستی.",
  },
  {
    category: "Manual Brew",
    englishName: "French Press",
    persianName: "فرنچ پرس",
    price: 300,
    description: "قهوه دمی با بافت غنی و بدنه قوی.",
  },

  // Hot Chocolate & Milk
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Chocolate",
    persianName: "هات چاکلت",
    price: 300,
    description: "نوشیدنی گرم با طعم غنی شکلات.",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "White Chocolate",
    persianName: "وایت چاکلت",
    price: 320,
    description: "نوشیدنی گرم و شیرین با شکلات سفید.",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Masala Chai",
    persianName: "چای ماسالا",
    price: 280,
    description: "چای هندی با شیر و ادویه‌های معطر.",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Milk",
    persianName: "شیر گرم",
    price: 180,
    description: "شیر گرم و لطیف.",
  },
  {
    category: "Hot Chocolate & Milk",
    englishName: "Hot Vanilla",
    persianName: "هات وانیلا",
    price: 250,
    description: "نوشیدنی گرم شیری با طعم وانیل.",
  },

  // Iced Drinks
  {
    category: "Iced Drinks",
    englishName: "Iced Americano",
    persianName: "آیس آمریکانو",
    price: 240,
    description: "اسپرسو، آب و یخ با طعمی خنک.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Latte",
    persianName: "آیس لاته",
    price: 300,
    description: "ترکیب اسپرسو، شیر سرد و یخ.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Mocha",
    persianName: "آیس موکا",
    price: 340,
    description: "ترکیب خنک اسپرسو، شیر و شکلات.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Caramel Latte",
    persianName: "آیس کارامل لاته",
    price: 350,
    description: "لاته سرد با طعم شیرین کارامل.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced White Chocolate",
    persianName: "آیس وایت چاکلت",
    price: 350,
    description: "نوشیدنی سرد شیری با شکلات سفید.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Coffee",
    persianName: "آیس کافی",
    price: 260,
    description: "قهوه خنک همراه با یخ.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Spanish Latte",
    persianName: "آیس لاته اسپانیایی",
    price: 360,
    description: "لاته سرد با شیر غلیظ و طعم شیرین.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Pistachio Latte",
    persianName: "آیس لاته پسته",
    price: 400,
    description: "لاته سرد با طعم کرمی پسته.",
  },
  {
    category: "Iced Drinks",
    englishName: "Iced Matcha",
    persianName: "آیس ماچا",
    price: 380,
    description: "چای سبز ماچا با شیر سرد و یخ.",
  },

  // Milkshakes
  {
    category: "Milkshakes",
    englishName: "Chocolate Milkshake",
    persianName: "شیک شکلات",
    price: 340,
    description: "شیر و بستنی با طعم شکلات.",
  },
  {
    category: "Milkshakes",
    englishName: "Vanilla Milkshake",
    persianName: "شیک وانیل",
    price: 330,
    description: "شیر و بستنی با عطر وانیل.",
  },
  {
    category: "Milkshakes",
    englishName: "Strawberry Milkshake",
    persianName: "شیک توت‌فرنگی",
    price: 340,
    description: "شیر و بستنی با طعم توت‌فرنگی.",
  },
  {
    category: "Milkshakes",
    englishName: "Nutella Milkshake",
    persianName: "شیک نوتلا",
    price: 390,
    description: "شیر و بستنی با طعم شکلات فندقی.",
  },

  // Mocktails
  {
    category: "Mocktails",
    englishName: "On The Beach",
    persianName: "آن د بیچ",
    price: 350,
    description: "ماکتل میوه‌ای با طعمی شیرین و استوایی.",
  },
  {
    category: "Mocktails",
    englishName: "Bella Sunset",
    persianName: "بلا سانست",
    price: 360,
    description: "ماکتل اختصاصی با ترکیب طعم‌های میوه‌ای.",
  },
  {
    category: "Mocktails",
    englishName: "Classic Lemonade",
    persianName: "لیموناد کلاسیک",
    price: 280,
    description: "ترکیب لیموترش، آب و شیرینی ملایم.",
  },
  {
    category: "Mocktails",
    englishName: "Mint Lemonade",
    persianName: "لیموناد نعنا",
    price: 290,
    description: "لیموناد خنک با عطر تازه نعنا.",
  },
  {
    category: "Mocktails",
    englishName: "Blue Ocean",
    persianName: "بلو اوشن",
    price: 360,
    description: "ماکتل خنک با رنگ آبی و طعم مرکباتی.",
  },

  // Tea & Herbal Infusions
  {
    category: "Tea & Herbal Infusions",
    englishName: "Black Tea",
    persianName: "چای سیاه",
    price: 150,
    description: "چای سیاه دم‌کشیده با عطر اصیل.",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Green Tea",
    persianName: "چای سبز",
    price: 180,
    description: "چای سبز با طعمی ملایم و گیاهی.",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Chamomile",
    persianName: "دمنوش بابونه",
    price: 200,
    description: "دمنوش گیاهی با عطر ملایم بابونه.",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Mint Tea",
    persianName: "دمنوش نعنا",
    price: 180,
    description: "دمنوش معطر با طعم تازه نعنا.",
  },
  {
    category: "Tea & Herbal Infusions",
    englishName: "Cinnamon Tea",
    persianName: "دمنوش دارچین",
    price: 180,
    description: "دمنوش گرم و معطر با طعم دارچین.",
  },
];

/**
 * Inserts menu products once their categories exist.
 * Existing products are not overwritten, so manual admin changes are preserved.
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
      persianName: productData.persianName,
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

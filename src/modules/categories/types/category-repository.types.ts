import { CategoryEntity } from "../category.entity";

export type CreateCategoryDataType = Pick<
  CategoryEntity,
  "englishName" | "persianName" | "description"
>;

export type UpdateCategoryDataType = Partial<
  Pick<
    CategoryEntity,
    "englishName" | "persianName" | "description" | "isActive"
  >
>;

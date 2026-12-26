import z from "zod";
import { ValidationMessages } from "../../common/constants/validation.messages";

export const CreateCategorySchema = z
  .object({
    englishName: z.string().trim().min(2).max(100),
    persianName: z.string().trim().min(2).max(100).nullable().default(null),
    description: z.string().trim().max(255).nullable().default(null),
  })
  .strict();

export const FilterCategoriesSchema = z.object({
  isActive: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
});

export const UpdateCategorySchema = z
  .object({
    englishName: z.string().trim().min(2).max(100).optional(),
    persianName: z.string().trim().min(2).max(100).optional(),
    description: z.string().trim().max(255).nullable().optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    ValidationMessages.AT_LEAST_ONE_FIELD,
  );

export type CreateCategoryDto = z.output<typeof CreateCategorySchema>;
export type FilterCategoriesDto = z.output<typeof FilterCategoriesSchema>;
export type UpdateCategoryDto = z.output<typeof UpdateCategorySchema>;

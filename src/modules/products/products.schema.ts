import z from "zod";
import { ValidationMessages } from "../../common/constants/validation.messages";

export const CreateProductSchema = z
  .object({
    englishName: z.string().trim().min(2).max(100),
    persianName: z.string().trim().min(2).max(100).nullable().default(null),
    price: z.number().int().positive(),
    categoryId: z.string().uuid(),
    description: z.string().trim().max(500).nullable().default(null),
  })
  .strict();

export const FilterProductSchema = z.object({
  categoryId: z.string().uuid().optional(),
  isActive: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  search: z.string().trim().min(1).optional(),
});

export const UpdateProductSchema = z
  .object({
    englishName: z.string().trim().min(2).max(100).optional(),
    persianName: z.string().trim().min(2).max(100).optional(),
    price: z.number().int().positive().optional(),
    categoryId: z.string().uuid().optional(),
    description: z.string().trim().max(500).nullable().optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    ValidationMessages.AT_LEAST_ONE_FIELD,
  );

export type CreateProductDto = z.output<typeof CreateProductSchema>;
export type FilterProductDto = z.output<typeof FilterProductSchema>;
export type UpdateProductDto = z.output<typeof UpdateProductSchema>;

import z from "zod";
import { ValidationMessages } from "../../../common/constants/validation.messages";

export const CreateGalleryImageSchema = z
  .object({
    alt: z.string().trim().max(100).optional(),
  })
  .strict();

export const UpdateGalleryImageSchema = z
  .object({
    alt: z.string().trim().max(100).nullable().optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: ValidationMessages.AT_LEAST_ONE_FIELD,
  });

export const ReorderGalleryImagesSchema = z
  .object({
    imageIds: z.array(z.string().uuid({ version: "v4" })).min(1),
  })
  .strict()
  .refine((data) => new Set(data.imageIds).size === data.imageIds.length, {
    message: "Duplicate image IDs are not allowed.",
  });

export type CreateGalleryImageDto = z.output<typeof CreateGalleryImageSchema>;

export type UpdateGalleryImageDto = z.output<typeof UpdateGalleryImageSchema>;

export type ReorderGalleryImagesDto = z.output<
  typeof ReorderGalleryImagesSchema
>;

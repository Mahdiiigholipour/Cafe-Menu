import z from "zod";
import { ValidationMessages } from "../../../common/constants/validation.messages";

const TimeSchema = z
  .string()
  .trim()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const UpdateCafeSettingsSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),

    englishName: z.string().trim().min(2).max(100).optional(),

    address: z.string().trim().min(1).max(500).optional(),

    phone: z.string().trim().min(1).max(20).optional(),

    slogan: z.string().trim().min(1).max(250).optional(),

    instagramLink: z.string().trim().url().max(150).optional(),

    openingTime: TimeSchema.optional(),

    closingTime: TimeSchema.optional(),

    logo: z.string().trim().min(1).max(100).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: ValidationMessages.AT_LEAST_ONE_FIELD,
  });

export type UpdateCafeSettingsDto = z.output<typeof UpdateCafeSettingsSchema>;

import z from "zod";
import { ValidationMessages } from "../../common/constants/validation.messages";

export const UpdateSettingsSchema = z
  .object({
    cafeName: z.string().trim().min(2).max(100),
  })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: ValidationMessages.AT_LEAST_ONE_FIELD,
  });

export type UpdateSettingsDto = z.output<typeof UpdateSettingsSchema>;

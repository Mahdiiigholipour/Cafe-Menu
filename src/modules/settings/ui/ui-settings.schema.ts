import z from "zod";
import { ValidationMessages } from "../../../common/constants/validation.messages";

export const UpdateUiSettingsSchema = z
  .object({
    galleryEnabled: z.boolean().optional(),
    aboutEnabled: z.boolean().optional(),
    reservationEnabled: z.boolean().optional(),
    faqEnabled: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: ValidationMessages.AT_LEAST_ONE_FIELD,
  });

export type UpdateUiSettingsDto = z.output<typeof UpdateUiSettingsSchema>;

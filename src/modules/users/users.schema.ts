import z from "zod";

const PasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Password must not exceed 72 bytes.",
  );

const UsernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Username must be at least 3 characters.")
  .max(50, "Username must not exceed 50 characters.")
  .regex(
    /^[a-z0-9_]+$/,
    "Username can only contain lowercase letters, numbers and underscores.",
  );

export const CreateUserSchema = z
  .object({
    username: UsernameSchema,
    password: PasswordSchema,
    isActive: z.boolean().optional(),
  })
  .strict();

export type CreateUserDto = z.output<typeof CreateUserSchema>;

export const UpdateUserSchema = z
  .object({
    username: UsernameSchema.optional(),
    password: PasswordSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided.",
  );

export type UpdateUserDto = z.output<typeof UpdateUserSchema>;

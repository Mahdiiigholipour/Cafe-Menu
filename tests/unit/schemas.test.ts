import { describe, expect, it } from "vitest";
import { LoginSchema } from "../../src/modules/auth/schemas/login.schema";
import {
  CreateCategorySchema,
  FilterCategoriesSchema,
  UpdateCategorySchema,
} from "../../src/modules/categories/categories.schema";
import {
  CreateProductSchema,
  FilterProductSchema,
  UpdateProductSchema,
} from "../../src/modules/products/products.schema";
import {
  CreateUserSchema,
  UpdateUserSchema,
} from "../../src/modules/users/users.schema";

describe("request schemas", () => {
  it("normalizes login username and rejects invalid credentials shape", () => {
    expect(
      LoginSchema.safeParse({ username: " admin ", password: "password123" })
        .success,
    ).toBe(true);
    expect(LoginSchema.safeParse({ username: "", password: "" }).success).toBe(
      false,
    );
  });

  it("applies category defaults and validates category updates", () => {
    expect(
      CreateCategorySchema.parse({ englishName: " Coffee " }),
    ).toMatchObject({
      englishName: "Coffee",
      persianName: null,
      description: null,
    });
    expect(UpdateCategorySchema.safeParse({}).success).toBe(false);
    expect(UpdateCategorySchema.safeParse({ unexpected: true }).success).toBe(
      false,
    );
  });

  it("transforms category active query strings to booleans", () => {
    expect(FilterCategoriesSchema.parse({ isActive: "false" })).toEqual({
      isActive: false,
    });
    expect(FilterCategoriesSchema.parse({ isActive: "true" })).toEqual({
      isActive: true,
    });
    expect(FilterCategoriesSchema.safeParse({ isActive: "yes" }).success).toBe(
      false,
    );
  });

  it("validates product prices, category IDs, filters and non-empty updates", () => {
    const categoryId = "9c2c5e1d-1a0a-4e16-9a9d-4c0b9a2c7d11";
    expect(
      CreateProductSchema.safeParse({
        englishName: "Latte",
        price: 180,
        categoryId,
      }).success,
    ).toBe(true);
    expect(
      CreateProductSchema.safeParse({
        englishName: "Latte",
        price: 0,
        categoryId,
      }).success,
    ).toBe(false);
    expect(
      FilterProductSchema.parse({ isActive: "false", search: " latte " }),
    ).toEqual({ isActive: false, search: "latte" });
    expect(UpdateProductSchema.safeParse({}).success).toBe(false);
  });

  it("normalizes usernames and enforces password byte limits", () => {
    expect(
      CreateUserSchema.parse({ username: " ADMIN_1 ", password: "password123" })
        .username,
    ).toBe("admin_1");
    expect(
      CreateUserSchema.safeParse({ username: "ab", password: "password123" })
        .success,
    ).toBe(false);
    expect(
      CreateUserSchema.safeParse({
        username: "valid_user",
        password: "x".repeat(73),
      }).success,
    ).toBe(false);
    expect(UpdateUserSchema.safeParse({}).success).toBe(false);
  });
});

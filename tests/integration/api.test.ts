import "reflect-metadata";
import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import app, { registerErrorHandlers } from "../../src/app";
import { hashPassword } from "../../src/common/utils/password.util";
import { AppDataSource } from "../../src/database/data-source";
import { CategoryEntity } from "../../src/modules/categories/category.entity";
import { ProductEntity } from "../../src/modules/products/product.entity";
import { SettingsEntity } from "../../src/modules/settings/settings.entity";
import { UserEntity } from "../../src/modules/users/entities/user.entity";

describe("HTTP API integration", () => {
  let accessToken: string;

  beforeAll(async () => {
    await AppDataSource.initialize();
    await AppDataSource.runMigrations();
    registerErrorHandlers();
  });

  beforeEach(async () => {
    await AppDataSource.getRepository(ProductEntity).clear();
    await AppDataSource.getRepository(CategoryEntity).clear();
    await AppDataSource.getRepository(UserEntity).clear();
    await AppDataSource.getRepository(SettingsEntity).clear();

    const password = await hashPassword("admin-password");
    await AppDataSource.getRepository(UserEntity).save(
      AppDataSource.getRepository(UserEntity).create({
        username: "test_admin",
        password,
        isActive: true,
      }),
    );

    const login = await request(app)
      .post("/api/auth/login")
      .send({ username: "test_admin", password: "admin-password" });

    expect(login.status).toBe(200);
    accessToken = login.body.data.accessToken;
  });

  afterAll(async () => {
    if (AppDataSource.isInitialized) await AppDataSource.destroy();
  });

  it("serves the health endpoint", async () => {
    await request(app)
      .get("/health")
      .expect(200)
      .expect(({ body }) => {
        expect(body).toEqual({ status: "ok" });
      });
  });

  it("rejects protected endpoints without a bearer token", async () => {
    await request(app).get("/api/users").expect(401);
  });

  it("logs in and does not expose password hashes", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ username: "test_admin", password: "admin-password" })
      .expect(200);

    expect(response.body.data.accessToken).toEqual(expect.any(String));
    expect(response.body.data.user).toMatchObject({ username: "test_admin" });
    expect(response.body.data.user).not.toHaveProperty("password");
  });

  it("creates and lists categories through the HTTP and database layers", async () => {
    const created = await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ name: "Coffee" })
      .expect(201);

    expect(created.body.data).toMatchObject({
      name: "Coffee",
      description: null,
    });
    await request(app)
      .get("/api/categories")
      .expect(200)
      .expect(({ body }) => {
        expect(body.data).toHaveLength(1);
        expect(body.data[0].name).toBe("Coffee");
      });
  });

  it("creates products only for an existing category and supports public search", async () => {
    const category = await AppDataSource.getRepository(CategoryEntity).save(
      AppDataSource.getRepository(CategoryEntity).create({
        englishName: "Coffee",
        description: null,
        isActive: true,
      }),
    );

    await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ name: "Latte", price: 180, categoryId: category.id })
      .expect(201);

    await request(app)
      .get("/api/products?search=latte")
      .expect(200)
      .expect(({ body }) => {
        expect(body.data).toHaveLength(1);
        expect(body.data[0]).toMatchObject({
          name: "Latte",
          price: 180,
          category: { name: "Coffee" },
        });
      });
  });

  it("creates, updates and deletes staff users without exposing credentials", async () => {
    const created = await request(app)
      .post("/api/users")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ username: "staff_one", password: "staff-password" })
      .expect(201);

    expect(created.body.data).not.toHaveProperty("password");

    await request(app)
      .patch(`/api/users/${created.body.data.id}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ isActive: false })
      .expect(200);

    await request(app)
      .delete(`/api/users/${created.body.data.id}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .expect(204);
  });

  it("reads and updates cafe settings", async () => {
    await AppDataSource.getRepository(SettingsEntity).save(
      AppDataSource.getRepository(SettingsEntity).create({
        cafeName: "Cafe One",
      }),
    );

    await request(app)
      .get("/api/settings")
      .set("Authorization", `Bearer ${accessToken}`)
      .expect(200)
      .expect(({ body }) => expect(body.data.cafeName).toBe("Cafe One"));

    await request(app)
      .patch("/api/settings")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ cafeName: "Cafe Two" })
      .expect(200)
      .expect(({ body }) => expect(body.data.cafeName).toBe("Cafe Two"));
  });

  it("returns a structured 404 response for unknown routes", async () => {
    await request(app)
      .get("/api/does-not-exist")
      .expect(404)
      .expect(({ body }) => {
        expect(body.success).toBe(false);
        expect(body.error.code).toBeTruthy();
      });
  });
});

import { MigrationInterface, QueryRunner } from "typeorm";

export class SplitProductName1798271073492 implements MigrationInterface {
  name = "SplitProductName1798271073492";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "temporary_products" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "price" integer NOT NULL, "description" varchar(500), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "category_id" varchar(36) NOT NULL, CONSTRAINT "FK_9a5f6868c96e0069e699f33e124" FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_products"("id", "created_at", "updated_at", "price", "description", "image", "is_active", "category_id") SELECT "id", "created_at", "updated_at", "price", "description", "image", "is_active", "category_id" FROM "products"`,
    );
    await queryRunner.query(`DROP TABLE "products"`);
    await queryRunner.query(
      `ALTER TABLE "temporary_products" RENAME TO "products"`,
    );
    await queryRunner.query(
      `CREATE TABLE "temporary_products" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "price" integer NOT NULL, "description" varchar(500), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "category_id" varchar(36) NOT NULL, "english_name" varchar(100), "persian_name" varchar(100), CONSTRAINT "FK_9a5f6868c96e0069e699f33e124" FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_products"("id", "created_at", "updated_at", "price", "description", "image", "is_active", "category_id") SELECT "id", "created_at", "updated_at", "price", "description", "image", "is_active", "category_id" FROM "products"`,
    );
    await queryRunner.query(`DROP TABLE "products"`);
    await queryRunner.query(
      `ALTER TABLE "temporary_products" RENAME TO "products"`,
    );
    await queryRunner.query(
      `CREATE TABLE "temporary_users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), "role" varchar CHECK( "role" IN ('super_admin','admin') ) NOT NULL DEFAULT ('admin'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_users"("id", "created_at", "updated_at", "username", "password", "is_active", "role") SELECT "id", "created_at", "updated_at", "username", "password", "is_active", "role" FROM "users"`,
    );
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
  ALTER TABLE "products"
  RENAME TO "temporary_products"
`);

    await queryRunner.query(`
  CREATE TABLE "products" (
    "id" varchar PRIMARY KEY NOT NULL,
    "created_at" datetime NOT NULL DEFAULT (datetime('now')),
    "updated_at" datetime NOT NULL DEFAULT (datetime('now')),
    "name" varchar(100) NOT NULL,
    "price" integer NOT NULL,
    "description" varchar(500),
    "image" varchar(255),
    "is_active" boolean NOT NULL DEFAULT (1),
    "category_id" varchar(36) NOT NULL,
    CONSTRAINT "FK_9a5f6868c96e0069e699f33e124"
      FOREIGN KEY ("category_id")
      REFERENCES "categories" ("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION
  )
`);

    await queryRunner.query(`
  INSERT INTO "products" (
    "id",
    "created_at",
    "updated_at",
    "name",
    "price",
    "description",
    "image",
    "is_active",
    "category_id"
  )
  SELECT
    "id",
    "created_at",
    "updated_at",
    COALESCE("english_name", ''),
    "price",
    "description",
    "image",
    "is_active",
    "category_id"
  FROM "temporary_products"
`);

    await queryRunner.query(`
  DROP TABLE "temporary_products"
`);
  }
}

import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1796814548660 implements MigrationInterface {
    name = 'InitSchema1796814548660'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "products" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "price" integer NOT NULL, "description" varchar(500), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "category_id" varchar(36) NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "categories" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "description" varchar(255), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1))`);
        await queryRunner.query(`CREATE TABLE "settings" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "cafe_name" varchar(100) NOT NULL, "logo" varchar(255), "opening_time" time NOT NULL, "closing_time" time NOT NULL, "tax_percent" tinyint NOT NULL DEFAULT (0), "service_percent" tinyint NOT NULL DEFAULT (0))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`CREATE TABLE "temporary_products" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "price" integer NOT NULL, "description" varchar(500), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "category_id" varchar(36) NOT NULL, CONSTRAINT "FK_9a5f6868c96e0069e699f33e124" FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_products"("id", "created_at", "updated_at", "name", "price", "description", "image", "is_active", "category_id") SELECT "id", "created_at", "updated_at", "name", "price", "description", "image", "is_active", "category_id" FROM "products"`);
        await queryRunner.query(`DROP TABLE "products"`);
        await queryRunner.query(`ALTER TABLE "temporary_products" RENAME TO "products"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" RENAME TO "temporary_products"`);
        await queryRunner.query(`CREATE TABLE "products" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "price" integer NOT NULL, "description" varchar(500), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "category_id" varchar(36) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "products"("id", "created_at", "updated_at", "name", "price", "description", "image", "is_active", "category_id") SELECT "id", "created_at", "updated_at", "name", "price", "description", "image", "is_active", "category_id" FROM "temporary_products"`);
        await queryRunner.query(`DROP TABLE "temporary_products"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "settings"`);
        await queryRunner.query(`DROP TABLE "categories"`);
        await queryRunner.query(`DROP TABLE "products"`);
    }

}

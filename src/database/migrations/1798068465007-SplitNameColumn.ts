import { MigrationInterface, QueryRunner } from "typeorm";

export class SplitNameColumn1798068465007 implements MigrationInterface {
    name = 'SplitNameColumn1798068465007'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_categories" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "description" varchar(255), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1))`);
        await queryRunner.query(`INSERT INTO "temporary_categories"("id", "created_at", "updated_at", "description", "image", "is_active") SELECT "id", "created_at", "updated_at", "description", "image", "is_active" FROM "categories"`);
        await queryRunner.query(`DROP TABLE "categories"`);
        await queryRunner.query(`ALTER TABLE "temporary_categories" RENAME TO "categories"`);
        await queryRunner.query(`CREATE TABLE "temporary_categories" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "description" varchar(255), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1), "english_name" varchar(100) NOT NULL DEFAULT (''), "persian_name" varchar(100))`);
        await queryRunner.query(`INSERT INTO "temporary_categories"("id", "created_at", "updated_at", "description", "image", "is_active") SELECT "id", "created_at", "updated_at", "description", "image", "is_active" FROM "categories"`);
        await queryRunner.query(`DROP TABLE "categories"`);
        await queryRunner.query(`ALTER TABLE "temporary_categories" RENAME TO "categories"`);
        await queryRunner.query(`CREATE TABLE "temporary_users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), "role" varchar CHECK( "role" IN ('super_admin','admin') ) NOT NULL DEFAULT ('admin'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "temporary_users"("id", "created_at", "updated_at", "username", "password", "is_active", "role") SELECT "id", "created_at", "updated_at", "username", "password", "is_active", "role" FROM "users"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" RENAME TO "temporary_users"`);
        await queryRunner.query(`CREATE TABLE "users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), "role" varchar CHECK( "role" IN ('super_admin','admin') ) NOT NULL DEFAULT ('admin'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "users"("id", "created_at", "updated_at", "username", "password", "is_active", "role") SELECT "id", "created_at", "updated_at", "username", "password", "is_active", "role" FROM "temporary_users"`);
        await queryRunner.query(`DROP TABLE "temporary_users"`);
        await queryRunner.query(`ALTER TABLE "categories" RENAME TO "temporary_categories"`);
        await queryRunner.query(`CREATE TABLE "categories" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "description" varchar(255), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1))`);
        await queryRunner.query(`INSERT INTO "categories"("id", "created_at", "updated_at", "description", "image", "is_active") SELECT "id", "created_at", "updated_at", "description", "image", "is_active" FROM "temporary_categories"`);
        await queryRunner.query(`DROP TABLE "temporary_categories"`);
        await queryRunner.query(`ALTER TABLE "categories" RENAME TO "temporary_categories"`);
        await queryRunner.query(`CREATE TABLE "categories" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "description" varchar(255), "image" varchar(255), "is_active" boolean NOT NULL DEFAULT (1))`);
        await queryRunner.query(`INSERT INTO "categories"("id", "created_at", "updated_at", "description", "image", "is_active") SELECT "id", "created_at", "updated_at", "description", "image", "is_active" FROM "temporary_categories"`);
        await queryRunner.query(`DROP TABLE "temporary_categories"`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRoleToUsers1798063084052 implements MigrationInterface {
    name = 'AddRoleToUsers1798063084052'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), "role" varchar CHECK( "role" IN ('super_admin','admin') ) NOT NULL DEFAULT ('admin'), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "temporary_users"("id", "created_at", "updated_at", "username", "password", "is_active") SELECT "id", "created_at", "updated_at", "username", "password", "is_active" FROM "users"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`ALTER TABLE "temporary_users" RENAME TO "users"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" RENAME TO "temporary_users"`);
        await queryRunner.query(`CREATE TABLE "users" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "username" varchar(50) NOT NULL, "password" varchar(255) NOT NULL, "is_active" boolean NOT NULL DEFAULT (1), CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"))`);
        await queryRunner.query(`INSERT INTO "users"("id", "created_at", "updated_at", "username", "password", "is_active") SELECT "id", "created_at", "updated_at", "username", "password", "is_active" FROM "temporary_users"`);
        await queryRunner.query(`DROP TABLE "temporary_users"`);
    }

}

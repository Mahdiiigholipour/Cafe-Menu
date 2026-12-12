import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveUnusedFieldsFromSettings1797074887410 implements MigrationInterface {
    name = 'RemoveUnusedFieldsFromSettings1797074887410'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_settings" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "cafe_name" varchar(100) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_settings"("id", "created_at", "updated_at", "cafe_name") SELECT "id", "created_at", "updated_at", "cafe_name" FROM "settings"`);
        await queryRunner.query(`DROP TABLE "settings"`);
        await queryRunner.query(`ALTER TABLE "temporary_settings" RENAME TO "settings"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "settings" RENAME TO "temporary_settings"`);
        await queryRunner.query(`CREATE TABLE "settings" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "cafe_name" varchar(100) NOT NULL, "logo" varchar(255), "opening_time" time NOT NULL, "closing_time" time NOT NULL, "tax_percent" tinyint NOT NULL DEFAULT (0), "service_percent" tinyint NOT NULL DEFAULT (0))`);
        await queryRunner.query(`INSERT INTO "settings"("id", "created_at", "updated_at", "cafe_name") SELECT "id", "created_at", "updated_at", "cafe_name" FROM "temporary_settings"`);
        await queryRunner.query(`DROP TABLE "temporary_settings"`);
    }

}

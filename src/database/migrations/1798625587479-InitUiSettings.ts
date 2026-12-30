import { MigrationInterface, QueryRunner } from "typeorm";

export class InitUiSettings1798625587479 implements MigrationInterface {
  name = "InitUiSettings1798625587479";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "ui_settings" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "gallery_enabled" boolean NOT NULL DEFAULT (1), "about_enabled" boolean NOT NULL DEFAULT (1), "faq_enabled" boolean NOT NULL DEFAULT (1), "reservation_enabled" boolean NOT NULL DEFAULT (1))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "ui_settings"`);
  }
}

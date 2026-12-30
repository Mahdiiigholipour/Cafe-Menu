import { MigrationInterface, QueryRunner } from "typeorm";

export class InitCafeSettings1798443804467 implements MigrationInterface {
  name = "InitCafeSettings1798443804467";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "cafe_settings" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "name" varchar(100) NOT NULL, "english_name" varchar(100) NOT NULL, "address" varchar(500) NOT NULL, "phone" varchar(20), "slogan" varchar(250), "instagram_link" varchar(150), "opening_time" varchar(5) NOT NULL, "closing_time" varchar(5) NOT NULL, "logo" varchar(100))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "cafe_settings"`);
  }
}

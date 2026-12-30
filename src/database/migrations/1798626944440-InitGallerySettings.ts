import { MigrationInterface, QueryRunner } from "typeorm";

export class InitGallerySettings1798626944440 implements MigrationInterface {
  name = "InitGallerySettings1798626944440";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "gallery_images" ("id" varchar PRIMARY KEY NOT NULL, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "image" varchar(150) NOT NULL, "alt" varchar(100), "sort_order" integer NOT NULL DEFAULT (0), "is_active" boolean NOT NULL DEFAULT (1))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "gallery_images"`);
  }
}

import { DataSourceOptions } from "typeorm";
import { DataSource } from "typeorm/browser";
import env from "../../src/config/env";
import { CategoryEntity } from "../../src/modules/categories/category.entity";
import { ProductEntity } from "../../src/modules/products/product.entity";
import { SettingsEntity } from "../../src/modules/settings/settings.entity";
import { UserEntity } from "../../src/modules/users/entities/user.entity";

const testDataSourceOptions: DataSourceOptions = {
  type: "better-sqlite3",
  database: env.DB_NAME,
  synchronize: true,
  entities: [UserEntity, CategoryEntity, ProductEntity, SettingsEntity],
};

export const TestDataSource = new DataSource(testDataSourceOptions);

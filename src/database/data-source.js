import path from "node:path";
import { DataSource } from "typeorm";
import env from "../config/env";
import { SnakeCaseNamingStrategy } from "./naming-strategy";
export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: env.DB_NAME,
    synchronize: false,
    entities: [path.join(__dirname, "../modules/**/*.entity.{js,ts}")],
    migrations: [path.join(__dirname, "migrations/*.{js,ts}")],
    namingStrategy: new SnakeCaseNamingStrategy(),
});

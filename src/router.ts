import { Router } from "express";
import AuthRouter from "./modules/auth/auth.routes";
import CategoriesRouter from "./modules/categories/categories.routes";
import ProductsRouter from "./modules/products/products.routes";
import SettingsRouter from "./modules/settings/settings.routes";

export const AppRouter = Router();

AppRouter.use("/auth", AuthRouter);
AppRouter.use("/categories", CategoriesRouter);
AppRouter.use("/products", ProductsRouter);
AppRouter.use("/settings", SettingsRouter);

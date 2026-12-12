import SwaggerParser from "@apidevtools/swagger-parser";
import type { Express, NextFunction, Request, Response } from "express";
import path from "node:path";
import swaggerUi from "swagger-ui-express";

/**
 * Bundles the modular OpenAPI YAML files and mounts Swagger UI.
 * This must run before the HTTP server starts listening.
 */
export async function setupSwagger(app: Express): Promise<void> {
  const specificationPath = path.resolve(__dirname, "../../docs/openapi.yaml");
  const apiDocument = await SwaggerParser.bundle(specificationPath);

  app.use(
    "/api-docs",
    (_req: Request, res: Response, next: NextFunction) => {
      // Swagger UI injects an inline initializer; relax only this route CSP.
      res.removeHeader("Content-Security-Policy");
      next();
    },
    swaggerUi.serve,
    swaggerUi.setup(apiDocument, {
      explorer: false,
      customSiteTitle: "Cafe Menu API Documentation",
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        filter: true,
        docExpansion: "list",
      },
    }),
  );
}

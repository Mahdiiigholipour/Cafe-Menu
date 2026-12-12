# API Documentation

The API contract is maintained as modular OpenAPI 3.0.3 YAML files.

## Files

- `openapi.yaml`: API metadata, server definitions, endpoint index, and shared component references.
- `paths/`: endpoint definitions grouped by resource.
- `components/schemas.yaml`: reusable request, response, and error schemas.
- `components/parameters.yaml`: reusable path parameters.

## Local usage

1. Install dependencies with `npm install`.
2. Start the API with `npm run dev`.
3. Open `http://localhost:PORT/api-docs`, replacing `PORT` with the configured application port.

Swagger UI is initialized by `src/config/swagger.ts`. At startup, `@apidevtools/swagger-parser` bundles the modular YAML references into one OpenAPI document before the HTTP server begins listening. This is required because Swagger UI does not resolve relative external references in the raw specification.

## Updating the contract

Update the relevant YAML file under `paths/` or `components/`. Keep request schemas, response envelopes, status codes, authentication requirements, and validation constraints aligned with the actual route, controller, service, and Zod schema implementations.

Do not document planned or unimplemented behavior as if it were available. If an endpoint's current implementation is incomplete, describe its actual behavior and make the limitation explicit.

# Cafe Menu API

A REST API for managing a café menu, staff accounts, and café settings. The project is built with Node.js, TypeScript, Express 5, TypeORM, and SQLite.

## Features

- Authentication with JWT.
- User management for admin and staff accounts.
- Category management, including category images.
- Product management, including prices and product images.
- Public category and product list endpoints for menu browsing.
- Café settings management.
- Request validation with Zod.
- Centralized error handling and security middleware.
- Interactive API documentation with Swagger UI.
- Database seed scripts for initial accounts, settings, categories, and menu products.

## Tech stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **HTTP framework:** Express 5
- **Database:** SQLite via `better-sqlite3`
- **ORM:** TypeORM
- **Validation:** Zod
- **Authentication:** JSON Web Tokens (JWT)
- **API documentation:** OpenAPI 3 and Swagger UI

## Requirements

- Node.js (use an active LTS release)
- npm

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/Mahdiiigholipour/Cafe-Menu.git
cd Cafe-Menu
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=3000
FRONTEND_BASE_URL=http://localhost:5173

UPLOADS_DIR=./uploads

DB_HOST=localhost
DB_PORT=3306
DB_USER=unused
DB_PASSWORD=unused
DB_NAME=./database.sqlite

JWT_SECRET=replace-this-with-a-random-secret-at-least-32-characters
JWT_EXPIRES_IN=1d

ADMIN_USERNAME=admin12345
ADMIN_PASSWORD=change-this-password
```

Use a strong, private JWT secret and change the initial admin credentials. Do not commit `.env` or the SQLite database file.

> **Database note:** The current TypeORM data source uses SQLite. `DB_NAME` is the SQLite database file path. The other `DB_HOST`, `DB_PORT`, `DB_USER`, and `DB_PASSWORD` variables are currently required by environment validation but are not used by the SQLite driver.

### 4. Run database migrations

```bash
npm run migration:run
```

### 5. Seed the database

```bash
npm run seed
```

The seed process creates the initial admin and staff accounts, default café settings, menu categories, and products. It skips records that already exist, so running it again does not intentionally duplicate the seeded menu.

The menu prices in the seed files are sample numeric values based on the requested starting price list. Confirm the currency/unit and update them before using the menu in production.

### 6. Start the development server

```bash
npm run dev
```

The API will be available at:

- API base URL: `http://localhost:3000/api`
- Health check: `http://localhost:3000/health`
- Swagger UI: `http://localhost:3000/api-docs`

For a production build:

```bash
npm run build
npm start
```

## API overview

The current API routes are grouped by resource:

| Resource | Base path | Purpose |
| --- | --- | --- |
| Authentication | `/api/auth` | Login and authentication |
| Users | `/api/users` | User management |
| Categories | `/api/categories` | Category management |
| Products | `/api/products` | Product management |
| Settings | `/api/settings` | Café settings |
| Health | `/health` | Application health check |

The collection endpoints below are public and do not require a bearer token:

- `GET /api/categories`
- `GET /api/products`

Other protected operations require a valid access token. Refer to Swagger UI for request schemas, parameters, and response formats.

## Database seeding

Seed entry point:

```text
src/database/seeds/seed.ts
```

Seed modules:

- `admin.seed.ts`
- `staff.seed.ts`
- `setting.seed.ts`
- `categories.seed.ts`
- `products.seed.ts`

The category seed runs before the product seed because each product references a category through `categoryId`.

## Project structure

```text
src/
├── common/                 # Shared entities, errors, middleware, utilities
├── config/                 # Environment and Swagger configuration
├── database/
│   ├── migrations/         # TypeORM migrations
│   ├── seeds/              # Initial data seed scripts
│   ├── data-source.ts
│   └── naming-strategy.ts
├── modules/
│   ├── auth/
│   ├── categories/
│   ├── products/
│   ├── settings/
│   └── users/
├── app.ts
├── router.ts
└── server.ts
docs/                       # OpenAPI specification and endpoint definitions
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with file watching |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Start the compiled application |
| `npm run seed` | Run all database seed scripts |
| `npm run migration:generate` | Generate a migration |
| `npm run migration:run` | Apply pending migrations |
| `npm run migration:revert` | Revert the latest migration |

## API documentation

The OpenAPI source files are maintained under `docs/`. When the server starts, the specification is bundled and served through Swagger UI at `/api-docs`.

Update the relevant path/component YAML files whenever an endpoint, request, or response contract changes.

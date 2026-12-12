// Keep tests isolated from the developer's local environment and database.
process.env.NODE_ENV = "test";
process.env.PORT = "3100";
process.env.FRONTEND_BASE_URL = "http://localhost:5173";
process.env.UPLOADS_DIR = "./.test/uploads";
process.env.DB_HOST = "localhost";
process.env.DB_PORT = "3306";
process.env.DB_USER = "test";
process.env.DB_PASSWORD = "test";
process.env.DB_NAME = ":memory:";
process.env.JWT_SECRET = "test-only-secret-that-is-long-enough-123456";
process.env.JWT_EXPIRES_IN = "15m";
process.env.ADMIN_USERNAME = "testadmin";
process.env.ADMIN_PASSWORD = "test-password";

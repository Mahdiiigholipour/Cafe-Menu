# Automated testing

## Tooling

- **Vitest** runs the TypeScript test suite.
- **Supertest** exercises Express endpoints without binding a real TCP port.
- **SQLite in-memory database** isolates HTTP integration tests from the developer database.
- **V8 coverage** reports line, branch, function, and statement coverage.

## Commands

```bash
# Install the testing dependencies and refresh package-lock.json
npm install

# Run the complete test suite once
npm test

# Run tests in watch mode while developing
npm run test:watch

# Run tests and generate coverage reports
npm run test:coverage

# Build production TypeScript
npm run build
```

The coverage HTML report is written to `coverage/index.html`.

## Naming and directory conventions

Test files use the `.test.ts` suffix and mirror the source area:

- `tests/unit/<module>/<name>.test.ts`: isolated unit tests.
- `tests/integration/<feature>.test.ts`: tests that exercise multiple application layers and the real test database.

Keep test names behavior-oriented: describe the input or situation and the expected outcome. Prefer testing public behavior over private implementation details.

## Test boundaries

- Unit tests mock repositories and external side effects. They should be fast and deterministic.
- Integration tests use the real TypeORM repositories and an in-memory SQLite database. They must never connect to the developer's `database.sqlite`.
- Do not use production seed scripts in tests. Create only the records required by each test.
- Never assert that an unfinished feature works. Product deletion is currently a stub and must receive its own implementation and tests when the feature is completed.

## Adding a test

1. Find the behavior's owning module.
2. Add a `.test.ts` file under the matching `tests/unit` or `tests/integration` directory.
3. Arrange the required data and mocks.
4. Act by calling the service or sending an HTTP request.
5. Assert the observable result and important side effects.
6. Run the focused test, then `npm test` and `npm run build`.

Tests should cover successful behavior, invalid input, missing resources, authorization boundaries, and important side effects. Avoid writing tests solely to increase the coverage percentage.

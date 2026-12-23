import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import env from "../../../src/config/env";
import { deleteUploadedFile } from "../../../src/common/utils/file.util";
import { InternalServerError } from "../../../src/common/errors";

const uploadRoot = path.resolve(env.UPLOADS_DIR);
const testDirectory = path.join(uploadRoot, "__unit-test__");

describe("deleteUploadedFile", () => {
  beforeEach(async () => {
    await rm(testDirectory, { recursive: true, force: true });
    await mkdir(path.join(testDirectory, "categories"), { recursive: true });
  });

  afterEach(async () => {
    await rm(testDirectory, { recursive: true, force: true });
  });

  it("deletes a file located inside the uploads directory", async () => {
    await writeFile(path.join(testDirectory, "categories", "image.png"), "image");
    await deleteUploadedFile(path.join("__unit-test__", "categories", "image.png"));
    await expect(deleteUploadedFile(path.join("__unit-test__", "categories", "image.png"))).resolves.toBeUndefined();
  });

  it("does nothing when the path is empty or the file is already missing", async () => {
    await expect(deleteUploadedFile(null)).resolves.toBeUndefined();
    await expect(deleteUploadedFile(path.join("__unit-test__", "missing.png"))).resolves.toBeUndefined();
  });

  it("rejects paths that escape the uploads directory", async () => {
    await expect(deleteUploadedFile("../outside.png")).rejects.toBeInstanceOf(InternalServerError);
  });
});

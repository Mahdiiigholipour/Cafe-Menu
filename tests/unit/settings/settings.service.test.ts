import { beforeEach, describe, expect, it, vi } from "vitest";
import { SettingsService } from "../../../src/modules/settings/settings.service";
import { InternalServerError } from "../../../src/common/errors";

describe("SettingsService", () => {
  const repository = { find: vi.fn(), update: vi.fn() };
  const service = new SettingsService(repository as any);
  const settings = { cafeName: "Cafe One", updatedAt: new Date() };

  beforeEach(() => vi.clearAllMocks());

  it("returns public settings fields", async () => {
    repository.find.mockResolvedValue(settings);
    await expect(service.get()).resolves.toEqual(settings);
  });

  it("updates cafe name and persists the entity", async () => {
    repository.find.mockResolvedValue({ ...settings });
    repository.update.mockImplementation(async (value) => value);
    await expect(service.update({ cafeName: "Cafe Two" })).resolves.toMatchObject({ cafeName: "Cafe Two" });
    expect(repository.update).toHaveBeenCalledWith(expect.objectContaining({ cafeName: "Cafe Two" }));
  });

  it("fails explicitly when settings have not been seeded", async () => {
    repository.find.mockResolvedValue(null);
    await expect(service.get()).rejects.toBeInstanceOf(InternalServerError);
  });
});

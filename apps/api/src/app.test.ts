import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";
import { openDatabase } from "./database.js";

describe("health endpoint", () => {
  it("reports a working SQLite connection", async () => {
    const db = openDatabase(":memory:");
    try {
      const response = await createApp(db).request("/api/health");
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({ status: "ok" });
    } finally {
      db.close();
    }
  });

  it("reports an unavailable database", async () => {
    const db = openDatabase(":memory:");
    const app = createApp(db);
    db.close();
    const response = await app.request("/api/health");
    expect(response.status).toBe(503);
  });
});

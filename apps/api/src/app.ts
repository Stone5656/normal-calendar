import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";

export function createApp(db: DatabaseSync) {
  const app = new Hono();
  app.get("/api/health", (c) => {
    try {
      db.prepare("SELECT 1").get();
      return c.json({ status: "ok" }, 200);
    } catch {
      return c.json({ status: "unavailable" }, 503);
    }
  });
  return app;
}

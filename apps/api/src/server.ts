import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { openDatabase } from "./database.js";

const db = openDatabase(process.env.CALENDAR_DB_PATH ?? ".data/calendar.sqlite");
const server = serve({ fetch: createApp(db).fetch, hostname: "127.0.0.1", port: 3001 });

function shutdown() {
  server.close(() => {
    db.close();
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

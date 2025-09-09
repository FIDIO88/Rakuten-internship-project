import { Hono } from "hono";

export const app = new Hono();

app.get("/", (c) => {
  return c.json({ hello: "world", path: "v1/auth" });
});

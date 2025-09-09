import { Hono } from "hono";
import { app as usersRouter } from "~/routes/v1/user";
import { app as authRouter } from "~/routes/v1/auth/index";
export const app = new Hono();

app.get("/", (c) => {
  return c.json({ hello: "world", path: "v1" });
});

app.route("/user", usersRouter);
app.route("/auth", authRouter);
app.route("/auth", authRouter);

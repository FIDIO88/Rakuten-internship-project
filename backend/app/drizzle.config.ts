import { defineConfig } from "drizzle-kit";
import { dbConfig, createDBUrl } from "@drizzle/index";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/infrastructures/drizzle/schemas",
  out: "./src/infrastructures/drizzle/migrations",
  verbose: true,
  strict: true,
  dbCredentials: { url: createDBUrl(dbConfig) },
});

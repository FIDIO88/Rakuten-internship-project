import { existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

// Target directory for Drizzle migrations (as configured in backend/app/drizzle.config.ts)
const target = resolve(
  process.cwd(),
  "backend/app/src/infrastructures/drizzle/migrations"
);

try {
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
    console.log(`[infra:delete] Removed Drizzle migrations: ${target}`);
  } else {
    console.log(`[infra:delete] No Drizzle migrations found at: ${target}`);
  }
  process.exit(0);
} catch (err) {
  console.error("[infra:delete] Failed to remove Drizzle migrations:", err);
  process.exit(1);
}


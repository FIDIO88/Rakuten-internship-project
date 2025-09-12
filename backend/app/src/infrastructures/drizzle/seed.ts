import { db } from "@drizzle/index";
import { users, families, stock, stockItems } from "@drizzle/schemas/users";
import type { InferInsertModel } from "drizzle-orm";
import { faker } from "@faker-js/faker";
import {
  Categories,
  get as getCategoryInfo,
  type Category,
} from "@team5/params";
import { hashPassword } from "~/utils/auth/user-auth";
import {
  searchRakutenItemsV2,
  type RakutenItemResult,
  RakutenApiError,
} from "~/utils/rakuten";

// Helpers
const maybeNull = <T>(value: T, nullProbability = 0.3): T | null =>
  Math.random() < nullProbability ? null : value;

const randomSquareImageUrl = (min = 64, max = 1920) => {
  const size = faker.number.int({ min, max });
  return `https://placehold.jp/${size}x${size}.png`;
};

const toDateStr = (d: Date) => d.toISOString().slice(0, 10);

// Expiration date generation tuning via env (optional)
const getIntEnv = (name: string, fallback: number) => {
  const v = process.env[name];
  const n = v ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

// How far back we may create expired items (days)
const EXPIRE_PAST_DAYS = getIntEnv("SEED_EXPIRE_PAST_DAYS", 90);
// "Soon" threshold in the future (days)
const EXPIRE_SOON_DAYS = getIntEnv("SEED_EXPIRE_SOON_DAYS", 7);
// How far in the future random expiries may go (days)
const EXPIRE_FUTURE_DAYS = getIntEnv("SEED_EXPIRE_FUTURE_DAYS", 720);

const randomExpireDate = () => {
  // 50/50 chance to be in the past or future
  const past = Math.random() < 0.5;
  return past
    ? faker.date.recent({ days: EXPIRE_PAST_DAYS })
    : faker.date.soon({ days: EXPIRE_FUTURE_DAYS });
};

async function resetAll() {
  // Deleting users cascades to families, stock, stock_items due to FK onDelete: "cascade"
  await db.delete(users);
}

type NewUser = InferInsertModel<typeof users>;
type NewFamily = InferInsertModel<typeof families>;
type NewStock = InferInsertModel<typeof stock>;
type NewStockItem = InferInsertModel<typeof stockItems>;

async function seed(countUsers = 10) {
  console.log(`[seed] Start seeding with ${countUsers} users...`);

  await resetAll();
  console.log("[seed] Cleared existing data");

  // Optionally preload Rakuten items per category for realistic seeds
  const decideUseRakuten = () => {
    const flag = (process.env.SEED_USE_RAKUTEN ?? "").toLowerCase();
    if (flag === "0" || flag === "false") return false; // explicit off
    if (flag === "1" || flag === "true") return true; // explicit on
    // default: on if key exists
    return !!process.env.RAKUTEN_APP_ID;
  };
  const useRakuten = decideUseRakuten();
  const rakutenReady = useRakuten && !!process.env.RAKUTEN_APP_ID;
  const rakutenCache: Partial<Record<Category, RakutenItemResult[]>> = {};
  if (rakutenReady) {
    console.log(
      `[seed] Fetching Rakuten items for categories... (total: ${Categories.length})`,
    );
    // Fetch modest number per category to limit API usage
    const perCategory = Number(process.env.SEED_RAKUTEN_HITS ?? 20);
    const baseDelay = Number(process.env.SEED_RAKUTEN_DELAY_MS ?? 1000);

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const withRetry = async (q: string, limit: number, label: string) => {
      const maxRetries = Number(process.env.SEED_RAKUTEN_RETRIES ?? 10);
      let attempt = 0;
      let lastErr: unknown;
      while (attempt <= maxRetries) {
        try {
          return await searchRakutenItemsV2(q, limit);
        } catch (e) {
          lastErr = e;
          if (e instanceof RakutenApiError && e.status === 429) {
            const backoffMs = (e.retryAfterSeconds ?? 0) * 1000 || baseDelay;
            console.warn(
              `${label}: 429 received. Backing off ${backoffMs}ms (attempt ${
                attempt + 1
              }/${maxRetries})`,
            );
            await sleep(backoffMs + Math.floor(Math.random() * 200));
            attempt++;
            continue;
          }
          throw e;
        }
      }
      throw lastErr;
    };
    const total = Categories.length;
    for (let i = 0; i < total; i++) {
      const cat = Categories[i];
      try {
        const info = getCategoryInfo(cat);
        const combined = (info.searchKeywords ?? []).join(" ");
        if (!combined) continue;
        const label = `[seed] [${i + 1}/${total}] ${cat}`;
        console.log(`${label}: start (q="${combined}")`);
        const t0 = Date.now();
        const items = await withRetry(combined, perCategory, label);
        const dt = Date.now() - t0;
        rakutenCache[cat] = items;
        console.log(`${label}: ok (${items.length} items) in ${dt}ms`);
        // polite delay between categories to avoid bursts
        if (i < total - 1) {
          const delay = baseDelay + Math.floor(Math.random() * 250);
          console.log(`${label}: wait ${delay}ms before next category...`);
          await sleep(delay);
        }
      } catch (e) {
        console.warn(
          `[seed] [${i + 1}/${total}] Rakuten fetch failed for ${cat}:`,
          e,
        );
      }
    }
  } else if (useRakuten) {
    console.warn(
      "[seed] SEED_USE_RAKUTEN requested but RAKUTEN_APP_ID is missing. Falling back to faker.",
    );
  }

  for (let i = 0; i < countUsers; i++) {
    // Username: test1 .. testN
    const username = `test${i + 1}`;
    const newUser: NewUser = {
      username,
      // Store hashed password for seeded data
      password: await hashPassword("password123"),
      nickname: faker.person.firstName(),
    };

    const [insertedUser] = await db.insert(users).values(newUser).returning();
    console.log(`[seed] Created user: ${insertedUser.username}`);

    const newFamily: NewFamily = {
      user_id: insertedUser.user_id,
      toddler_num: faker.number.int({ min: 0, max: 2 }),
      minor_num: faker.number.int({ min: 0, max: 3 }),
      adult_num: faker.number.int({ min: 1, max: 4 }),
      senior_num: faker.number.int({ min: 0, max: 2 }),
      dog_num: faker.number.int({ min: 0, max: 2 }),
      cat_num: faker.number.int({ min: 0, max: 2 }),
    };
    await db.insert(families).values(newFamily);

    const newStock: NewStock = {
      user_id: insertedUser.user_id,
    };
    const [insertedStock] = await db.insert(stock).values(newStock).returning();

    // Around ~20 items per user
    const itemCount = faker.number.int({ min: 18, max: 24 });
    const items: NewStockItem[] = Array.from({ length: itemCount }).map(() => {
      const category = faker.helpers.arrayElement(Categories);
      const amount = faker.number.int({ min: 1, max: 32 });

      // Prefer Rakuten-backed realistic data when available
      const candidates = rakutenCache[category];
      const picked =
        candidates && candidates.length > 0
          ? candidates[faker.number.int({ min: 0, max: candidates.length - 1 })]
          : undefined;

      const name = picked?.name ?? faker.commerce.productName();
      // If Rakuten provides image, always include it; otherwise maybe-null placeholder
      const imgUrl = picked?.imageUrl ?? maybeNull(randomSquareImageUrl());
      // If Rakuten provides ids/links, always include them; otherwise leave null
      const rakutenId = picked?.id ?? null;
      const rakutenLink = picked?.url ?? null;

      // Expiration date will be assigned after array creation to meet ratios
      const storage = maybeNull(
        faker.helpers.arrayElement([
          "キッチン",
          "クローゼット",
          "ガレージ",
          "寝室",
          "パントリー",
          "物置",
        ]),
      );
      const memo = maybeNull(
        picked?.tags && picked.tags.length > 0
          ? `タグ: ${picked.tags.slice(0, 3).join(", ")}`
          : faker.commerce.productDescription().slice(0, 200),
      );

      return {
        stock_id: insertedStock.stock_id,
        category_name: category,
        item_name: name,
        stock_amount: amount,
        image_url: imgUrl,
        rakuten_product_id: rakutenId,
        rakuten_purchase_link: rakutenLink,
        expire_date: null,
        storage_location: storage,
        memo,
      } satisfies NewStockItem;
    });

    // Assign expiration dates to achieve ~20% expired
    const expiredCount = Math.max(1, Math.round(itemCount * 0.2));
    for (let idx = 0; idx < itemCount; idx++) {
      if (idx < expiredCount) {
        // Past date within configured window
        items[idx].expire_date = toDateStr(
          faker.date.recent({ days: EXPIRE_PAST_DAYS }),
        );
      } else {
        // Future date within configured window
        items[idx].expire_date = toDateStr(
          faker.date.soon({ days: EXPIRE_FUTURE_DAYS }),
        );
      }
    }
    // Ensure at least one soon-to-expire item (within EXPIRE_SOON_DAYS) if possible
    if (itemCount > expiredCount) {
      items[expiredCount].expire_date = toDateStr(
        faker.date.soon({ days: EXPIRE_SOON_DAYS }),
      );
    }

    if (items.length > 0) {
      await db.insert(stockItems).values(items);
    }
  }

  console.log("[seed] Done");
}

const run = async () => {
  try {
    const countEnv = process.env.SEED_USERS;
    const count = countEnv ? Number(countEnv) : undefined;
    await seed(count && Number.isFinite(count) ? Number(count) : 10);
  } catch (e) {
    console.error("[seed] Failed:", e);
    process.exitCode = 1;
  }
};

run();

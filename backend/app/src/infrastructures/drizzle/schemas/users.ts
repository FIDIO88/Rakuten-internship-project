import { relations, sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  uuid,
  timestamp,
  date,
  integer,
  unique,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  user_id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  username: varchar({ length: 32 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
  nickname: varchar({ length: 32 }).notNull(),

  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updated_at: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => sql`now()`),
});

export const userRelation = relations(users, ({ one, many }) => ({
  refreshTokens: many(refreshTokens),
  stock: one(stock, { fields: [users.user_id], references: [stock.user_id] }),
  families: one(families, {
    fields: [users.user_id],
    references: [families.user_id],
  }),
}));

export const families = pgTable(
  "families",
  {
    family_id: uuid()
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    toddler_num: integer().notNull().default(0),
    minor_num: integer().notNull().default(0),
    adult_num: integer().notNull().default(0),
    senior_num: integer().notNull().default(0),
    cat_num: integer().notNull().default(0),
    dog_num: integer().notNull().default(0),
    user_id: uuid()
      .references(() => users.user_id, { onDelete: "cascade" })
      .notNull(),
  },
  // ユーザー1人に対して家族構成は1つ
  (t) => [unique("families_user_id_key").on(t.user_id)],
);

export const familiesRelation = relations(families, ({ one }) => ({
  user: one(users, {
    fields: [families.user_id],
    references: [users.user_id],
  }),
}));

export const refreshTokens = pgTable("refresh_tokens", {
  refresh_token: varchar({ length: 255 }).notNull().primaryKey(),
  user_id: uuid()
    .references(() => users.user_id, { onDelete: "cascade" })
    .notNull(),
  ttl: timestamp({ withTimezone: true }).notNull(),
});

export const refreshTokensRelation = relations(refreshTokens, ({ one }) => ({
  user: one(users, {
    fields: [refreshTokens.user_id],
    references: [users.user_id],
  }),
}));

export const stock = pgTable(
  "stock",
  {
    stock_id: uuid()
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    user_id: uuid()
      .references(() => users.user_id, { onDelete: "cascade" })
      .notNull(),
  },
  // ユーザー1人に対して在庫は1つ
  (t) => [unique("stock_user_id_key").on(t.user_id)],
);

export const stockRelation = relations(stock, ({ one, many }) => ({
  user: one(users, { fields: [stock.user_id], references: [users.user_id] }),
  stockItems: many(stockItems),
}));

export const stockItems = pgTable("stock_items", {
  stock_item_id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  stock_id: uuid()
    .references(() => stock.stock_id, { onDelete: "cascade" })
    .notNull(),
  category_name: varchar({ length: 32 }).notNull(),
  item_name: varchar({ length: 256 }).notNull(),
  rakuten_product_id: varchar({ length: 256 }),
  rakuten_purchase_link: varchar({ length: 512 }),
  image_url: varchar({ length: 512 }),
  expire_date: date(),
  stock_amount: integer().notNull(),
  storage_location: varchar({ length: 128 }),
  memo: varchar({ length: 512 }),
});

export const stockItemsRelation = relations(stockItems, ({ one }) => ({
  stock: one(stock, {
    fields: [stockItems.stock_id],
    references: [stock.stock_id],
  }),
}));

import { relations, sql } from "drizzle-orm";
import { pgTable, varchar, uuid, timestamp } from "drizzle-orm/pg-core";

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

export const userRelation = relations(users, ({ many }) => ({
  refreshTokens: many(refreshTokens),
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

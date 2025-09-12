import * as v from "valibot";
import { Categories, type Category } from "@team5/params";

// Derive allowed categories from the shared params package
const categorySchema = v.picklist(Categories as readonly Category[]);

export const addStockItemSchema = v.object({
  category_name: categorySchema,
  item_name: v.pipe(v.string(), v.minLength(1), v.maxLength(256)),
  rakuten_product_id: v.optional(v.pipe(v.string(), v.maxLength(256))),
  rakuten_purchase_link: v.optional(
    v.union([v.literal(""), v.pipe(v.string(), v.maxLength(512), v.url())]),
  ),
  image_url: v.optional(v.pipe(v.string(), v.maxLength(512))),
  expire_date: v.optional(
    v.union([v.literal(""), v.pipe(v.string(), v.isoDate())]),
  ),
  stock_amount: v.pipe(v.number(), v.integer(), v.minValue(0)),
  storage_location: v.optional(v.pipe(v.string(), v.maxLength(128))),
  memo: v.optional(v.pipe(v.string(), v.maxLength(512))),
});

export const addStockItemResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({
    item_id: v.string(),
  }),
});

export const getStockItemsResponseSchema = v.object({
  success: v.boolean(),
  data: v.array(
    v.object({
      item_id: v.string(),
      category_name: categorySchema,
      item_name: v.string(),
      rakuten_product_id: v.optional(v.string()),
      rakuten_purchase_link: v.optional(v.string()),
      image_url: v.optional(v.string()),
      expire_date: v.optional(v.pipe(v.string(), v.isoDate())),
      stock_amount: v.number(),
      storage_location: v.optional(v.string()),
      memo: v.optional(v.string()),
    }),
  ),
});

// 在庫アイテム更新: リクエスト/レスポンススキーマ
export const updateStockItemSchema = v.object({
  item_id: v.pipe(v.string(), v.minLength(1)),
  category_name: v.optional(categorySchema),
  item_name: v.optional(v.pipe(v.string(), v.minLength(1), v.maxLength(256))),
  rakuten_product_id: v.optional(
    v.nullable(v.pipe(v.string(), v.maxLength(256))),
  ),
  rakuten_purchase_link: v.optional(
    v.nullable(
      v.union([v.literal(""), v.pipe(v.string(), v.maxLength(512), v.url())]),
    ),
  ),
  image_url: v.optional(v.nullable(v.pipe(v.string(), v.maxLength(512)))),
  expire_date: v.optional(
    v.nullable(v.union([v.literal(""), v.pipe(v.string(), v.isoDate())])),
  ),
  stock_amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  storage_location: v.optional(
    v.nullable(v.pipe(v.string(), v.maxLength(128))),
  ),
  memo: v.optional(v.nullable(v.pipe(v.string(), v.maxLength(512)))),
});

export const updateStockItemResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({ item_id: v.string() }),
});

// 在庫アイテム削除: リクエスト/レスポンススキーマ（在庫数を0に）
export const deleteStockItemSchema = v.object({
  item_id: v.pipe(v.string(), v.minLength(1)),
});

export const deleteStockItemResponseSchema = v.object({
  success: v.boolean(),
  data: v.object({ item_id: v.string() }),
});

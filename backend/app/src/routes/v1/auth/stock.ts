import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  getStockItemsResponseSchema,
  addStockItemResponseSchema,
  addStockItemSchema,
  updateStockItemSchema,
  updateStockItemResponseSchema,
  deleteStockItemSchema,
  deleteStockItemResponseSchema,
} from "@schemas/StockSchema";
import {
  getStockItems,
  addStockItem,
  Stock,
  updateStockItem,
  deleteStockItem,
} from "@features/stock";
import { InferOutput } from "valibot";

export type Variables = {
  userId: string;
};

export const app = new Hono<{ Variables: Variables }>();

app.get(
  "list",
  describeRoute({
    tags: ["Stock"],
    summary: "在庫アイテム一覧取得",
    description:
      "認証済みユーザーの在庫アイテム一覧を取得します。在庫数が0のアイテムは含まれません。",
    responses: {
      200: {
        description: "取得成功",
        content: {
          "application/json": { schema: resolver(getStockItemsResponseSchema) },
        },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  async (c) => {
    const userId = c.get("userId");
    const stockItems = await getStockItems(userId);

    type getStockItemsResponse = InferOutput<
      typeof getStockItemsResponseSchema
    >;

    const response: getStockItemsResponse = {
      success: true,
      data: stockItems.map((item) => ({
        item_id: item.item_id,
        category_name: item.category_name,
        item_name: item.item_name,
        rakuten_product_id: item.rakuten_product_id,
        rakuten_purchase_link: item.rakuten_purchase_link,
        image_url: item.image_url,
        expire_date: item.expire_date
          ? item.expire_date.toISOString().slice(0, 10)
          : undefined,
        stock_amount: item.stock_amount,
        storage_location: item.storage_location,
        memo: item.memo,
      })),
    };

    return c.json(response, StatusCode.OK);
  },
);

app.post(
  "add",
  describeRoute({
    tags: ["Stock"],
    summary: "在庫アイテム追加",
    description: "認証済みユーザーの在庫アイテムを追加します。",
    responses: {
      200: {
        description: "追加成功",
        content: {
          "application/json": { schema: resolver(addStockItemResponseSchema) },
        },
      },
      400: {
        description: "リクエストエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator("json", addStockItemSchema),
  async (c) => {
    const userId = c.get("userId");
    const item = c.req.valid("json");

    const newItem: Stock = {
      category_name: item.category_name,
      item_name: item.item_name,
      rakuten_product_id: item.rakuten_product_id,
      rakuten_purchase_link: item.rakuten_purchase_link,
      image_url: item.image_url,
      expire_date: item.expire_date ? new Date(item.expire_date) : undefined,
      stock_amount: item.stock_amount,
      storage_location: item.storage_location,
      memo: item.memo,
    };

    const result = await addStockItem(userId, newItem);

    type addStockItemResponse = InferOutput<typeof addStockItemResponseSchema>;

    type errorResponse = InferOutput<typeof ErrorSchema>;

    if (result.success) {
      const response: addStockItemResponse = {
        success: true,
        data: { item_id: result.itemId },
      };
      return c.json(response, StatusCode.OK);
    } else {
      const response: errorResponse = { success: false, message: result.error };
      return c.json(response, StatusCode.BAD_REQUEST);
    }
  },
);

app.post(
  "update",
  describeRoute({
    tags: ["Stock"],
    summary: "在庫アイテム更新",
    description: "認証済みユーザーの在庫アイテムを部分更新します。",
    responses: {
      200: {
        description: "更新成功",
        content: {
          "application/json": {
            schema: resolver(updateStockItemResponseSchema),
          },
        },
      },
      400: {
        description: "リクエストエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator("json", updateStockItemSchema),
  async (c) => {
    const userId = c.get("userId");
    const body = c.req.valid("json");

    const itemId: string = body.item_id;

    // 部分更新ペイロードを構築（undefined のキーは除外）
    const updates: any = {};
    if (body.category_name !== undefined)
      updates.category_name = body.category_name;
    if (body.item_name !== undefined) updates.item_name = body.item_name;
    if (body.rakuten_product_id !== undefined)
      updates.rakuten_product_id =
        body.rakuten_product_id === "" ? null : body.rakuten_product_id; // string | null
    if (body.rakuten_purchase_link !== undefined)
      updates.rakuten_purchase_link =
        body.rakuten_purchase_link === "" ? null : body.rakuten_purchase_link; // string | null
    if (body.image_url !== undefined)
      updates.image_url = body.image_url === "" ? null : body.image_url; // string | null
    if (body.expire_date !== undefined)
      updates.expire_date = body.expire_date
        ? new Date(body.expire_date)
        : null;
    if (body.stock_amount !== undefined)
      updates.stock_amount = body.stock_amount;
    if (body.storage_location !== undefined)
      updates.storage_location =
        body.storage_location === "" ? null : body.storage_location; // string | null
    if (body.memo !== undefined)
      updates.memo = body.memo === "" ? null : body.memo; // string | null

    const result = await updateStockItem(userId, itemId, updates);

    type UpdateResponse = InferOutput<typeof updateStockItemResponseSchema>;
    type errorResponse = InferOutput<typeof ErrorSchema>;

    if (result.success) {
      const response: UpdateResponse = {
        success: true,
        data: { item_id: itemId },
      };
      return c.json(response, StatusCode.OK);
    }

    const response: errorResponse = { success: false, message: result.error };
    return c.json(response, StatusCode.BAD_REQUEST);
  },
);

app.delete(
  "delete",
  describeRoute({
    tags: ["Stock"],
    summary: "在庫アイテム削除（在庫数を0に）",
    description:
      "指定アイテムの在庫数を0にして一覧から非表示にします。実体は保持します。",
    responses: {
      200: {
        description: "削除成功",
        content: {
          "application/json": {
            schema: resolver(deleteStockItemResponseSchema),
          },
        },
      },
      400: {
        description: "リクエストエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      401: {
        description: "認証エラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
      500: {
        description: "サーバーエラー",
        content: { "application/json": { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator("json", deleteStockItemSchema),
  async (c) => {
    const userId = c.get("userId");
    const body = c.req.valid("json");
    const itemId: string = body.item_id;

    const result = await deleteStockItem(userId, itemId);

    type DeleteResponse = InferOutput<typeof deleteStockItemResponseSchema>;
    type errorResponse = InferOutput<typeof ErrorSchema>;

    if (result.success) {
      const response: DeleteResponse = {
        success: true,
        data: { item_id: itemId },
      };
      return c.json(response, StatusCode.OK);
    }

    const response: errorResponse = { success: false, message: result.error };
    return c.json(response, StatusCode.BAD_REQUEST);
  },
);

import { get } from "@team5/params";
import { Hono } from "hono";
import { getCookie } from "hono/cookie";
import { describeRoute, resolver } from "hono-openapi";
import { verifyJWT } from "~/utils/auth/user-auth";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  authMeResponseSchema,
  authNicknameResponseSchema,
} from "@schemas/AuthSchemas";
import { getStockItemsResponseSchema } from "@schemas/StockSchema";
import { getStockItems } from "@features/stock";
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

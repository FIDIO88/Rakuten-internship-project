import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  searchRakutenItemsSchema,
  searchRakutenItemsResponseSchema,
} from "@schemas/RakutenSchemas";
import { get as getCategory } from "@team5/params";
import { searchRakutenItemsV2 } from "~/utils/rakuten";

export type Variables = {
  userId: string;
};

export const app = new Hono<{ Variables: Variables }>();

app.post(
  "search",
  describeRoute({
    tags: ["Rakuten"],
    summary: "カテゴリ別の商品検索",
    description:
      "指定カテゴリの検索ワードを半角スペースで連結して検索し、商品を10件を返します。",
    responses: {
      200: {
        description: "取得成功",
        content: {
          "application/json": {
            schema: resolver(searchRakutenItemsResponseSchema),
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
  validator("json", searchRakutenItemsSchema),
  async (c) => {
    try {
      const body = c.req.valid("json");
      const { category } = body;

      const cat = getCategory(category);
      const keywords = cat.searchKeywords ?? [];

      const combined = keywords.join(" ");
      const itemsRaw = await searchRakutenItemsV2(combined, 10);
      const items = itemsRaw.map((it) => ({
        name: it.name,
        rakuten_product_id: it.id,
        price: it.price,
        image_url: it.imageUrl,
        shop_name: it.shopName,
        review_average: it.reviewAverage,
        review_count: it.reviewCount,
        rakuten_purchase_link: it.url,
        tags: it.tags,
      }));

      return c.json({ success: true, data: items }, StatusCode.OK);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      return c.json(
        { success: false, message: msg },
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  },
);

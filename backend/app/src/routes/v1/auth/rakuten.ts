import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";
import { StatusCode } from "~/utils/StatusCode";
import { ErrorSchema } from "@schemas/ErrorSchema";
import {
  searchRakutenItemsSchema,
  searchRakutenItemsResponseSchema,
} from "@schemas/RakutenSchemas";
import { get as getCategory } from "@team5/params";
import {
  searchRakutenItemsV2,
  getRakutenItemsByCodesV2,
  RakutenApiError,
} from "~/utils/rakuten";
import { db } from "@drizzle/index";
import { stock, stockItems } from "@drizzle/schemas/users";
import { and, eq } from "drizzle-orm";

export type Variables = {
  userId: string;
};

export const app = new Hono<{ Variables: Variables }>();

app.post(
  "search",
  describeRoute({
    tags: ["Rakuten"],
    summary: "カテゴリ別の購入履歴優先検索",
    description:
      "ユーザーの過去購入(最大3件)を先頭に表示し、その後にカテゴリのキーワード検索結果(10件)を楽天APIの標準順で返します。検索と購入履歴で同一商品IDが重複する場合は検索側を除外します。購入済みには先頭に『過去に購入』タグを付与します。",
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
      const userId = c.get("userId");

      // Step 1: Collect user's purchased Rakuten item codes for this category (stock=0 included)
      const rows = await db
        .select({ code: stockItems.rakuten_product_id })
        .from(stockItems)
        .innerJoin(stock, eq(stockItems.stock_id, stock.stock_id))
        .where(
          and(
            eq(stock.user_id, userId),
            eq(stockItems.category_name, category),
          ),
        );

      const historyCodesAll = rows
        .map((r) => r.code)
        .filter((v): v is string => !!v);
      const freq = new Map<string, number>();
      for (const code of historyCodesAll)
        freq.set(code, (freq.get(code) ?? 0) + 1);
      const historyCodesSorted = Array.from(freq.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([code]) => code);
      const topHistoryCodes = historyCodesSorted.slice(0, 3);
      const historyCodeSet = new Set(historyCodesAll);

      // Step 2: Fetch latest details for top purchased codes
      const purchasedItemsRaw = await getRakutenItemsByCodesV2(topHistoryCodes);
      const purchasedItems = purchasedItemsRaw.map((it) => ({
        name: it.name,
        rakuten_product_id: it.id,
        price: it.price,
        image_url: it.imageUrl,
        shop_name: it.shopName,
        review_average: it.reviewAverage,
        review_count: it.reviewCount,
        rakuten_purchase_link: it.url,
        tags: ["過去に購入", ...it.tags],
      }));

      // Step 3: Keyword search (Rakuten order), exclude duplicates with purchase history, then take 10
      const cat = getCategory(category);
      const keywords = cat.searchKeywords ?? [];
      const combined = keywords.join(" ");
      const searchRaw = await searchRakutenItemsV2(combined, 20);
      const searchFiltered = searchRaw
        .filter((it) => !historyCodeSet.has(it.id))
        .slice(0, 10)
        .map((it) => ({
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

      // Step 4: Combine and return
      const result = [...purchasedItems, ...searchFiltered];
      return c.json({ success: true, data: result }, StatusCode.OK);
    } catch (e) {
      if (e instanceof RakutenApiError && e.status === 429) {
        return c.json(
          {
            success: false,
            message:
              "楽天APIレート制限に達しました。しばらくしてから再試行してください。",
          },
          StatusCode.TOO_MANY_REQUESTS,
        );
      }
      const msg = e instanceof Error ? e.message : "Unknown error";
      return c.json(
        { success: false, message: msg },
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  },
);

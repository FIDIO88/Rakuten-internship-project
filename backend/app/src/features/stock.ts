import { join } from "path";
import type { Category } from "@team5/params";
import { db } from "@drizzle/index";
import { asc, eq, and, gte, gt } from "drizzle-orm";
import { stock, stockItems } from "@drizzle/schemas/users";

export type Stock = {
  category_name: Category;
  item_name: string;
  rakuten_product_id?: string;
  rakuten_purchase_link?: string;
  image_url?: string;
  expire_date?: Date;
  stock_amount: number;
  storage_location?: string;
  memo?: string;
};

export type StockWithItemId = Stock & { item_id: string };

export const getStockItems = async (
  userId: string,
): Promise<StockWithItemId[]> => {
  // StockテーブルとstockItemsテーブルを結合して、ユーザーの在庫アイテムを取得
  const result = await db
    .select({
      stock_item_id: stockItems.stock_item_id,
      category_name: stockItems.category_name,
      item_name: stockItems.item_name,
      rakuten_product_id: stockItems.rakuten_product_id,
      rakuten_purchase_link: stockItems.rakuten_purchase_link,
      image_url: stockItems.image_url,
      expire_date: stockItems.expire_date,
      stock_amount: stockItems.stock_amount,
      storage_location: stockItems.storage_location,
      memo: stockItems.memo,
    })
    .from(stock)
    .innerJoin(stockItems, eq(stock.stock_id, stockItems.stock_id))
    .where(and(eq(stock.user_id, userId), gte(stockItems.stock_amount, 1)))
    .orderBy(asc(stockItems.category_name), asc(stockItems.expire_date));

  return result.map((row) => ({
    item_id: row.stock_item_id,
    category_name: row.category_name as Category,
    item_name: row.item_name,
    rakuten_product_id: row.rakuten_product_id ?? undefined,
    rakuten_purchase_link: row.rakuten_purchase_link ?? undefined,
    image_url: row.image_url ?? undefined,
    expire_date: row.expire_date ? new Date(row.expire_date) : undefined,
    stock_amount: row.stock_amount,
    storage_location: row.storage_location ?? undefined,
    memo: row.memo ?? undefined,
  }));
};

export const addStockItem = async (
  userId: string,
  item: Stock,
): Promise<
  { success: true; itemId: string } | { success: false; error: string }
> => {
  try {
    // ユーザーのstock_idを取得
    const userStock = await db
      .select({ stock_id: stock.stock_id })
      .from(stock)
      .where(eq(stock.user_id, userId))
      .limit(1);

    if (userStock.length === 0) {
      return { success: false, error: "ユーザーの在庫情報が見つかりません" };
    }

    const stockId = userStock[0].stock_id;

    // 在庫アイテムを追加
    const insertedItems = await db
      .insert(stockItems)
      .values({
        stock_id: stockId,
        category_name: item.category_name,
        item_name: item.item_name,
        rakuten_product_id: item.rakuten_product_id,
        rakuten_purchase_link: item.rakuten_purchase_link,
        image_url: item.image_url,
        expire_date: item.expire_date ? item.expire_date.toISOString() : null,
        stock_amount: item.stock_amount,
        storage_location: item.storage_location,
        memo: item.memo,
      })
      .returning({ itemId: stockItems.stock_item_id });

    return { success: true, itemId: insertedItems[0].itemId };
  } catch (error) {
    console.error("在庫アイテムの追加に失敗", error);
    return { success: false, error: "在庫アイテムの追加に失敗しました" };
  }
};

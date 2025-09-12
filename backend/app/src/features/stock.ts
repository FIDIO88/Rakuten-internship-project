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

// 空文字列を null に正規化
const toNullIfEmpty = (v?: string | null) =>
  v === undefined || v === null || v === "" ? null : v;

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
        rakuten_product_id: toNullIfEmpty(item.rakuten_product_id),
        rakuten_purchase_link: toNullIfEmpty(item.rakuten_purchase_link),
        image_url: toNullIfEmpty(item.image_url),
        expire_date: item.expire_date ? item.expire_date.toISOString() : null,
        stock_amount: item.stock_amount,
        storage_location: toNullIfEmpty(item.storage_location),
        memo: toNullIfEmpty(item.memo),
      })
      .returning({ itemId: stockItems.stock_item_id });

    return { success: true, itemId: insertedItems[0].itemId };
  } catch (error) {
    console.error("在庫アイテムの追加に失敗", error);
    return { success: false, error: "在庫アイテムの追加に失敗しました" };
  }
};

// 更新用の入力型（nullable を許容してフィールドのクリアも可能に）
export type StockUpdate = {
  category_name?: Category;
  item_name?: string;
  rakuten_product_id?: string | null;
  rakuten_purchase_link?: string | null;
  image_url?: string | null;
  expire_date?: Date | null;
  stock_amount?: number; // 0 以上
  storage_location?: string | null;
  memo?: string | null;
};

/**
 * 在庫アイテム更新
 * - 指定ユーザーが所有するアイテムかを検証
 * - 指定されたフィールドのみ部分更新
 */
export const updateStockItem = async (
  userId: string,
  itemId: string,
  updates: StockUpdate,
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    // 所有確認（ユーザーに紐づく在庫のアイテムか）
    const owner = await db
      .select({ itemId: stockItems.stock_item_id })
      .from(stockItems)
      .innerJoin(stock, eq(stockItems.stock_id, stock.stock_id))
      .where(
        and(eq(stock.user_id, userId), eq(stockItems.stock_item_id, itemId)),
      )
      .limit(1);

    if (owner.length === 0) {
      return { success: false, error: "対象の在庫アイテムが見つかりません" };
    }

    // 更新内容の検証
    if (
      updates.stock_amount !== undefined &&
      (typeof updates.stock_amount !== "number" || updates.stock_amount < 0)
    ) {
      return { success: false, error: "在庫数は0以上の数値で指定してください" };
    }

    // 送られてきた値のみを更新対象に組み立て
    const setValues: Partial<typeof stockItems.$inferInsert> = {};

    if (updates.category_name !== undefined) {
      setValues.category_name = updates.category_name;
    }
    if (updates.item_name !== undefined) {
      setValues.item_name = updates.item_name;
    }
    if (updates.rakuten_product_id !== undefined) {
      setValues.rakuten_product_id = toNullIfEmpty(updates.rakuten_product_id);
    }
    if (updates.rakuten_purchase_link !== undefined) {
      setValues.rakuten_purchase_link = toNullIfEmpty(
        updates.rakuten_purchase_link,
      );
    }
    if (updates.image_url !== undefined) {
      setValues.image_url = toNullIfEmpty(updates.image_url);
    }
    if (updates.expire_date !== undefined) {
      setValues.expire_date = updates.expire_date
        ? updates.expire_date.toISOString()
        : null; // null 指定でクリア
    }
    if (updates.stock_amount !== undefined) {
      setValues.stock_amount = updates.stock_amount;
    }
    if (updates.storage_location !== undefined) {
      setValues.storage_location = toNullIfEmpty(updates.storage_location);
    }
    if (updates.memo !== undefined) {
      setValues.memo = toNullIfEmpty(updates.memo);
    }

    if (Object.keys(setValues).length === 0) {
      return { success: false, error: "更新対象のフィールドがありません" };
    }

    await db
      .update(stockItems)
      .set(setValues)
      .where(eq(stockItems.stock_item_id, itemId));

    return { success: true };
  } catch (error) {
    console.error("在庫アイテムの更新に失敗", error);
    return { success: false, error: "在庫アイテムの更新に失敗しました" };
  }
};

/**
 * 在庫アイテム削除（論理削除相当）
 * 実体は残し、在庫数を 0 にする。
 */
export const deleteStockItem = async (
  userId: string,
  itemId: string,
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    // 所有確認
    const owner = await db
      .select({ itemId: stockItems.stock_item_id })
      .from(stockItems)
      .innerJoin(stock, eq(stockItems.stock_id, stock.stock_id))
      .where(
        and(eq(stock.user_id, userId), eq(stockItems.stock_item_id, itemId)),
      )
      .limit(1);

    if (owner.length === 0) {
      return { success: false, error: "対象の在庫アイテムが見つかりません" };
    }

    // 在庫数を 0 に更新
    await db
      .update(stockItems)
      .set({ stock_amount: 0 })
      .where(eq(stockItems.stock_item_id, itemId));

    return { success: true };
  } catch (error) {
    console.error("在庫アイテムの削除(0化)に失敗", error);
    return { success: false, error: "在庫アイテムの削除に失敗しました" };
  }
};

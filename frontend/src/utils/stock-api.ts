// 在庫追加API用のユーティリティ関数

import { StockAddData } from "@/providers/CartProvider";

// 在庫追加APIを呼び出す関数
export async function addStockItem(
  stockData: StockAddData
): Promise<{ success: boolean; item_id?: string; message?: string }> {
  try {
    const response = await fetch("/api/v1/auth/stock/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // 認証Cookie を含める
      body: JSON.stringify(stockData),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message:
          result.message || `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    return {
      success: result.success,
      item_id: result.data?.item_id,
    };
  } catch (error) {
    console.error("在庫追加API呼び出しエラー:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "不明なエラーが発生しました",
    };
  }
}

// 複数のアイテムを一括で在庫追加する関数
export async function addMultipleStockItems(
  stockDataArray: StockAddData[]
): Promise<{
  success: boolean;
  results: Array<{ item_id?: string; success: boolean; message?: string }>;
  message?: string;
}> {
  try {
    const promises = stockDataArray.map((stockData) => addStockItem(stockData));
    const results = await Promise.all(promises);

    const successCount = results.filter((result) => result.success).length;
    const totalCount = results.length;

    return {
      success: successCount === totalCount,
      results: results.map((result) => ({
        item_id: result.item_id,
        success: result.success,
        message: result.message,
      })),
      message: `${successCount}/${totalCount} 件の商品を在庫に追加しました`,
    };
  } catch (error) {
    console.error("一括在庫追加エラー:", error);
    return {
      success: false,
      results: [],
      message:
        error instanceof Error ? error.message : "不明なエラーが発生しました",
    };
  }
}

const stockApiUtils = {
  addStockItem,
  addMultipleStockItems,
};

export default stockApiUtils;

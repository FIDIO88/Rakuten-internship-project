/**
 * 購入ページで使用するカテゴリー判定ロジック
 */

import type { Category } from "@team5/params";
import type { StockListItem } from "@/types/stock";
import type {
  FamilyCounts,
  CategoryRequirement,
} from "@/utils/calc-required-stock";
import { calculateRequiredStock } from "@/utils/calc-required-stock";

/**
 * カテゴリーごとの現在の総量を計算
 */
export function calculateCurrentStockByCategory(
  stocks: StockListItem[]
): Record<Category, number> {
  const categoryTotals: Record<string, number> = {};

  stocks.forEach((stock) => {
    const category = stock.category_name;
    categoryTotals[category] =
      (categoryTotals[category] || 0) + stock.stock_amount;
  });

  return categoryTotals as Record<Category, number>;
}

/**
 * 必要な量を満たしていないカテゴリーのみを取得
 */
export function getShortageCategories(
  currentStock: Record<Category, number>,
  requirements: CategoryRequirement[]
): Category[] {
  return requirements
    .filter((req) => {
      const current = currentStock[req.category] || 0;
      return current < req.need;
    })
    .map((req) => req.category);
}

/**
 * 家族構成から不足しているカテゴリーを判定
 */
export function calculateShortageCategories(
  stocks: StockListItem[],
  family: FamilyCounts
): Category[] {
  const currentStock = calculateCurrentStockByCategory(stocks);
  const requirements = calculateRequiredStock(family);
  return getShortageCategories(currentStock, requirements);
}

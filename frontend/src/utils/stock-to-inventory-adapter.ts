/**
 * StockProvider データを InventoryItem 形式に変換するアダプター
 */

import type { StockListItem, AddStockInput } from "@/types/stock";
import type { InventoryItem } from "@/types/inventory";
import type { Category } from "@team5/params";
import { calculateStockStatus } from "@/utils/stock-status";

/**
 * 残り日数を計算する
 * @param expiryDate 有効期限文字列 (yyyy-mm-dd)
 * @returns 残り日数（期限切れの場合は0）
 */
function calculateDaysRemaining(expiryDate?: string): number | undefined {
  if (!expiryDate) return undefined;

  const expiry = new Date(expiryDate);
  if (isNaN(expiry.getTime())) return undefined;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = expiry.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return Math.max(0, daysRemaining);
}

/**
 * デフォルトの計量単位を分類に基づいて決定
 * @param category 物資カテゴリ
 * @returns デフォルト単位
 */
function getDefaultUnit(category: Category): string {
  const unitMap: Record<Category, string> = {
    Water: "L",
    Food: "個",
    MobileBattery: "台",
    GasCylinder: "本",
    DryCellBattery: "本",
    PortableToilet: "セット",
    CassetteStove: "台",
    EmergencyRadio: "台",
    Flashlight: "台",
    ToiletPaper: "ロール",
    FirstAidKit: "セット",
    BabyBottle: "本",
    Diapers: "枚",
    InfantFormula: "缶",
    Thermometer: "個",
    PetFood: "kg",
  };

  return unitMap[category] || "個";
}

/**
 * StockListItem を InventoryItem に変換
 * @param stockItem StockProvider からの物資データ
 * @param warningDays 警告日数（デフォルト: 7日）
 * @returns InventoryItem 形式のデータ
 */
export function convertStockToInventory(
  stockItem: StockListItem,
  warningDays: number = 7
): InventoryItem {
  const status = calculateStockStatus(stockItem.expire_date, warningDays);
  const daysRemaining = calculateDaysRemaining(stockItem.expire_date);

  return {
    id: stockItem.item_id,
    name: stockItem.item_name,
    category: stockItem.category_name,
    quantity: stockItem.stock_amount,
    unit: getDefaultUnit(stockItem.category_name),
    expiryDate: stockItem.expire_date,
    location: stockItem.storage_location,
    notes: stockItem.memo,
    status,
    image: stockItem.image_url,
    daysRemaining,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * StockListItem 配列を InventoryItem 配列に変換
 * @param stockItems StockProvider からの物資データ配列
 * @param warningDays 警告日数（デフォルト: 7日）
 * @returns InventoryItem 配列
 */
export function convertStockListToInventory(
  stockItems: StockListItem[],
  warningDays: number = 7
): InventoryItem[] {
  return stockItems.map((item) => convertStockToInventory(item, warningDays));
}

/**
 * InventoryItem の更新データを StockProvider の更新形式に変換
 * @param inventoryUpdates InventoryItem 部分更新データ
 * @returns StockProvider 用の更新データ
 */
export function convertInventoryUpdatesToStock(
  inventoryUpdates: Partial<InventoryItem>
): Partial<StockListItem> {
  const stockUpdates: Partial<StockListItem> = {};

  // フィールドマッピング
  if (inventoryUpdates.name !== undefined) {
    stockUpdates.item_name = inventoryUpdates.name;
  }
  if (inventoryUpdates.category !== undefined) {
    stockUpdates.category_name = inventoryUpdates.category;
  }
  if (inventoryUpdates.quantity !== undefined) {
    stockUpdates.stock_amount = inventoryUpdates.quantity;
  }
  if (inventoryUpdates.expiryDate !== undefined) {
    stockUpdates.expire_date = inventoryUpdates.expiryDate;
  }
  if (inventoryUpdates.location !== undefined) {
    stockUpdates.storage_location = inventoryUpdates.location;
  }
  if (inventoryUpdates.notes !== undefined) {
    stockUpdates.memo = inventoryUpdates.notes;
  }
  if (inventoryUpdates.image !== undefined) {
    stockUpdates.image_url = inventoryUpdates.image;
  }

  return stockUpdates;
}

/**
 * 新規 InventoryItem データを StockProvider の追加形式に変換
 * @param inventoryItem 新規追加する InventoryItem データ
 * @returns StockProvider 用の追加データ
 */
export function convertInventoryToStockInput(
  inventoryItem: Omit<
    InventoryItem,
    "id" | "status" | "daysRemaining" | "lastUpdated"
  >
): AddStockInput {
  return {
    category_name: inventoryItem.category,
    item_name: inventoryItem.name,
    stock_amount: inventoryItem.quantity,
    expire_date: inventoryItem.expiryDate,
    storage_location: inventoryItem.location,
    memo: inventoryItem.notes,
    image_url: inventoryItem.image,
  };
}

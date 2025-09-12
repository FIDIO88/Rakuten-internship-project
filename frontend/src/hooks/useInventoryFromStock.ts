/**
 * StockProvider を InventoryItem 形式で使用するカスタムフック
 */

import { useMemo } from "react";
import { useStock } from "@/providers/StockProvider";
import type { InventoryItem } from "@/types/inventory";
import {
  convertStockListToInventory,
  convertInventoryUpdatesToStock,
  convertInventoryToStockInput,
} from "@/utils/stock-to-inventory-adapter";

export interface UseInventoryFromStockOptions {
  /** 警告日数（デフォルト: 7日） */
  warningDays?: number;
}

export interface UseInventoryFromStockReturn {
  /** InventoryItem 形式の物資リスト */
  items: InventoryItem[];
  /** 読み込み中フラグ */
  isLoading: boolean;
  /** エラーメッセージ */
  error?: string;
  /** データ再取得 */
  refresh: () => Promise<void>;
  /** 物資追加 */
  addItem: (
    item: Omit<InventoryItem, "id" | "status" | "daysRemaining" | "lastUpdated">
  ) => Promise<string>;
  /** 物資更新 */
  updateItem: (id: string, updates: Partial<InventoryItem>) => Promise<void>;
  /** 物資削除 */
  deleteItem: (id: string) => Promise<void>;
  /** 数量のみ更新（最適化されたメソッド） */
  updateQuantity: (id: string, quantity: number) => Promise<void>;
}

/**
 * StockProvider のデータを InventoryItem 形式で使用するカスタムフック
 * @param options オプション設定
 * @returns InventoryItem 形式のデータと操作メソッド
 */
export function useInventoryFromStock(
  options: UseInventoryFromStockOptions = {}
): UseInventoryFromStockReturn {
  const { warningDays = 7 } = options;
  const stockContext = useStock();

  // StockListItem を InventoryItem に変換
  const items = useMemo(() => {
    return convertStockListToInventory(stockContext.items, warningDays);
  }, [stockContext.items, warningDays]);

  // 物資追加（InventoryItem 形式）
  const addItem = async (
    item: Omit<InventoryItem, "id" | "status" | "daysRemaining" | "lastUpdated">
  ): Promise<string> => {
    const stockInput = convertInventoryToStockInput(item);
    return await stockContext.addItem(stockInput);
  };

  // 物資更新（InventoryItem 形式）
  const updateItem = async (
    id: string,
    updates: Partial<InventoryItem>
  ): Promise<void> => {
    const stockUpdates = convertInventoryUpdatesToStock(updates);
    return await stockContext.updateItem(id, stockUpdates);
  };

  // 数量のみ更新（最適化）
  const updateQuantity = async (
    id: string,
    quantity: number
  ): Promise<void> => {
    return await stockContext.updateItem(id, { stock_amount: quantity });
  };

  return {
    items,
    isLoading: stockContext.isLoading,
    error: stockContext.error,
    refresh: stockContext.refresh,
    addItem,
    updateItem,
    deleteItem: stockContext.deleteItem,
    updateQuantity,
  };
}

/**
 * 特定の物資アイテムを取得するフック
 * @param itemId 物資ID
 * @param options オプション設定
 * @returns 指定された物資の InventoryItem データ
 */
export function useInventoryItemFromStock(
  itemId: string,
  options: UseInventoryFromStockOptions = {}
): InventoryItem | undefined {
  const { items } = useInventoryFromStock(options);
  return items.find((item) => item.id === itemId);
}

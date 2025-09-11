"use client";

import React from "react";
import { StockProvider } from "@/providers/StockProvider";
import { InventoryListManager } from "./InventoryListManager";
import { useInventoryFromStock } from "@/hooks/useInventoryFromStock";
import type { InventoryItem } from "@/types/inventory";
import type { CategoryFilterValue } from "@/components/ui/CategoryFilter";

interface StockConnectedInventoryManagerProps {
  onEditItem?: (item: InventoryItem) => void;
  categoryFilter?: CategoryFilterValue;
}

/**
 * StockProvider と連携した InventoryListManager
 *
 * このファイルは２つのコンポーネントを提供します：
 *
 * 1. StockConnectedInventoryManager (推奨)
 *    - StockProvider が内蔵されており、そのまま使用可能
 *    - 最もシンプルな使用方法
 *
 * 2. ConnectedInventoryListManager (高級)
 *    - 外部で StockProvider を管理したい場合に使用
 *    - 複数のコンポーネントで Provider を共有したい場合
 *
 * @example
 * // パターン1: 基本使用（推奨）
 * import { StockConnectedInventoryManager } from './StockConnectedInventoryManager';
 * <StockConnectedInventoryManager />
 *
 * @example
 * // パターン2: Provider共有
 * import { StockProvider } from '@/providers/StockProvider';
 * import { ConnectedInventoryListManager } from './StockConnectedInventoryManager';
 *
 * <StockProvider>
 *   <SomeOtherComponent />
 *   <ConnectedInventoryListManager />
 * </StockProvider>
 */
function ConnectedInventoryListManager({
  onEditItem: externalOnEditItem,
  categoryFilter = "all",
}: StockConnectedInventoryManagerProps = {}) {
  const { items, isLoading, error, deleteItem, updateQuantity } =
    useInventoryFromStock({
      warningDays: 7, // 7日以内で期限切れ警告
    });

  // 根据分类过滤物资
  const filteredItems = React.useMemo(() => {
    if (categoryFilter === "all") {
      return items;
    }
    return items.filter((item) => item.category === categoryFilter);
  }, [items, categoryFilter]);

  // 数量変更ハンドラー
  const handleQuantityChange = async (id: string, newQuantity: number) => {
    try {
      await updateQuantity(id, newQuantity);
    } catch (error) {
      console.error("数量更新エラー:", error);
    }
  };

  // 物資削除ハンドラー
  const handleDeleteItem = async (id: string) => {
    try {
      await deleteItem(id);
    } catch (error) {
      console.error("削除エラー:", error);
    }
  };

  // 物資編集ハンドラー
  const handleEditItem = async (item: InventoryItem) => {
    try {
      if (externalOnEditItem) {
        // 外部の編集関数が提供されている場合はそれを使用
        externalOnEditItem(item);
      } else {
        // デフォルトの処理（ログ出力のみ）
        console.log("編集対象:", item);
        // TODO: 編集ダイアログの実装
        // await updateItem(item.id, updates);
      }
    } catch (error) {
      console.error("編集エラー:", error);
    }
  };

  // エラー表示
  if (error) {
    return (
      <div style={{ padding: "20px", color: "red", textAlign: "center" }}>
        <h3>エラーが発生しました</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <InventoryListManager
      items={filteredItems}
      isLoading={isLoading}
      readOnly={false}
      onQuantityChange={handleQuantityChange}
      onDeleteItem={handleDeleteItem}
      onEditItem={handleEditItem}
    />
  );
}

/**
 * StockProvider でラップされた在庫管理コンポーネント
 *
 * @example
 * // 基本的な使用方法（推奨）
 * <StockConnectedInventoryManager />
 */
export const StockConnectedInventoryManager = ({
  onEditItem,
  categoryFilter,
}: StockConnectedInventoryManagerProps = {}) => {
  return (
    <StockProvider>
      <ConnectedInventoryListManager
        onEditItem={onEditItem}
        categoryFilter={categoryFilter}
      />
    </StockProvider>
  );
};

/**
 * Provider を外部で管理したい場合に使用する内部コンポーネント
 * 注意: 使用前に StockProvider でラップする必要があります
 *
 * @example
 * // 高级使用方法
 * <StockProvider>
 *   <ConnectedInventoryListManager />
 * </StockProvider>
 */
export { ConnectedInventoryListManager };

// デフォルトエクスポートは完全版
export default StockConnectedInventoryManager;

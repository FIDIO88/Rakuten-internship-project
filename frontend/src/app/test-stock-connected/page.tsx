/**
 * StockProvider 連携版 InventoryListManager の使用例
 */

"use client";

import React from "react";
import { StockConnectedInventoryManager } from "@/components/feature/StockConnectedInventoryManager";

/**
 * StockProvider でラップされたページコンポーネント
 */
export default function StockConnectedInventoryPage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f7fafc" }}>
      <StockConnectedInventoryManager />
    </div>
  );
}
